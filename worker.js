export default {

  async fetch(request, env) {
    const corsHeaders = {

      "Access-Control-Allow-Origin": "https://xoosh280.github.io",

      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",

      "Access-Control-Allow-Headers": "Content-Type"

    };

    const corsJson = (data, init = {}) =>

      new Response(JSON.stringify(data), {

        ...init,

        headers: {

          "Content-Type": "application/json; charset=utf-8",

          ...corsHeaders,

          ...(init.headers || {})

        }

      });

    if (request.method === "OPTIONS") {

      return new Response(null, {

        status: 204,

        headers: corsHeaders

      });

    }
    const url = new URL(request.url);

    // Health check

    if (url.pathname === "/api/health") {

      return corsJson({

  ok: true,

  message: "Healthcare Machines AI backend is running",

  database: !!env.DB

});

        

      

    }

    // GET endpoints

    const queries = {

      "/api/hospitals":

        "SELECT * FROM hospitals ORDER BY id DESC",

      "/api/equipment":

        "SELECT * FROM equipment ORDER BY id DESC",

      "/api/maintenance": `

        SELECT maintenance.*, equipment.name AS equipment_name

        FROM maintenance

        LEFT JOIN equipment

          ON maintenance.equipment_id = equipment.id

        ORDER BY maintenance.id DESC

      `,

      "/api/calibration":

        "SELECT * FROM calibration ORDER BY id DESC",

      "/api/repair-history":

        "SELECT * FROM repair_history ORDER BY id DESC"

    };

    if (url.pathname.startsWith("/api/")) {

      // GET: Read database records

      if (request.method === "GET") {

        const query = queries[url.pathname];

        if (!query) {

          return corsJson(

            { ok: false, error: "API endpoint not found" },

            { status: 404 }

          );

        }

        try {

          const result = await env.DB.prepare(query).all();

        return corsJson({

            ok: true,

            data: result.results

          });

        } catch (error) {

          return corsJson(

            { ok: false, error: "Database query failed" },

            { status: 500 }

          );

        }

      }

      // POST: Save new equipment

      if (

        request.method === "POST" &&

        url.pathname === "/api/equipment"

      ) {

        try {

          const body = await request.json();

          const hospital = String(body.hospital || "").trim();

          const department = String(body.department || "").trim();

          const name = String(body.name || "").trim();

          const category = String(body.category || "").trim();

          const serial = String(body.serial_number || "").trim();

          const status = String(body.status || "Active").trim();

          if (!hospital || !name) {

            return corsJson(

              {

                ok: false,

                error: "Hospital and equipment name are required"

              },

              { status: 400 }

            );

          }

                  if (

            hospital.length > 150 ||

            department.length > 100 ||

            name.length > 150 ||

            category.length > 100 ||

            serial.length > 100 ||

            status.length > 50

          ) {

            return corsJson(

              { ok: false, error: "One or more fields are too long" },

              { status: 400 }

            );

          }

        

            

            

            

        

  

              

      

          let hospitalRow = await env.DB.prepare(

            "SELECT id FROM hospitals WHERE name = ? LIMIT 1"

          ).bind(hospital).first();

          if (!hospitalRow) {

            const created = await env.DB.prepare(

              "INSERT INTO hospitals (name, country, city) VALUES (?, ?, ?)"

            ).bind(hospital, "", "").run();

            hospitalRow = { id: created.meta.last_row_id };

          }

          const result = await env.DB.prepare(`

            INSERT INTO equipment

            (hospital_id, name, category, serial_number, status, department)

            VALUES (?, ?, ?, ?, ?, ?)

          `).bind(

            hospitalRow.id,

            name,

            category,

            serial,

            status,

            department

          ).run();

          return corsJson({

            ok: true,

            message: "Equipment saved successfully",

            id: result.meta.last_row_id

          });

        } catch (error) {

          return corsJson(

            { ok: false, error: "Could not save equipment" },

            { status: 500 }

          );

        }

      }

      // POST: Save maintenance record

      if (

        request.method === "POST" &&

        url.pathname === "/api/maintenance"

      ) {

        try {

          const body = await request.json();

          const equipmentId = Number(body.equipment_id);

          const description = String(body.description || "").trim();

          const facility = String(body.facility || "").trim();

          const date = String(body.maintenance_date || "").trim();

          const technician = String(body.technician || "").trim();

          const type = String(

            body.maintenance_type || "Routine observation"

          ).trim();

          if (

            !Number.isInteger(equipmentId) ||

            equipmentId < 1 ||

            !description

          ) {

            return corsJson(

              {

                ok: false,

                error: "Valid equipment ID and description are required"

              },

              { status: 400 }

            );

          }

          if (

            description.length > 2000 ||

            facility.length > 150 ||

            technician.length > 150 ||

            type.length > 100

          ) {

            return corsJson(

              { ok: false, error: "One or more fields are too long" },

              { status: 400 }

            );

          }

          const equipmentRow = await env.DB.prepare(

            "SELECT id FROM equipment WHERE id = ?"

          ).bind(equipmentId).first();

          if (!equipmentRow) {

            return Response.json(

              { ok: false, error: "Equipment not found" },

              { status: 404 }

            );

          }

          const result = await env.DB.prepare(`

            INSERT INTO maintenance

            (equipment_id, maintenance_type, description,

             maintenance_date, technician, facility)

            VALUES (?, ?, ?, ?, ?, ?)

          `).bind(

            equipmentId,

            type,

            description,

            date || null,

            technician,

            facility

          ).run();

          return corsJson({

            ok: true,

            message: "Maintenance record saved successfully",

            id: result.meta.last_row_id

          });

        } catch (error) {

          return corsJson(

            { ok: false, error: "Could not save maintenance record" },

            { status: 500 }

          );

        }

      }

      // POST: Save calibration record

      if (

        request.method === "POST" &&

        url.pathname === "/api/calibration"

      ) {

        try {

          const body = await request.json();

          const equipmentId = Number(body.equipment_id);

          const calibrationDate = String(

            body.calibration_date || ""

          ).trim();

          const nextDueDate = String(

            body.next_due_date || ""

          ).trim();

          const resultText = String(body.result || "").trim();

          const technician = String(body.technician || "").trim();

          if (

            !Number.isInteger(equipmentId) ||

            equipmentId < 1 ||

            !calibrationDate ||

            !resultText

          ) {

            
return corsJson({

  ok: false,

  error: "Equipment ID, calibration date and result are required"

},

{ status: 400 }

);
              
} 
                

                

              

              

            

          

          if (

            calibrationDate.length > 10 ||

            nextDueDate.length > 10 ||

            resultText.length > 1000 ||

            technician.length > 150

          ) {

            return corsJson(

              { ok: false, error: "One or more fields are too long" },

              { status: 400 }

            );

          }

          const equipmentRow = await env.DB.prepare(

            "SELECT id FROM equipment WHERE id = ?"

          ).bind(equipmentId).first();

          if (!equipmentRow) {

            
return corsJson(
              { ok: false, error: "Equipment not found" },

              { status: 404 }

            );

          }

          const saved = await env.DB.prepare(`

            INSERT INTO calibration

            (equipment_id, calibration_date, next_due_date, result, technician)

            VALUES (?, ?, ?, ?, ?)

          `).bind(

            equipmentId,

            calibrationDate,

            nextDueDate || null,

            resultText,

            technician

          ).run();

          return corsJson({

            ok: true,

            message: "Calibration record saved successfully",

            id: saved.meta.last_row_id

          });

        } catch (error) {

          return corsJson(

            { ok: false, error: "Could not save calibration record" },

            { status: 500 }

          );

        }

      }

      // POST: Save repair history

      if (

        request.method === "POST" &&

        url.pathname === "/api/repair-history"

      ) {

        try {

          const body = await request.json();

          const equipmentId = Number(body.equipment_id);

          const problem = String(body.problem || "").trim();

          const actionTaken = String(body.action_taken || "").trim();

          const repairDate = String(body.repair_date || "").trim();

          const technician = String(body.technician || "").trim();

          const status = String(body.status || "Recorded").trim();

          if (

  !Number.isInteger(equipmentId) ||

  equipmentId < 1 ||

  !problem

) {

  return corsJson(

    {

      ok: false,

      error: "Equipment ID and problem description are required"

    },

    { status: 400 }

  );

}

            

            

          

  



    

  

  



              

              

                

              

            

            

          

          if (

            problem.length > 2000 ||

            actionTaken.length > 2000 ||

            repairDate.length > 10 ||

            technician.length > 150 ||

            status.length > 100

          ) {

            return corsJson(

              { ok: false, error: "One or more fields are too long" },

              { status: 400 }

            );

          }

          const equipmentRow = await env.DB.prepare(

            "SELECT id FROM equipment WHERE id = ?"

          ).bind(equipmentId).first();

          if (!equipmentRow) {

            return corsJson(

              { ok: false, error: "Equipment not found" },

              { status: 404 }

            );

          }

          const saved = await env.DB.prepare(`

            INSERT INTO repair_history

            (equipment_id, problem, action_taken, repair_date, technician, status)

            VALUES (?, ?, ?, ?, ?, ?)

          `).bind(

            equipmentId,

            problem,

            actionTaken,

            repairDate || null,

            technician,

            status

          ).run();

          return corsJson({

            ok: true,

            message: "Repair history saved successfully",

            id: saved.meta.last_row_id

          });

        } catch (error) {

          return corsJson(

            { ok: false, error: "Could not save repair history" },

            { status: 500 }

          );

        }

      }

      return corsJson(

        { ok: false, error: "Method or API endpoint not allowed" },

        { status: 405 }

      );

    }

    // Serve website files

    return env.ASSETS.fetch(request);

  }

};
