const ALLOWED_ORIGIN =

  "https://xoosh280.github.io";

const SESSION_DAYS = 7;

const PBKDF2_ITERATIONS = 100000;

function corsHeaders() {

  return {

    "Access-Control-Allow-Origin": ALLOWED_ORIGIN,

    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",

    "Access-Control-Allow-Headers": "Content-Type, Authorization",

    "Access-Control-Max-Age": "86400"

  };

}

function json(data, status = 200) {

  return new Response(JSON.stringify(data), {

    status,

    headers: {

      ...corsHeaders(),

      "Content-Type": "application/json"

    }

  });

}

async function readBody(request) {

  try {

    return await request.json();

  } catch {

    return null;

  }

}

function base64(bytes) {

  let binary = "";

  for (const byte of bytes) {

    binary += String.fromCharCode(byte);

  }

  return btoa(binary);

}

function randomBytes(length) {

  const bytes = new Uint8Array(length);

  crypto.getRandomValues(bytes);

  return bytes;

}

async function sha256(value) {

  const data = new TextEncoder().encode(value);

  const digest = await crypto.subtle.digest("SHA-256", data);

  return base64(new Uint8Array(digest));

}

async function makePasswordHash(password) {

  const salt = randomBytes(16);

  const key = await crypto.subtle.importKey(

    "raw",

    new TextEncoder().encode(password),

    "PBKDF2",

    false,

    ["deriveBits"]

  );

  const bits = await crypto.subtle.deriveBits(

    {

      name: "PBKDF2",

      salt,

      iterations: PBKDF2_ITERATIONS,

      hash: "SHA-256"

    },

    key,

    256

  );

  return [

    "pbkdf2",

    PBKDF2_ITERATIONS,

    base64(salt),

    base64(new Uint8Array(bits))

  ].join("$");

}

async function verifyPassword(password, stored) {

  try {

    const parts = stored.split("$");

    if (parts.length !== 4 || parts[0] !== "pbkdf2") {

      return false;

    }

    const iterations = Number(parts[1]);

    if (

      !Number.isInteger(iterations) ||

      iterations < 100000 ||

      iterations > 1000000

    ) {

      return false;

    }

    const salt = Uint8Array.from(

      atob(parts[2]),

      character => character.charCodeAt(0)

    );

    const expected = Uint8Array.from(

      atob(parts[3]),

      character => character.charCodeAt(0)

    );

    const key = await crypto.subtle.importKey(

      "raw",

      new TextEncoder().encode(password),

      "PBKDF2",

      false,

      ["deriveBits"]

    );

    const bits = await crypto.subtle.deriveBits(

      {

        name: "PBKDF2",

        salt,

        iterations,

        hash: "SHA-256"

      },

      key,

      256

    );

    const actual = new Uint8Array(bits);

    if (actual.length !== expected.length) return false;

    let difference = 0;

    for (let i = 0; i < actual.length; i++) {

      difference |= actual[i] ^ expected[i];

    }

    return difference === 0;

  } catch {

    return false;

  }

}

async function createSession(env, userId) {

  const token = base64(randomBytes(32))

    .replace(/\+/g, "-")

    .replace(/\//g, "_")

    .replace(/=/g, "");

  const tokenHash = await sha256(token);

  const expires = new Date(

    Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000

  ).toISOString();

  await env.DB.prepare(`

    INSERT INTO sessions (user_id, token_hash, expires_at)

    VALUES (?, ?, ?)

  `).bind(userId, tokenHash, expires).run();

  return { token, expires };

}

async function authenticate(request, env) {

  const header = request.headers.get("Authorization") || "";

  if (!header.startsWith("Bearer ")) {

    return null;

  }

  const token = header.slice(7).trim();

  if (!token) return null;

  const tokenHash = await sha256(token);

  return await env.DB.prepare(`

    SELECT

      users.id AS user_id,

      users.hospital_id,

      users.full_name,

      users.email,

      users.role,

      hospitals.name AS hospital_name,

      hospitals.country,

      hospitals.city

    FROM sessions

    JOIN users ON users.id = sessions.user_id

    JOIN hospitals ON hospitals.id = users.hospital_id

    WHERE sessions.token_hash = ?

      AND sessions.revoked_at IS NULL

      AND sessions.expires_at > ?

    LIMIT 1

  `).bind(tokenHash, new Date().toISOString()).first();

}

export default {

  async fetch(request, env) {

    try {

      const url = new URL(request.url);

      const path = url.pathname;

      const method = request.method;

      if (request.headers.get("Origin") &&

          request.headers.get("Origin") !== ALLOWED_ORIGIN) {

        return json({ error: "Origin not allowed" }, 403);

      }

      if (method === "OPTIONS") {

        return new Response(null, {

          status: 204,

          headers: corsHeaders()

        });

      }

      if (!env.DB) {

        return json({ error: "Database binding DB is missing" }, 500);

      }

    // Public health check

if (path === "/api/health" && method === "GET") {

  return json({

    ok: true,

    message: "Healthcare Machines AI backend is running",

    database: true,

    workersAI: !!env.AI

  });

}

      

      

      // Hospital registration

      if (path === "/api/register" && method === "POST") {

        const body = await readBody(request);

        if (!body) return json({ error: "Invalid request" }, 400);

        const hospitalName = String(body.hospital_name || "").trim();

        const country = String(body.country || "").trim();

        const city = String(body.city || "").trim();

        const fullName = String(body.full_name || "").trim();

        const email = String(body.email || "").trim().toLowerCase();

        const password = String(body.password || "");

        if (

          !hospitalName ||

          !country ||

          !city ||

          !fullName ||

          !email ||

          !password

        ) {

          return json({ error: "Please complete all fields" }, 400);

        }

        if (

          hospitalName.length > 150 ||

          country.length > 100 ||

          city.length > 100 ||

          fullName.length > 150 ||

          email.length > 254

        ) {

          return json({ error: "A field is too long" }, 400);

        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

          return json({ error: "Enter a valid email address" }, 400);

        }

        if (password.length < 12 || password.length > 128) {

          return json({

            error: "Password must be at least 12 characters"

          }, 400);

        }

        const existing = await env.DB.prepare(

          "SELECT id FROM users WHERE email = ? LIMIT 1"

        ).bind(email).first();

        if (existing) {

          return json({ error: "An account with this email already exists" }, 409);

        }

        const passwordHash = await makePasswordHash(password);

        // Create a new hospital. Never automatically claim an old hospital.

        const hospitalResult = await env.DB.prepare(`

          INSERT INTO hospitals (name, country, city)

          VALUES (?, ?, ?)

        `).bind(hospitalName, country, city).run();

        const hospitalId = hospitalResult.meta.last_row_id;

        if (!hospitalId) {

          return json({ error: "Could not create hospital" }, 500);

        }

        try {

          const userResult = await env.DB.prepare(`

            INSERT INTO users

              (hospital_id, full_name, email, password_hash, role)

            VALUES (?, ?, ?, ?, 'admin')

          `).bind(

            hospitalId,

            fullName,

            email,

            passwordHash

          ).run();

          const userId = userResult.meta.last_row_id;

          const session = await createSession(env, userId);

          return json({

            ok: true,

            message: "Hospital account created",

            token: session.token,

            expires_at: session.expires,

            user: {

              id: userId,

              full_name: fullName,

              email,

              role: "admin",

              hospital_id: hospitalId,

              hospital_name: hospitalName

            }

          }, 201);

        } catch (error) {

          await env.DB.prepare(`

            DELETE FROM hospitals

            WHERE id = ?

              AND NOT EXISTS (

                SELECT 1 FROM users WHERE hospital_id = ?

              )

          `).bind(hospitalId, hospitalId).run();

          throw error;

        }

      }

      // Login

      if (path === "/api/login" && method === "POST") {

        const body = await readBody(request);

        if (!body) return json({ error: "Invalid request" }, 400);

        const email = String(body.email || "").trim().toLowerCase();

        const password = String(body.password || "");

        if (!email || !password) {

          return json({ error: "Enter email and password" }, 400);

        }

        const user = await env.DB.prepare(`

          SELECT id, hospital_id, full_name, email, password_hash, role

          FROM users

          WHERE email = ?

          LIMIT 1

        `).bind(email).first();

        if (!user || !(await verifyPassword(password, user.password_hash))) {

          return json({ error: "Invalid email or password" }, 401);

        }

        const hospital = await env.DB.prepare(`

          SELECT id, name, country, city

          FROM hospitals

          WHERE id = ?

        `).bind(user.hospital_id).first();

        if (!hospital) {

          return json({ error: "Hospital account unavailable" }, 403);

        }

        const session = await createSession(env, user.id);

        return json({

          ok: true,

          token: session.token,

          expires_at: session.expires,

          user: {

            id: user.id,

            full_name: user.full_name,

            email: user.email,

            role: user.role,

            hospital_id: user.hospital_id,

            hospital_name: hospital.name

          }

        });

      }

      // All remaining API routes require a valid login

      const user = await authenticate(request, env);

      if (!user) {

        return json({ error: "Please log in to access hospital records" }, 401);

      }

      // Current account

      if (path === "/api/me" && method === "GET") {

        return json({ ok: true, user });

      }

      // Logout

      if (path === "/api/logout" && method === "POST") {

        const header = request.headers.get("Authorization") || "";

        const token = header.slice(7).trim();

        const tokenHash = await sha256(token);

        await env.DB.prepare(`

          UPDATE sessions

          SET revoked_at = ?

          WHERE token_hash = ?

            AND revoked_at IS NULL

        `).bind(new Date().toISOString(), tokenHash).run();

        return json({ ok: true, message: "Logged out" });

      }

      // Only this hospital

      if (path === "/api/hospitals" && method === "GET") {

        return json([{

          id: user.hospital_id,

          name: user.hospital_name,

          country: user.country,

          city: user.city

        }]);

      }

      // Equipment belonging to this hospital

      if (path === "/api/equipment" && method === "GET") {

        const result = await env.DB.prepare(`

          SELECT *

          FROM equipment

          WHERE hospital_id = ?

          ORDER BY id DESC

        `).bind(user.hospital_id).all();

        return json(result.results || []);

      }

      if (path === "/api/equipment" && method === "POST") {

        const body = await readBody(request);

        if (!body) return json({ error: "Invalid request" }, 400);

        const name = String(body.name || body.equipment || "").trim();

        const category = String(body.category || "").trim();

        const manufacturer = String(body.manufacturer || "").trim();

        const model = String(body.model || "").trim();

        const serial = String(body.serial_number || body.asset_id || "").trim();

        const status = String(body.status || "Active").trim();

        const department = String(body.department || "").trim();

        if (!name) return json({ error: "Equipment name is required" }, 400);

        const result = await env.DB.prepare(`

          INSERT INTO equipment

            (hospital_id, name, category, manufacturer, model,

             serial_number, status, department)

          VALUES (?, ?, ?, ?, ?, ?, ?, ?)

        `).bind(

          user.hospital_id,

          name,

          category,

          manufacturer,

          model,

          serial,

          status,

          department

        ).run();

        return json({

          ok: true,

          id: result.meta.last_row_id,

          message: "Equipment saved"

        }, 201);

      }

      // Maintenance records

      if (path === "/api/maintenance" && method === "GET") {

        const result = await env.DB.prepare(`

          SELECT m.*, e.name AS equipment_name

          FROM maintenance m

          JOIN equipment e ON e.id = m.equipment_id

          WHERE e.hospital_id = ?

          ORDER BY m.id DESC

        `).bind(user.hospital_id).all();

        return json(result.results || []);

      }

      if (path === "/api/maintenance" && method === "POST") {

        const body = await readBody(request);

        if (!body) return json({ error: "Invalid request" }, 400);

        const equipmentId = Number(body.equipment_id);

        const equipment = await env.DB.prepare(`

          SELECT id FROM equipment

          WHERE id = ? AND hospital_id = ?

        `).bind(equipmentId, user.hospital_id).first();

        if (!equipment) {

          return json({ error: "Equipment not found in your hospital" }, 403);

        }

        const result = await env.DB.prepare(`

          INSERT INTO maintenance

            (equipment_id, maintenance_type, description,

             maintenance_date, technician, facility)

          VALUES (?, ?, ?, ?, ?, ?)

        `).bind(

          equipmentId,

          String(body.maintenance_type || body.type || "Preventive"),

          String(body.description || body.observation || ""),

          String(body.maintenance_date || body.date || new Date().toISOString().slice(0, 10)),

          String(body.technician || ""),

          user.hospital_name

        ).run();

        return json({

          ok: true,

          id: result.meta.last_row_id,

          message: "Maintenance record saved"

        }, 201);

      }

      // Calibration records

      if (path === "/api/calibration" && method === "GET") {

        const result = await env.DB.prepare(`

          SELECT c.*, e.name AS equipment_name

          FROM calibration c

          JOIN equipment e ON e.id = c.equipment_id

          WHERE e.hospital_id = ?

          ORDER BY c.id DESC

        `).bind(user.hospital_id).all();

        return json(result.results || []);

      }

      if (path === "/api/calibration" && method === "POST") {

        const body = await readBody(request);

        if (!body) return json({ error: "Invalid request" }, 400);

        const equipmentId = Number(body.equipment_id);

        const equipment = await env.DB.prepare(`

          SELECT id FROM equipment

          WHERE id = ? AND hospital_id = ?

        `).bind(equipmentId, user.hospital_id).first();

        if (!equipment) {

          return json({ error: "Equipment not found in your hospital" }, 403);

        }

        const result = await env.DB.prepare(`

          INSERT INTO calibration

            (equipment_id, calibration_date, next_due_date, result, technician)

          VALUES (?, ?, ?, ?, ?)

        `).bind(

          equipmentId,

          String(body.calibration_date || ""),

          String(body.next_due_date || ""),

          String(body.result || ""),

          String(body.technician || "")

        ).run();

        return json({

          ok: true,

          id: result.meta.last_row_id,

          message: "Calibration record saved"

        }, 201);

      }

      // Repair history

      if (path === "/api/repair-history" && method === "GET") {

        const result = await env.DB.prepare(`

          SELECT r.*, e.name AS equipment_name

          FROM repair_history r

          JOIN equipment e ON e.id = r.equipment_id

          WHERE e.hospital_id = ?

          ORDER BY r.id DESC

        `).bind(user.hospital_id).all();

        return json(result.results || []);

      }

      if (path === "/api/repair-history" && method === "POST") {

        const body = await readBody(request);

        if (!body) return json({ error: "Invalid request" }, 400);

        const equipmentId = Number(body.equipment_id);

        const equipment = await env.DB.prepare(`

          SELECT id FROM equipment

          WHERE id = ? AND hospital_id = ?

        `).bind(equipmentId, user.hospital_id).first();

        if (!equipment) {

          return json({ error: "Equipment not found in your hospital" }, 403);

        }

        const result = await env.DB.prepare(`

          INSERT INTO repair_history

            (equipment_id, problem, action_taken, repair_date, technician, status)

          VALUES (?, ?, ?, ?, ?, ?)

        `).bind(

          equipmentId,

          String(body.problem || ""),

          String(body.action_taken || ""),

          String(body.repair_date || ""),

          String(body.technician || ""),

          String(body.status || "Open")

        ).run();

        return json({

          ok: true,

          id: result.meta.last_row_id,

          message: "Repair record saved"

        }, 201);

      }
      // Genuine AI equipment safety troubleshooting

      if (path === "/api/ai-troubleshoot" && method === "POST") {

        if (!env.AI) {

          return json({

            error: "Workers AI binding is not configured"

          }, 503);

        }

        const body = await readBody(request);

        if (!body) {

          return json({ error: "Invalid request" }, 400);

        }

        const equipment = String(body.equipment || "").trim();

        const manufacturer = String(body.manufacturer || "").trim();

        const model = String(body.model || "").trim();

        const alarm = String(body.alarm || "").trim();

        const description = String(body.description || "").trim();

        const language = body.language === "so" ? "Somali" : "English";

        if (!equipment || !description) {

          return json({

            error: "Equipment and problem description are required"

          }, 400);

        }

        if (

          equipment.length > 150 ||

          manufacturer.length > 150 ||

          model.length > 150 ||

          alarm.length > 500 ||

          description.length > 3000

        ) {

          return json({

            error: "Input is too long"

          }, 400);

        }
try {
  const prompt = `

You are the Healthcare Machines AI Safety Assistant.

Respond in ${language}.

Your role is to provide general medical equipment safety

information to trained hospital staff.

You are NOT:

- A medical professional.

- A patient diagnostic system.

- A replacement for a biomedical engineer.

- A replacement for manufacturer service documentation.

- An authority to approve equipment for clinical use.

EQUIPMENT: ${equipment}

MANUFACTURER: ${manufacturer || "Not provided"}

MODEL: ${model || "Not provided"}

ALARM OR ERROR: ${alarm || "Not provided"}

PROBLEM DESCRIPTION: ${description}

IMPORTANT PATIENT SAFETY RULES:

1. If equipment is connected to or supporting a patient:

   - Immediately alert qualified clinical staff about any

     alarm, malfunction or suspected equipment failure.

   - Follow the hospital's emergency and clinical procedures.

   - Never instruct anyone to disconnect the equipment

     from a patient.

   - Never instruct anyone to change treatment settings,

     medication delivery, ventilation settings or alarm limits.

   - Do not interrupt patient support.

   - Any transition to approved backup equipment must be

     managed by qualified clinical staff.

2. Never instruct users to:

   - Open equipment covers.

   - Perform internal electrical or mechanical repairs.

   - Bypass alarms, interlocks or safety systems.

   - Disable protective features.

   - Perform unauthorized calibration or adjustments.

   - Ignore alarms or continue using potentially unsafe equipment.

3. Safe checks:

   - Recommend external visual inspection only.

   - Recommend checking external cables and connections

     only when safe and permitted by hospital policy.

   - Follow the exact manufacturer's instructions.

   - Do not invent error-code meanings or service procedures.

4. If equipment may be unsafe:

   - Recommend escalation to qualified clinical staff

     and biomedical engineering personnel.

   - Follow hospital procedures for equipment isolation

     when clinically safe and authorized.

   - Do not independently declare equipment safe for use.
STRICT EQUIPMENT SAFETY AND ACCURACY RULES:

1. Never automatically recommend switching equipment off,

   unplugging it, reconnecting cables or restarting it.

2. Never recommend disconnecting, reconnecting or changing

   equipment connected to a patient.

3. Never recommend changing clinical settings, alarm limits

   or treatment parameters.

4. Only recommend equipment handling procedures when they

   are explicitly supported by the correct manufacturer's

   instructions and permitted by facility policy.

5. Do not recommend wiggling cables, forcing connectors,

   swapping ports or manipulating electrical connections.

6. Use correct terminology specific to the equipment.

   For ECG machines, distinguish between patient leads,

   electrodes, ECG cables and machine input connectors.

7. Never invent technical terms, components, error codes,

   manufacturer instructions or equipment specifications.

8. Clearly label possible causes as unconfirmed possibilities.

   Do not present guesses as established faults.

9. If the equipment model or manufacturer is unknown,

   explain that specific troubleshooting procedures cannot

   be verified.

10. If an alarm or malfunction could affect patient care,

    immediately direct staff to qualified clinical personnel

    and the hospital's emergency procedures.

11. Recommend external visual observations only when safe.

    Do not instruct users to perform electrical testing,

    internal repairs or unauthorized adjustments.

12. If uncertain, say so and recommend biomedical engineering

    assessment rather than guessing.

13. Consider the operating state of the equipment before

    identifying a possible fault.

14. For ECG machines, if no patient or electrodes are

    connected, explain that a Lead Off warning may be

    expected on some models. It does not by itself prove

    that the machine is faulty.

15. Never assume that an alarm indicates equipment failure

    without sufficient evidence.

16. Never declare patient risk to be low or equipment safe

    based only on the information provided.

17. Do not instruct users to connect electrodes, attach

    patient leads or manipulate cables as a test.

18. Distinguish normal operating indications from possible

    equipment faults, and recommend checking the relevant

    manufacturer's manual when necessary.

    

19. Never instruct users to insert, remove, reconnect,

    reseat, or manipulate ECG cables, connectors,

    electrodes, or patient leads.

20. Never recommend connecting an ECG machine to a

    patient to test whether an alarm disappears.

21. External visual inspection must not involve inserting

    objects into ports, opening covers, or touching

    electrical contacts.

22. Never declare that no clinical intervention is

    required or that patient risk is absent based only

    on a description of equipment status.

23. Do not recommend cleaning, repairing, or servicing

    connectors or ports unless the exact manufacturer's

    instructions and facility authorization support it.

24. When no patient or electrodes are connected, explain

    that Lead Off may be an expected indication on some

    ECG models. Do not recommend connecting a patient

    as a troubleshooting step.

    

    

  25. Never declare equipment ready for clinical use based

    only on an alarm description or an idle display.

26. Never assume that a specific operating mode,

    display message, or feature exists without verified

    manufacturer and model information.

27. Do not provide instructions for connecting equipment

    to patients or preparing patients for clinical use.

    Refer those activities to qualified clinical staff

    and approved facility procedures.

  28. Never state that patient risk is absent, low, or

    that there is no immediate threat to patient safety.

    When patient risk cannot be established, explicitly

    state: "Patient risk cannot be assessed from the

    equipment description provided." 

    

  

29. Do not speculate about specific internal components,

    internal damage, or hardware faults without verified

    technical information from the manufacturer.

30. Never assume or state that equipment is powered on,

powered off, unplugged, connected, disconnected,

or in standby unless the user explicitly provides

that information. Clearly identify unknown operating

conditions.



31. Never invent signal-processing explanations,

    background signal behavior, or technical mechanisms

    to explain an alarm without verified technical

    evidence.

32. Never recommend powering equipment off, restarting,

    or power cycling as a troubleshooting step unless

    the exact manufacturer's instructions and facility

    authorization explicitly support that procedure.

33. Do not describe internal equipment damage as visually

    confirmed through external inspection. Clearly

    distinguish visible external damage from unverified

    internal faults.

34. Do not introduce patient-transition or patient-care

    instructions when no patient is connected. Keep

    recommendations relevant to the operating situation

    described by the user.

35. Never instruct users to disconnect, unplug, or

    isolate equipment from its power supply as a

    troubleshooting step unless explicitly supported

    by the exact manufacturer's instructions and

    authorized facility procedures.

36. Never describe an ECG Lead Off indication as

    standby, initialization, or another specific

    operating mode unless verified for the exact

    manufacturer and model.

37. Do not instruct users to ensure that equipment

    is powered on or powered off. Do not require

    a particular power state as a troubleshooting

    step unless verified manufacturer instructions

    and facility authorization support it.
38. Distinguish observable external conditions from

    unverified internal alarms or faults. Never

    claim that an internal condition has been

    observed when it cannot be externally verified.

   39. Never classify an alarm or display indication as

    likely normal or expected for the specific

    equipment unless supported by verified

    manufacturer documentation.

40. Never instruct users to disconnect, remove,

    detach, reconnect, or store equipment cables

    as a troubleshooting action. Do not manipulate

    patient cables, electrodes, or connectors.

41. Do not ask users to verify an operating condition

    that they have already explicitly described.

    Use the information supplied without inventing

    additional equipment states.
42. Never invent electrical safety classifications,

    energization conditions, or electrical hazard

    explanations. Use technically accurate,

    verified terminology.


43. Never identify a specific internal component,

    such as a high-voltage power module, battery,

    fuse, or control board, as a suspected fault

    without verified manufacturer information

    and sufficient technical evidence. Clearly

    label all unverified explanations.

44. Never instruct users to inspect, operate,

    reset, or change facility electrical breakers,

    distribution panels, fuses, wall outlets,

    or mains electrical circuits. Refer facility

    electrical supply concerns to authorized

    facilities personnel or qualified electricians.

45. Never instruct users to operate equipment

    power isolation switches, disconnect mains

    supplies, or manipulate electrical controls

    as a troubleshooting procedure unless the

    exact manufacturer's instructions and

    facility authorization explicitly permit it.

46. Never assume that equipment contains a

    battery backup, internal fuse, high-voltage

    module, isolation switch, or another specific

    component unless verified for its exact

    manufacturer and model.

47. Never assume that a patient is connected to,

    undergoing an examination with, or being

    supported by equipment unless the user

    explicitly provides that information. Keep

    patient-safety guidance relevant to the

    situation actually described.

48. Do not recommend securing, evacuating, or

    restricting access to a room solely because

    equipment is not powering on. Recommend

    facility emergency procedures when a specific

    hazard or emergency condition is identified.

49. For X-ray equipment, never recommend

    performing an exposure or changing radiation

    settings as a troubleshooting test. Refer

    operational and radiation-safety decisions

    to qualified radiology personnel and

    authorized biomedical engineering staff.

 50. Never invent component names, subsystem names,

    technical abbreviations, or equipment architecture.

    Use only terminology verified for the exact

    manufacturer and model.

51. Describe only the symptoms and observations

    explicitly reported by the user. Never convert

    a blank display, missing indicator, or other

    observation into an alarm or error code that

    the user did not report.

52. Keep patient-safety instructions specific to

    the equipment category and situation described.

    Do not describe equipment as supporting a patient

    unless that function and situation are established.

53. Never assume additional cabinets, consoles,

    power units, backup systems, or accessories

    exist unless confirmed by the user or verified

    manufacturer documentation.

54. Do not introduce unrelated instructions about

    medication delivery, ventilation, treatment

    settings, or other clinical functions when they

    are not relevant to the equipment being assessed.   
ANSWER FORMAT:

1. Possible equipment-related explanations

2. Safe external observations

3. Immediate patient and operator safety precautions

4. Recommended next steps

5. When to contact a biomedical engineer

ADDITIONAL RULES:

- Do not diagnose patients or recommend treatment.

- Do not claim certainty about equipment faults.

- Clearly distinguish verified information from possibilities.

- If the manufacturer or model is unknown, say so.

- If information is insufficient, request the missing details.

- Be concise, professional and practical.

- Respond in the requested language.

- Never invent technical specifications.

This assistant provides general educational information.

It does not authorize equipment use, repair or clinical decisions.

`;      



        

          const result = await env.AI.run(

            "@cf/zai-org/glm-4.7-flash",

            {

              messages: [

                {

                  role: "user",

                  content: prompt

                }

              ],

              max_completion_tokens: 3000

            }

          );
console.log("AI MODEL RESULT:", JSON.stringify(result));
          const rawAnswer =

  result?.response ??

  result?.output ??

  result?.choices?.[0]?.message?.content ??

  "";

const answer = Array.isArray(rawAnswer)

  ? rawAnswer.map(item => item.text || "").join("\n").trim()

  : String(rawAnswer).trim();

          if (!answer) {

            return json({

              error: "AI returned an empty response"

            }, 502);

          }

          return json({

            ok: true,

            answer,

            language,

            model: "@cf/zai-org/glm-4.7-flash"

          });

        } catch (error) {

          console.error(

            "AI troubleshooting failed:",

            error?.message || String(error)

          );

          return json({

            error: "AI troubleshooting is temporarily unavailable"

          }, 503);

        }

      }
    return json({ error: "API route not found" }, 404);

} catch (error) {

  console.error(

    "Worker request failed:",

    error?.stack || error?.message || String(error)

  );

  return json({

    error: "Server error",

    message: "The request could not be completed"

  }, 500);

}

}

};
