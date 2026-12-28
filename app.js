const equipment = [
 {id:'ct',name:'CT Scanner',so:'Mashiinka CT Scan',icon:'🖥️',purpose:'Produces cross-sectional X-ray images for clinical assessment.',checks:['Confirm the room and access controls follow facility policy.','Check the equipment exterior and visible cables for damage.','Confirm the scheduled quality-control and service status with the responsible team.'],escalate:'Do not use if there is visible damage, an unexpected warning, failed quality control or a room-safety concern.'},
 {id:'mri',name:'MRI Scanner',so:'Mashiinka MRI',icon:'🧲',purpose:'Uses a strong magnetic field and radio waves to create images.',checks:['Keep the controlled MRI area and screening process in place.','Check visible surfaces and accessories for damage.','Confirm required safety checks and service status with the MRI team.'],escalate:'Never take an unverified object into the MRI controlled area. Stop and contact the MRI safety lead for any concern.'},
 {id:'mra',name:'MRA',so:'MRA',icon:'🩻',purpose:'MRI-based imaging used to examine blood vessels.',checks:['Follow MRI screening and controlled-area procedures.','Check visible equipment and accessories for damage.','Confirm scheduled quality checks with the imaging team.'],escalate:'Use MRI safety procedures; refer unexpected warnings or safety concerns to qualified staff.'},
 {id:'ecg',name:'ECG Machine',so:'Mashiinka ECG',icon:'💓',purpose:'Records the electrical activity of the heart.',checks:['Inspect lead wires, connectors and electrodes for visible damage.','Confirm accessories are clean and available according to local policy.','Check that the device has passed its required inspection.'],escalate:'Do not rely on questionable readings. Follow clinical escalation procedures and contact biomedical staff for equipment concerns.'},
 {id:'xray',name:'X-ray System',so:'Mashiinka X-ray',icon:'☢️',purpose:'Uses X-rays to create diagnostic images.',checks:['Check visible cables, controls and external surfaces.','Confirm radiation warning indicators and room controls are operating under local policy.','Verify inspection and quality-control status.'],escalate:'Stop use and notify the radiation safety lead if a room control, warning indicator or safety feature appears faulty.'},
 {id:'ultrasound',name:'Ultrasound',so:'Ultrasound',icon:'📡',purpose:'Uses sound waves to produce images of internal structures.',checks:['Inspect probes and cables for cracks or damage.','Confirm cleaning and probe-handling requirements are followed.','Check accessories and service status.'],escalate:'Remove damaged probes or cables from use and follow approved cleaning and reporting procedures.'},
 {id:'ventilator',name:'Ventilator',so:'Mashiinka neefsiiya',icon:'🫁',purpose:'Supports or controls a patient’s breathing under clinical supervision.',checks:['Check the external condition and accessories using the manufacturer checklist.','Confirm required pre-use checks are completed by trained staff.','Verify service and preventive-maintenance status.'],escalate:'A ventilator concern is urgent: follow the clinical emergency plan, use an approved alternative and alert qualified clinical and biomedical staff.'},
 {id:'anaesthesia',name:'Anaesthesia Machine',so:'Mashiinka suuxinta',icon:'🏥',purpose:'Delivers and monitors anaesthesia in a controlled clinical setting.',checks:['Only trained staff should complete the approved pre-use checklist.','Inspect visible hoses, cables and accessories for damage.','Confirm required inspection and service records are current.'],escalate:'Do not use if any required check fails or an alarm or leak is suspected. Follow theatre policy and contact qualified staff.'},
 {id:'oxygen',name:'Oxygen Concentrator',so:'Mashiinka oksijiinta',icon:'🫧',purpose:'Concentrates oxygen from ambient air for prescribed use.',checks:['Check the casing, power cable and air vents for visible damage or obstruction.','Confirm cleaning and filter servicing follow the manufacturer schedule.','Check maintenance status and any displayed warning.'],escalate:'Do not use damaged equipment. Follow the clinical oxygen backup plan and contact biomedical staff.'},
 {id:'monitor',name:'Patient Monitor',so:'Kormeeraha bukaanka',icon:'📟',purpose:'Displays patient observations using connected sensors.',checks:['Inspect sensor leads, cuffs, probes and connectors.','Confirm accessories are compatible and clean according to policy.','Check the device inspection status and alarm settings under clinical policy.'],escalate:'Do not rely on an unexpected reading or failed alarm. Follow clinical assessment and escalation procedures.'},
 {id:'defib',name:'Defibrillator',so:'Mashiinka defibrillator',icon:'⚡',purpose:'Provides electrical therapy in emergencies when used by trained responders.',checks:['Confirm readiness checks are completed by trained staff.','Inspect pads, cables, battery indicator and casing.','Check expiry dates and service status according to policy.'],escalate:'If readiness is uncertain, alert the emergency team and arrange an approved alternative immediately.'},
 {id:'infusion',name:'Infusion Pump',so:'Bamka faleebada',icon:'💧',purpose:'Controls delivery of prescribed fluids or medicines.',checks:['Inspect the casing, power lead and accessories.','Confirm the approved functional check and service status.','Use only compatible consumables specified by the manufacturer.'],escalate:'For an alarm or suspected delivery problem, follow clinical policy immediately; do not change settings based on this guide.'},
  {id:'lab',name:'Laboratory Analyser',so:'Qalabka shaybaarka',icon:'🧪',purpose:'Performs laboratory measurements on prepared samples.',checks:['Inspect exterior, power cable and accessible accessories.','Check reagent, consumable and quality-control status using laboratory SOPs.','Confirm calibration and maintenance records are current.'],escalate:'Do not report results when quality control fails or instrument status is uncertain. Follow laboratory SOPs.'},

 {id:'hematology',name:'Hematology Analyzer (CBC)',so:'Mashiinka CBC',icon:'🩸',purpose:'Performs blood cell counts and hematology measurements.',checks:['Inspect the exterior and accessible accessories for visible damage.','Review reagent, control and consumable status according to laboratory SOPs.','Confirm quality-control, calibration and maintenance records.'],escalate:'Do not release results if quality control fails or instrument status is uncertain. Follow laboratory SOPs.'},

 {id:'chemistry',name:'Clinical Chemistry Analyzer',so:'Mashiinka Kiimikada Shaybaarka',icon:'🧪',purpose:'Measures chemical substances in blood and other body fluids.',checks:['Inspect the exterior and accessible accessories.','Review reagent and quality-control status according to laboratory SOPs.','Confirm calibration and maintenance records.'],escalate:'Do not release results when quality control fails. Follow laboratory SOPs and contact qualified staff.'},

 {id:'hormone',name:'Hormone Analyzer (Immunoassay)',so:'Mashiinka Hormoonnada',icon:'🧬',purpose:'Measures hormones and other analytes using immunoassay methods.',checks:['Inspect the exterior and accessible accessories.','Review assay kits, reagent expiry and storage requirements.','Confirm quality-control and calibration records.'],escalate:'Do not release results if quality control or assay validity is uncertain. Follow laboratory SOPs.'},

 {id:'electrolyte',name:'Electrolyte Analyzer',so:'Mashiinka Electrolyte-ka',icon:'⚗️',purpose:'Measures electrolytes such as sodium, potassium and chloride.',checks:['Inspect the exterior and accessible accessories.','Review consumable and quality-control status according to laboratory SOPs.','Confirm calibration and maintenance records.'],escalate:'Do not release results if quality control fails or instrument status is uncertain.'},

 {id:'coagulation',name:'Coagulation Analyzer',so:'Mashiinka Baaritaanka Xinjirowga',icon:'🩸',purpose:'Performs laboratory tests related to blood coagulation.',checks:['Inspect the exterior and accessible accessories.','Review reagent expiry, storage and quality-control status.','Confirm calibration and maintenance records.'],escalate:'Do not release coagulation results when quality control fails. Follow laboratory SOPs.'},

 {id:'urine',name:'Urine Analyzer',so:'Mashiinka Baaritaanka Kaadida',icon:'🔬',purpose:'Performs urine chemistry and related laboratory measurements.',checks:['Inspect the exterior and accessible accessories.','Review test-strip or consumable expiry and storage requirements.','Confirm quality-control and maintenance records.'],escalate:'Do not release results when quality control fails or consumable validity is uncertain.'},

 {id:'centrifuge',name:'Laboratory Centrifuge',so:'Centrifuge-ka shaybaarka',icon:'🔄',purpose:'Separates sample components by spinning balanced containers.',checks:['Inspect rotor, lid and visible surfaces for damage.','Confirm rotor and accessories are approved for the instrument.','Check maintenance and inspection records.'],escalate:'Do not operate with visible damage, unusual noise or an unsecured lid. Refer to the manufacturer and trained service staff.'},
 
 {id:'microscope',name:'Microscope',so:'Mikroskoob',icon:'🔬',purpose:'Magnifies specimens for visual examination.',checks:['Inspect eyepieces, objectives, stage and power cable.','Clean optical surfaces only using approved materials and procedures.','Check illumination and service status.'],escalate:'Do not dismantle optical or electrical assemblies; report damage to the responsible technician.'},
 {id:'poc',name:'Point-of-Care Testing',so:'Baaritaanka goobta bukaanka',icon:'🩸',purpose:'Provides tests near the patient or care location.',checks:['Check device condition and approved test-strip or cartridge compatibility.','Verify lot, expiry and storage requirements.','Complete quality control according to the facility procedure.'],escalate:'Do not use expired materials or release results when quality control is unacceptable.'},
 {id:'bp',name:'Blood Pressure Monitor',so:'Qalabka cadaadiska dhiigga',icon:'🩺',purpose:'Measures blood pressure using an approved cuff and monitor.',checks:['Inspect cuff, tubing, connector and display.','Confirm cuff size and compatibility using clinical policy.','Check calibration or verification status.'],escalate:'Do not use damaged cuffs or equipment with uncertain measurement status.'},
 {id:'suction',name:'Suction Machine',so:'Mashiinka nuugista',icon:'🌬️',purpose:'Provides suction when clinically indicated.',checks:['Inspect casing, tubing, collection jar and connectors.','Check that disposable items and filters are handled per policy.','Confirm inspection and service status.'],escalate:'If suction is unavailable or equipment is damaged, follow the clinical backup plan and notify biomedical staff.'},
 {id:'autoclave',name:'Autoclave',so:'Autoclave-ka',icon:'♨️',purpose:'Uses a validated process to sterilize suitable instruments and materials.',checks:['Inspect the door seal and external surfaces.','Review cycle records, indicators and routine validation status.','Follow the facility sterilization SOP and manufacturer schedule.'],escalate:'Do not release a load if cycle parameters or indicators fail. Follow infection-prevention procedures.'},
 {id:'other',name:'Other Medical Equipment',so:'Qalab caafimaad oo kale',icon:'➕',purpose:'General reference category for equipment not listed above.',checks:['Identify the make, model and asset number.','Check the exterior for damage without opening covers.','Find the correct manufacturer manual and facility procedure.'],escalate:'If the device is unsafe or its status is uncertain, stop use and contact qualified biomedical engineering staff.'}
];
const translations={en:{start:'Start troubleshooting',eyebrow:'SAFE EQUIPMENT INFORMATION • VERSION 4.0',heroTitle:'Better equipment information. Safer healthcare.',heroText:'A practical information hub for healthcare equipment, routine checks, maintenance records and safe escalation.',explore:'Explore equipment',manage:'Manage equipment',safetyLabel:'Safety first:',safetyText:'For trained healthcare staff. Follow the manufacturer’s instructions and local clinical procedures. This tool does not diagnose faults or authorize repairs.',hubTitle:'Equipment support hub',hubText:'Find basic reference information, record routine observations and know when to escalate.',equipmentGroups:'Equipment groups',languageSupport:'Language support',referenceAccess:'Reference access',directoryEyebrow:'EQUIPMENT DIRECTORY',directoryTitle:'Explore equipment',directoryText:'Select a device to view its purpose, routine observations and safe escalation guidance.',supportEyebrow:'GUIDED SAFETY ASSISTANT',supportTitle:'Guided Safety Assistant',supportText:'Describe what you observe to receive safety-focused guidance. This tool does not diagnose faults or recommend repairs.',equipment:'Equipment',issue:'Issue or symptom',issuePower:'Device will not power on',issueAlarm:'Alarm or warning message',issueReading:'Unexpected or unstable reading',issueDamage:'Visible damage, fluid or unusual smell',issueRoutine:'Routine check before use',showChecks:'Show safe guidance',describeProblem:'Describe what you observe (do not enter patient information)',problemPlaceholder:'e.g. The screen shows an alarm code…',guidancePlaceholder:'Your guidance will appear here.',guidanceHint:'If a device may be unsafe, stop using it, follow local procedures and contact the biomedical engineering team.',inventoryEyebrow:'EQUIPMENT REGISTER',inventoryTitle:'Hospital equipment inventory',inventoryText:'Keep a simple browser-based list for hospitals, departments and equipment. Data stays on this device.',addEquipment:'Add equipment',hospital:'Hospital / facility',department:'Department',assetId:'Asset ID / serial number (optional)',status:'Status',saveEquipment:'Save equipment',registeredEquipment:'Registered equipment',exportCsv:'Export CSV',noInventory:'No equipment registered yet.',recordsEyebrow:'LOCAL RECORDS',recordsTitle:'Maintenance log',recordsText:'Record routine checks and observations. Records stay in this browser only.',facilityDepartment:'Facility / department',observation:'Check performed / observation',saveRecord:'Save record',recentRecords:'Recent records',print:'Print / Save PDF',noRecords:'No records saved yet.',escalationTitle:'When to stop and escalate',escalationText:'Remove equipment from service when it appears damaged, behaves unexpectedly, fails a required check, or may put a patient or operator at risk. Follow facility policy, label it clearly, use an approved alternative and contact qualified biomedical engineering staff. Do not open equipment covers or attempt internal repairs unless authorized and trained.',footerText:'Educational reference only • No connection to medical devices • No patient data',search:'Search equipment…',purpose:'Purpose',routine:'Routine observations',escalate:'Stop and escalate if',saved:'Saved successfully.',delete:'Delete',emptySearch:'No matching equipment found.',selectDevice:'Select equipment',urgent:'Safety reminder: follow your facility’s emergency and clinical procedures. This guide does not replace trained clinical judgement.',devicePower:'For a power concern, check only the external power connection if permitted by local policy. Do not open the device. If it remains unavailable, use an approved alternative and report it.',deviceAlarm:'Record the exact displayed message and identify the device. Follow the manufacturer manual and local escalation procedure; do not silence or bypass safety alarms.',deviceReading:'Do not rely on an unexpected reading. Follow clinical assessment procedures, verify using an approved alternative when directed, and report the equipment concern.',deviceDamage:'Stop using the equipment, label it clearly and keep it out of service. Do not touch exposed wiring, fluids or internal parts. Notify qualified staff.',deviceRoutine:'Complete only the manufacturer’s approved pre-use checks and your facility SOP. Record the result; do not use the device if a required check fails.'},so:{start:'Bilow hagidda ciladda',eyebrow:'MACLUUMAAD QALAB OO BADBAADO LEH • NOOCA 4.0',heroTitle:'Macluumaad qalab oo wanaagsan. Daryeel caafimaad oo ammaan badan.',heroText:'Xarun macluumaad oo ku saabsan qalabka caafimaadka, hubinta joogtada ah, diiwaannada dayactirka iyo gudbinta arrimaha.',explore:'Baadh qalabka',manage:'Maamul qalabka',safetyLabel:'Badbaadadu waa koowaad:',safetyText:'Waxaa loogu talagalay shaqaalaha caafimaadka ee tababaran. Raac tilmaamaha soo-saaraha iyo habraacyada xarunta. Qalabkani ma baaro ciladaha mana oggola dayactir.',hubTitle:'Xarunta taageerada qalabka',hubText:'Hel macluumaad guud, diiwaangeli hubinnada joogtada ah, ogowna goorta arrin la gudbinayo.',equipmentGroups:'Noocyada qalabka',languageSupport:'Luqadaha',referenceAccess:'Helitaan tixraac',directoryEyebrow:'LIISKA QALABKA',directoryTitle:'Baadh qalabka',directoryText:'Dooro qalab si aad u aragto shaqadiisa, hubinnada caadiga ah iyo tilmaamaha badbaadada.',supportEyebrow:'KAALIYAHA HAGITAANKA BADBAADADA',supportTitle:'Kaaliyaha Hagitaanka Badbaadada',supportText:'Sharax waxa aad arkayso si aad u hesho hagitaan badbaado. Qalabkani ma ogaado ciladaha mana soo jeediyo dayactir.',equipment:'Qalabka',issue:'Dhibaatada ama calaamadda',issuePower:'Qalabku ma shidmayo',issueAlarm:'Digniin ama fariin qalad',issueReading:'Akhris aan caadi ahayn ama aan degganayn',issueDamage:'Dhaawac muuqda, dareere ama ur aan caadi ahayn',issueRoutine:'Hubin joogto ah ka hor isticmaalka',showChecks:'Muuji hagitaanka badbaadada',describeProblem:'Sharax waxa aad arkayso (ha gelin xog bukaanka aqoonsanaysa)',problemPlaceholder:'Tusaale: Shaashaddu waxay muujinaysaa digniin…',guidancePlaceholder:'Hagitaankaagu halkan ayuu ka muuqan doonaa.',guidanceHint:'Haddii qalabku aanu ammaan ahayn, jooji isticmaalka, raac habraaca xarunta oo la xiriir kooxda injineernimada biomedical.',inventoryEyebrow:'DIIWAANKA QALABKA',inventoryTitle:'Liiska qalabka isbitaalka',inventoryText:'Ku hay liis fudud oo ku saabsan isbitaallada, waaxyaha iyo qalabka. Xogtu waxay ku kaydsan tahay qalabkan.',addEquipment:'Ku dar qalab',hospital:'Isbitaal / xarun',department:'Waaxda',assetId:'Lambarka hantida / serial (ikhtiyaari)',status:'Xaaladda',saveEquipment:'Kaydi qalabka',registeredEquipment:'Qalabka diiwaangashan',exportCsv:'Soo saar CSV',noInventory:'Weli qalab lama diiwaangelin.',recordsEyebrow:'DIIWAAN MAXALLI AH',recordsTitle:'Diiwaanka dayactirka',recordsText:'Diiwaangeli hubinnada iyo aragtiyada. Diiwaannadu waxay ku jiraan browser-kan oo keliya.',facilityDepartment:'Xarunta / waaxda',observation:'Hubinta la sameeyay / aragtida',saveRecord:'Kaydi diiwaanka',recentRecords:'Diiwaannadii u dambeeyay',print:'Daabac / Kaydi PDF',noRecords:'Weli diiwaan lama kaydin.',escalationTitle:'Goorta la joojinayo oo arrinta la gudbinayo',escalationText:'Ka saar qalabka adeegga haddii uu dhaawacmo, si lama filaan ah u shaqeeyo, ku guuldarraysto hubin loo baahan yahay ama khatar gelin karo bukaanka ama shaqaalaha. Raac siyaasadda xarunta, si cad u calaamadee, isticmaal qalab kale oo la ansixiyay, lana xiriir shaqaale biomedical oo aqoon leh. Ha furin daboolka qalabka hana isku dayin dayactir gudaha ah haddii aan laguu oggolaan oo aadan tababar u lahayn.',footerText:'Tixraac waxbarasho oo keliya • Qalab caafimaad kuma xirna • Xog bukaan ma jirto',search:'Raadi qalab…',purpose:'Ujeeddo',routine:'Hubinnada joogtada ah',escalate:'Jooji oo gudbi haddii',saved:'Si guul leh ayaa loo kaydiyay.',delete:'Tirtir',emptySearch:'Qalab ku habboon lama helin.',selectDevice:'Dooro qalab',urgent:'Xusuusin badbaado: raac habraacyada degdegga ah iyo kuwa caafimaad ee xaruntaada. Hagitaankani ma beddelayo go’aanka shaqaale tababaran.',devicePower:'Haddii korontadu dhibaato leedahay, hubi oo keliya xiriirka korontada ee dibadda haddii siyaasadda xaruntu oggol tahay. Ha furin qalabka. Haddii uusan shaqayn, isticmaal qalab kale oo la ansixiyay oo soo sheeg.',deviceAlarm:'Qor fariinta saxda ah ee shaashadda ka muuqata oo aqoonso qalabka. Raac buugga soo-saaraha iyo habraaca gudbinta; ha aamusiin hana hareer marin digniinaha badbaadada.',deviceReading:'Ha ku tiirsanaan akhris aan caadi ahayn. Raac habraaca qiimaynta caafimaadka, isticmaal hab kale oo la ansixiyay haddii lagu faro, kana warbixi dhibaatada qalabka.',deviceDamage:'Jooji isticmaalka qalabka, calaamadee oo ka saar adeegga. Ha taaban fiilooyin bannaanka yaal, dareere ama qaybaha gudaha. Ogeysii shaqaale aqoon leh.',deviceRoutine:'Samee oo keliya hubinnada ka hor isticmaalka ee soo-saaruhu ansixiyay iyo habraaca xarunta. Diiwaangeli natiijada; ha isticmaalin qalab haddii hubin khasab ahi fashilanto.'}};
let lang='en';const $=id=>document.getElementById(id);const t=k=>translations[lang][k]||translations.en[k]||k;const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function renderEquipment(filter=''){const grid=$('equipmentGrid');const list=equipment.filter(d=>(d.name+' '+d.so+' '+d.purpose).toLowerCase().includes(filter.toLowerCase()));grid.innerHTML=list.map(d=>`<button class="equipment-card" type="button" data-id="${d.id}"><span class="icon">${d.icon}</span><strong>${lang==='so'?esc(d.so):esc(d.name)}</strong><span>${esc(lang==='so'?d.name:d.purpose)}</span></button>`).join('')||`<p class="muted">${t('emptySearch')}</p>`;grid.querySelectorAll('[data-id]').forEach(b=>b.addEventListener('click',()=>showDetail(b.dataset.id)));$('equipmentCount').textContent=equipment.length}
function showDetail(id){const d=equipment.find(x=>x.id===id);if(!d)return;const box=$('equipmentDetail');box.classList.remove('hidden');box.innerHTML=`<span class="detail-tag">${lang==='so'?'QALAB':'EQUIPMENT'}</span><h3>${d.icon} ${esc(lang==='so'?d.so:d.name)}</h3><p>${esc(d.purpose)}</p><h4>${t('purpose')}</h4><p>${esc(d.purpose)}</p><h4>${t('routine')}</h4><ul>${d.checks.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><h4>${t('escalate')}</h4><p>${esc(d.escalate)}</p>`;box.scrollIntoView({behavior:'smooth',block:'nearest'})}
function fillSelects(){

  ['deviceSelect','inventoryDevice'].forEach(id=>{

    $(id).innerHTML=equipment.map(d=>

      `<option value="${d.id}">${esc(d.name)}</option>`

    ).join('');

  });

}
function applyLanguage(){document.documentElement.lang=lang;document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(translations[lang][k])el.textContent=t(k)});$('languageBtn').textContent=lang==='en'?'Af Soomaali':'English';$('searchInput').placeholder=t('search');$('searchInput').setAttribute('aria-label',t('search'));document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{const k=el.dataset.i18nPlaceholder;if(translations[lang][k])el.placeholder=t(k)});renderEquipment($('searchInput').value);fillSelects();renderInventory();renderLogs()}
$('languageBtn').addEventListener('click',()=>{lang=lang==='en'?'so':'en';applyLanguage()});$('searchInput').addEventListener('input',e=>renderEquipment(e.target.value));
$('supportForm').addEventListener('submit', async e => {

  e.preventDefault();

  const button = e.submitter;

  const guidance = $('guidance');

  const issue = $('issueSelect').value;

  const device = equipment.find(

    d => d.id === $('deviceSelect').value

  );

  const description = $('problemDescription').value.trim();
const manufacturer = $('manufacturerInput').value.trim();

const model = $('modelInput').value.trim();

const errorCode = $('errorCodeInput').value.trim();
  if (!device || !description) {

    guidance.textContent =

      'Please select equipment and describe the issue.';

    return;

  }

  if (!getToken()) {

    guidance.textContent =

      'Please log in to use AI equipment troubleshooting.';

    return;

  }

  if (button) {

    button.disabled = true;

    button.textContent = 'AI is analysing...';

  }

  guidance.textContent = 'Connecting to Healthcare Machines AI...';

  try {

    const result = await apiRequest('/api/ai-troubleshoot', {

      method: 'POST',

      body: JSON.stringify({

        equipment: device.name,

       manufacturer: manufacturer,

model: model,

error_code: errorCode,

        

        alarm: issue,

        description: description,

        language: lang

      })

    });

    if (!result.answer) {

      throw new Error('The AI returned an empty response.');

    }

    guidance.innerHTML = `

      <div class="priority-badge priority-review">

        AI GUIDANCE — FOLLOW FACILITY PROCEDURE

      </div>

      <h3>${esc(

        lang === 'so'

          ? 'Hagitaanka AI'

          : 'AI Equipment Assessment'

      )} — ${esc(device.name)}</h3>

      <div id="aiAnswer"></div>

      <p class="urgent">${esc(t('urgent'))}</p>

    `;

    $('aiAnswer').textContent = result.answer;

  } catch (error) {

    guidance.textContent =

      'AI troubleshooting could not complete: ' + error.message;

  } finally {

    if (button) {

      button.disabled = false;

      button.textContent = t('showChecks');

    }

  }

});
// ============================================

// HEALTHCARE MACHINES AI — V4.0

// AUTHENTICATION AND DATABASE CONNECTION

// ============================================

const API = 'https://healthcare-machine-aix.xoosh280.workers.dev';

const get = (key) => {

  try {

    return JSON.parse(localStorage.getItem(key) || '[]');

  } catch {

    return [];

  }

};

const put = (key, value) => {

  localStorage.setItem(key, JSON.stringify(value));

};

// Secure session storage for this browser tab

const getToken = () => sessionStorage.getItem('hm_token');

const getUser = () => {

  try {

    return JSON.parse(sessionStorage.getItem('hm_user') || 'null');

  } catch {

    return null;

  }

};

function saveSession(data) {

  if (!data || !data.token || !data.user) {

    throw new Error('Invalid login response.');

  }

  sessionStorage.setItem('hm_token', data.token);

  sessionStorage.setItem('hm_user', JSON.stringify(data.user));

}

function clearSession() {

  sessionStorage.removeItem('hm_token');

  sessionStorage.removeItem('hm_user');

}

async function apiRequest(path, options = {}) {

  const headers = {

    'Content-Type': 'application/json',

    ...(options.headers || {})

  };

  if (getToken()) {

    headers.Authorization = 'Bearer ' + getToken();

  }

  const response = await fetch(API + path, {

    ...options,

    headers

  });

  const result = await response.json();

  if (!response.ok) {

    if (response.status === 401) {

      clearSession();

      updateAuthUI();

    }

    throw new Error(

      result.error || result.message || 'Request failed'

    );

  }

  return result;

}

// ============================================

// AUTHENTICATION UI

// ============================================

function updateAuthUI() {

  const user = getUser();

  const status = $('authStatus');

  const logout = $('logoutBtn');

  if (status) {

    status.textContent = user

      ? 'Logged in: ' + user.full_name + ' — ' + user.hospital_name

      : 'Please log in or register your hospital.';

  }

  if (logout) logout.hidden = !user;

  // Hide hospital records when nobody is logged in.

  [

    'inventory',

    'records',

    'repairRecords',

    'calibrationRecords',

    'cloudDatabase'

  ].forEach(id => {

    const section = $(id);

    if (section) section.hidden = !user;

  });

  // Disable private forms when logged out.

  [

    'inventoryForm',

    'logForm',

    'repairForm',

    'calibrationForm'

  ].forEach(id => {

    const form = $(id);

    if (form) {

      form.querySelectorAll('input, select, textarea, button')

        .forEach(control => {

          control.disabled = !user;

        });

    }

  });

  // Automatically show the logged-in hospital.

  if (user && $('hospitalInput')) {

    $('hospitalInput').value = user.hospital_name || '';

  }

  if (!user) {

    if ($('inventoryList')) {

      $('inventoryList').innerHTML =

        '<p class="muted">Please log in to view records.</p>';

    }

    if ($('logList')) {

      $('logList').innerHTML =

        '<p class="muted">Please log in to view records.</p>';

    }

    if ($('cloudStatus')) {

      $('cloudStatus').textContent =

        'Please log in to view hospital database records.';

    }

  }

}
  

  

  

 


  


// ============================================

// REGISTER HOSPITAL

// ============================================

$('registerForm').addEventListener('submit', async e => {

  e.preventDefault();

  const button = e.target.querySelector('button[type="submit"]');

  button.disabled = true;

  try {

    const result = await apiRequest('/api/register', {

      method: 'POST',

      body: JSON.stringify({

        hospital_name: $('registerHospital').value.trim(),

        country: $('registerCountry').value.trim(),

        city: $('registerCity').value.trim(),

        full_name: $('registerName').value.trim(),

        email: $('registerEmail').value.trim(),

        password: $('registerPassword').value

      })

    });

    saveSession(result);

    e.target.reset();

    updateAuthUI();

    await loadHospitalData();

    alert('Hospital account created successfully!');

  } catch (error) {

    alert('Registration failed: ' + error.message);

  } finally {

    button.disabled = false;

  }

});

// ============================================

// HOSPITAL LOGIN

// ============================================

$('loginForm').addEventListener('submit', async e => {

  e.preventDefault();

  const button = e.target.querySelector('button[type="submit"]');

  button.disabled = true;

  try {

    const result = await apiRequest('/api/login', {

      method: 'POST',

      body: JSON.stringify({

        email: $('loginEmail').value.trim(),

        password: $('loginPassword').value

      })

    });

    saveSession(result);

    $('loginPassword').value = '';

    updateAuthUI();

    await loadHospitalData();

    alert('Login successful!');

  } catch (error) {

    alert('Login failed: ' + error.message);

  } finally {

    button.disabled = false;

  }

});

// ============================================

// LOGOUT

// ============================================

$('logoutBtn').addEventListener('click', async () => {

  try {

    if (getToken()) {

      await apiRequest('/api/logout', {

        method: 'POST'

      });

    }

  } catch (error) {

    console.error('Logout:', error);

  }

  clearSession();

  updateAuthUI();

  $('inventoryList').innerHTML =

    '<p class="muted">Please log in to view records.</p>';

  $('logList').innerHTML =

    '<p class="muted">Please log in to view records.</p>';

  $('cloudStatus').textContent =

    'Logged out. Hospital records are hidden.';

  alert('You have logged out.');

});

// ============================================

// VERIFY EXISTING SESSION

// ============================================

async function verifySession() {

  if (!getToken()) {

    updateAuthUI();

    return false;

  }

  try {

    const result = await apiRequest('/api/me', {

      method: 'GET'

    });

    sessionStorage.setItem(

      'hm_user',

      JSON.stringify(result.user)

    );

    updateAuthUI();

    return true;

  } catch (error) {

    clearSession();

    updateAuthUI();

    return false;

  }

}
// ============================================

// EQUIPMENT INVENTORY

// ============================================

let cloudInventory = [];

async function renderInventory() {

  const box = $('inventoryList');

  if (!box) return;

  if (!getToken()) {

    box.innerHTML = '<p class="muted">Please log in to view hospital equipment.</p>';

    return;

  }

  box.innerHTML = '<p class="muted">Loading equipment...</p>';

  try {

    const rows = await apiRequest('/api/equipment');

    cloudInventory = Array.isArray(rows) ? rows : [];

    box.innerHTML = cloudInventory.length

      ? cloudInventory.map(row => `

        <div class="record-item">

          <strong>${esc(row.name)} — ${esc(row.status || 'Unknown')}</strong>

          <small>

            ${esc(row.department || '')}

            • Asset ID: ${esc(row.serial_number || 'Not provided')}

          </small>

        </div>

      `).join('')

      : `<p class="muted">${t('noInventory')}</p>`;

  } catch (error) {

    box.innerHTML = `<p class="muted">${esc(error.message)}</p>`;

  }

}

// ============================================

// LOAD EQUIPMENT INTO SELECT MENUS

// ============================================

async function loadMaintenanceEquipment() {

  const selects = [

    $('logDevice'),

    $('repairDevice'),

    $('calibrationDevice')

  ].filter(Boolean);

  if (!getToken()) {

    selects.forEach(select => {

      select.innerHTML = '<option value="">Please log in first</option>';

    });

    return;

  }

  try {

    const rows = await apiRequest('/api/equipment');

    cloudInventory = Array.isArray(rows) ? rows : [];

    const options = `

      <option value="">Select registered equipment</option>

      ${cloudInventory.map(row => `

        <option value="${Number(row.id)}">

          ${esc(row.name)} — ${esc(row.serial_number || 'No asset ID')}

        </option>

      `).join('')}

    `;

    selects.forEach(select => {

      select.innerHTML = options;

    });

  } catch (error) {

    selects.forEach(select => {

      select.innerHTML = '<option value="">Could not load equipment</option>';

    });

  }

}

// ============================================

// SAVE EQUIPMENT

// ============================================

$('inventoryForm').addEventListener('submit', async e => {

  e.preventDefault();

  if (!getToken()) {

    alert('Please log in first.');

    return;

  }

  const hospital = $('hospitalInput').value.trim();

  const department = $('departmentInput').value.trim();

  const deviceId = $('inventoryDevice').value;

  const asset = $('assetInput').value.trim();

  const status = $('statusInput').value;

  const device = equipment.find(item => item.id === deviceId);

  if (!device) {

    alert('Please select valid equipment.');

    return;

  }

  try {

    const result = await apiRequest('/api/equipment', {

      method: 'POST',

      body: JSON.stringify({

        name: device.name,

        category: device.category || device.id,

        department,

        serial_number: asset,

        status

      })

    });

    e.target.reset();

    await loadHospitalData();

    alert('Equipment saved successfully!');

  } catch (error) {

    alert('Equipment was not saved: ' + error.message);

  }

});

// ============================================

// SAVE MAINTENANCE RECORD

// ============================================

$('logForm').addEventListener('submit', async e => {

  e.preventDefault();

  if (!getToken()) {

    alert('Please log in first.');

    return;

  }

  const equipmentId = Number($('logDevice').value);

  const facility = $('logFacility').value.trim();

  const observation = $('logObservation').value.trim();

  if (!equipmentId || !observation) {

    alert('Select equipment and enter an observation.');

    return;

  }

  try {

    await apiRequest('/api/maintenance', {

      method: 'POST',

      body: JSON.stringify({

        equipment_id: equipmentId,

        description: observation,

        maintenance_type: 'Routine check',

        maintenance_date: new Date().toISOString().slice(0, 10)

      })

    });

    e.target.reset();

    await loadHospitalData();

    alert('Maintenance record saved successfully!');

  } catch (error) {

    alert('Maintenance record was not saved: ' + error.message);

  }

});

// ============================================

// DISPLAY MAINTENANCE RECORDS

// ============================================

async function renderLogs() {

  const box = $('logList');

  if (!box) return;

  if (!getToken()) {

    box.innerHTML = '<p class="muted">Please log in to view records.</p>';

    return;

  }

  box.innerHTML = '<p class="muted">Loading maintenance records...</p>';

  try {

    const rows = await apiRequest('/api/maintenance');

    box.innerHTML = rows.length

      ? rows.map(row => `

        <div class="record-item">

          <strong>${esc(row.equipment_name || 'Registered equipment')}</strong>

          <small>${esc(row.maintenance_date || '')} • ${esc(row.facility || '')}</small>

          <p>${esc(row.description || '')}</p>

        </div>

      `).join('')

      : `<p class="muted">${t('noRecords')}</p>`;

  } catch (error) {

    box.innerHTML = `<p class="muted">${esc(error.message)}</p>`;

  }

}

// ============================================

// SAVE REPAIR HISTORY

// ============================================

$('repairForm').addEventListener('submit', async e => {

  e.preventDefault();

  if (!getToken()) {

    alert('Please log in first.');

    return;

  }

  const equipmentId = Number($('repairDevice').value);

  const problem = $('repairProblem').value.trim();

  const actionTaken = $('repairAction').value.trim();

  const repairDate = $('repairDate').value;

  const technician = $('repairTechnician').value.trim();

  const status = $('repairStatus').value;

  if (!equipmentId || !problem || !actionTaken || !repairDate || !technician) {

    alert('Please complete all required repair fields.');

    return;

  }

  try {

    await apiRequest('/api/repair-history', {

      method: 'POST',

      body: JSON.stringify({

        equipment_id: equipmentId,

        problem,

        action_taken: actionTaken,

        repair_date: repairDate,

        technician,

        status

      })

    });

    e.target.reset();

    await loadHospitalData();

    alert('Repair history saved successfully!');

  } catch (error) {

    alert('Repair record was not saved: ' + error.message);

  }

});

// ============================================

// SAVE CALIBRATION RECORD

// ============================================

$('calibrationForm').addEventListener('submit', async e => {

  e.preventDefault();

  if (!getToken()) {

    alert('Please log in first.');

    return;

  }

  const equipmentId = Number($('calibrationDevice').value);

  const calibrationDate = $('calibrationDate').value;

  const nextDueDate = $('nextDueDate').value;

  const resultText = $('calibrationResult').value.trim();

  const technician = $('calibrationTechnician').value.trim();

  if (!equipmentId || !calibrationDate || !resultText) {

    alert('Please select equipment, date and result.');

    return;

  }

  try {

    await apiRequest('/api/calibration', {

      method: 'POST',

      body: JSON.stringify({

        equipment_id: equipmentId,

        calibration_date: calibrationDate,

        next_due_date: nextDueDate,

        result: resultText,

        technician

      })

    });

    e.target.reset();

    await loadHospitalData();

    alert('Calibration record saved successfully!');

  } catch (error) {

    alert('Calibration record was not saved: ' + error.message);

  }

});

// ============================================

// CLOUD DATABASE DASHBOARD

// ============================================

async function loadCloudRecords() {

  const sections = [

    { path: '/api/hospitals', id: 'cloudHospitals' },

    { path: '/api/equipment', id: 'cloudEquipment' },

    { path: '/api/maintenance', id: 'cloudMaintenance' },

    { path: '/api/calibration', id: 'cloudCalibration' },

    { path: '/api/repair-history', id: 'cloudRepairs' }

  ];

  const status = $('cloudStatus');

  if (!getToken()) {

    status.textContent = 'Please log in to view hospital records.';

    sections.forEach(section => {

      $(section.id).innerHTML =

        '<p class="muted">Login required.</p>';

    });

    return;

  }

  status.textContent = 'Loading hospital database...';

  let successful = 0;

  await Promise.all(sections.map(async section => {

    const box = $(section.id);

    try {

      const rows = await apiRequest(section.path);

      box.innerHTML = rows.length

        ? rows.map(row => `

          <div class="cloud-record">

            ${Object.entries(row).map(([key, value]) => `

              <small>${esc(key.replace(/_/g, ' '))}</small>

              <strong>${esc(value ?? '')}</strong>

            `).join('')}

          </div>

        `).join('')

        : '<p class="muted">No records available.</p>';

      successful++;

    } catch (error) {

      box.innerHTML =

        `<p class="muted">${esc(error.message)}</p>`;

    }

  }));

  status.textContent =

    successful === 5

      ? 'Connected successfully — all five sections loaded.'

      : successful + ' of 5 database sections loaded.';

}

// ============================================

// LOAD ALL HOSPITAL DATA

// ============================================

async function loadHospitalData() {

  if (!getToken()) return;

  await Promise.all([

    renderInventory(),

    renderLogs(),

    loadMaintenanceEquipment(),

    loadCloudRecords()

  ]);

}

// ============================================

// EXPORT EQUIPMENT CSV

// ============================================

function downloadCsv(rows, filename) {

  const csv = rows.map(row =>

    row.map(value =>

      '"' + String(value ?? '').replace(/"/g, '""') + '"'

    ).join(',')

  ).join('\r\n');

  const blob = new Blob([csv], {

    type: 'text/csv;charset=utf-8;'

  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');

  link.href = url;

  link.download = filename;

  link.click();

  URL.revokeObjectURL(url);

}

$('exportInventory').addEventListener('click', async () => {

  if (!getToken()) {

    alert('Please log in first.');

    return;

  }

  try {

    const rows = await apiRequest('/api/equipment');

    const data = [

      ['Hospital ID', 'Department', 'Equipment', 'Asset ID', 'Status'],

      ...rows.map(row => [

        row.hospital_id,

        row.department,

        row.name,

        row.serial_number,

        row.status

      ])

    ];

    downloadCsv(data, 'healthcare-equipment-inventory.csv');

  } catch (error) {

    alert('Export failed: ' + error.message);

  }

});

// ============================================

// PRINT MAINTENANCE RECORDS

// ============================================

$('printRecords').addEventListener('click', () => {

  if (!getToken()) {

    alert('Please log in first.');

    return;

  }

  window.print();

});

// ============================================

// REFRESH DATABASE

// ============================================

$('refreshCloud').addEventListener('click', loadHospitalData);

// ============================================

// INITIALIZE APPLICATION

// ============================================

fillSelects();

renderEquipment();

updateAuthUI();

verifySession().then(async authenticated => {

  if (authenticated) {

    await loadHospitalData();

  }

});
