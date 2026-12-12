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
$('supportForm').addEventListener('submit',e=>{
 e.preventDefault();
 const issue=$('issueSelect').value;
 const device=equipment.find(d=>d.id===$('deviceSelect').value);
 const description=$('problemDescription').value.trim();
 const key={power:'devicePower',alarm:'deviceAlarm',reading:'deviceReading',damage:'deviceDamage',routine:'deviceRoutine'}[issue];
 const text=description.toLowerCase();
 const urgentTerms=['smoke','fire','burning','electric shock','sparks','fluid inside','overheat','overheating','patient deterioration','not breathing','apnoea','no oxygen','ventilator failure','dabka','qiiq','gubasho','koronto','dhimbiil','kulul','neefsan la\'','oksijiin ma jiro','oxygen stopped','patient unresponsive','battery swelling','liquid spill'];
 const urgent=text && urgentTerms.some(term=>text.includes(term));
 const concernTerms=['alarm','warning','error','failed','failure','not working','damaged','broken','unusual noise','unstable','calibration','quality control','digniin','qalad','jaban','xumaaday','ma shaqaynayo'];
 const needsReview=urgent || concernTerms.some(term=>text.includes(term)) || ['alarm','reading','damage'].includes(issue);
 const priority=urgent?'URGENT — escalate immediately':needsReview?'REVIEW — follow facility procedure':'ROUTINE — follow approved checklist';
 const prioritySo=urgent?'DEGDEG — isla markiiba gudbi':needsReview?'DIB-U-EEGIS — raac habraaca xarunta':'JOOGTO — raac liiska hubinta ee la ansixiyay';
 const heading=lang==='so'?'Qiimayn hagitaan ah':'Guided assessment';
 const observed=lang==='so'?'Waxa aad sharaxday':'Your description';
 const noText=lang==='so'?'Faahfaahin dheeraad ah lama gelin.':'No additional description was entered.';
 const alertTitle=urgent?(lang==='so'?'DIGNIIN BADBAADO OO DEGDEG AH':'URGENT SAFETY ALERT'):(lang==='so'?'Tallaabooyinka badbaadada':'Safety steps');
 const alertText=urgent?(lang==='so'?'Jooji isticmaalka qalabka haddii ay ammaan tahay in sidaas la sameeyo. Raac qorshaha degdegga ah ee xarunta, u wareeji bukaanka hab kale oo la ansixiyay haddii loo baahdo, isla markiiba ogeysii shaqaalaha caafimaadka iyo biomedical ee u qalma.':'Stop using the equipment if it is safe to do so. Follow the facility emergency plan, move care to an approved alternative if needed, and immediately alert qualified clinical and biomedical staff.'):(lang==='so'?'Ha isku dayin dayactir gudaha ah, ha beddelin dejimaha, hana hareer marin digniinaha. Raac buugga soo-saaraha iyo habraaca xarunta.':'Do not attempt internal repairs, change settings, or bypass alarms. Follow the manufacturer manual and facility procedure.');
 const reported=description?esc(description):noText;
 const escalateText=lang==='so'?'Jooji isticmaalka haddii qalabku dhaawacmo, digniin aan la fahmin muujiyo ama hubin khasab ahi fashilanto. U gudbi shaqaalaha biomedical ee aqoonta leh.':device.escalate;
 const next=lang==='so'?'Diiwaangeli fariinta saxda ah ee shaashadda, lambarka qalabka iyo goorta ay dhacday.':'Record the exact display message, equipment asset ID, and when it occurred.';
 $('guidance').innerHTML=`<div class="priority-badge ${urgent?'priority-urgent':needsReview?'priority-review':'priority-routine'}">${esc(lang==='so'?prioritySo:priority)}</div><div class="empty-icon">${urgent?'!':'✓'}</div><h3>${esc(heading)} — ${esc(lang==='so'?device.so:device.name)}</h3><p><strong>${esc(observed)}:</strong> ${reported}</p><h3>${esc(alertTitle)}</h3><p>${esc(alertText)}</p><p>${esc(t(key))}</p><p>${esc(next)}</p><p><strong>${esc(t('escalate'))}:</strong> ${esc(escalateText)}</p><p class="urgent">${esc(t('urgent'))}</p>`;
});
const get=(k)=>{try{return JSON.parse(localStorage.getItem(k)||'[]')}catch{return[]}};const put=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
$('inventoryForm').addEventListener('submit', async e => {
    e.preventDefault();

  const hospital = $('hospitalInput').value.trim();

  const department = $('departmentInput').value.trim();

  const deviceId = $('inventoryDevice').value;

  const asset = $('assetInput').value.trim();

  const status = $('statusInput').value;

  const device = equipment.find(x => x.id === deviceId);

  if (!device) {

    alert('Please select valid equipment.');

    return;

  }

  try {

    const response = await fetch('https://healthcare-machine-aix.xoosh280.workers.dev/api/equipment', {

      method: 'POST',

      headers: { 'Content-Type': 'application/json' },

      body: JSON.stringify({

        hospital,

        department,

        name: device.name,

        category: device.category || device.id,

        serial_number: asset,

        status

      })

    });

    const result = await response.json();

    if (!response.ok || !result.ok) {

      throw new Error(result.error || 'Could not save equipment');

    }

    const rows = get('hm_inventory');

    rows.unshift({

      id: Date.now(),

      hospital,

      department,

      device: deviceId,

      asset,

      status,

      cloudId: result.id

    });

    put('hm_inventory', rows);

    e.target.reset();

    renderInventory();

await loadMaintenanceEquipment();

await loadCloudRecords();

alert('Equipment saved successfully to Cloudflare D1!');

    

    

  } catch (error) {

    alert('Equipment was not saved to Cloudflare: ' + error.message);

  }

});
let cloudInventory = [];

async function renderInventory() {

  const box = $('inventoryList');

  box.innerHTML = '<p class="muted">Loading equipment from Cloudflare...</p>';

  try {

    const response = await fetch('https://healthcare-machine-aix.xoosh280.workers.dev/api/equipment');

    const result = await response.json();

    if (!response.ok || !result.ok) {

      throw new Error('Could not load equipment');

    }

    cloudInventory = result.data || [];

    if (!cloudInventory.length) {

      box.innerHTML = `<p class="muted">${t('noInventory')}</p>`;

      return;

    }

    box.innerHTML = cloudInventory.map(row => `

      <div class="record-item">

        <strong>${esc(row.name)} — ${esc(row.status || 'Unknown')}</strong>

        <small>

          ${esc(row.department || '')}

          • Asset ID: ${esc(row.serial_number || 'Not provided')}

        </small>

      </div>

    `).join('');

  } catch (error) {

    box.innerHTML =

      '<p class="muted">Could not load equipment from Cloudflare. Please refresh.</p>';

  }

}

$('logForm').addEventListener('submit', async e => {

  e.preventDefault();

  const equipmentId = Number($('logDevice').value);

  

  const facility = $('logFacility').value.trim();

  const observation = $('logObservation').value.trim();

  if (!equipmentId || !observation) {

    alert('Please select registered equipment and enter an observation.');

    return;

  }

  try {

   const response = await fetch('https://healthcare-machine-aix.xoosh280.workers.dev/api/maintenance', {

      method: 'POST',

      headers: { 'Content-Type': 'application/json' },

      body: JSON.stringify({

        equipment_id: equipmentId,

        description: observation,

        facility: facility,

        maintenance_type: 'Routine check',

        maintenance_date: new Date().toISOString().slice(0, 10)

      })

    });

    const result = await response.json();

    if (!response.ok || !result.ok) {

      throw new Error(result.error || 'Could not save maintenance record');

    }

    const rows = get('hm_logs');

    rows.unshift({

      id: Date.now(),

      device: equipmentId,

      facility,

      observation,

      date: new Date().toLocaleString()

    });

    put('hm_logs', rows);

    e.target.reset();

    renderLogs();

    await loadCloudRecords();

    alert('Maintenance record saved to Cloudflare D1!');
} catch (error) {

    alert('Maintenance record was not saved: ' + error.message);

  }

});

// SAVE REPAIR HISTORY TO CLOUDFLARE D1
  


$('repairForm').addEventListener('submit', async e => {

  e.preventDefault();

  const equipmentId = Number($('repairDevice').value);

  const problem = $('repairProblem').value.trim();

  const actionTaken = $('repairAction').value.trim();

  const repairDate = $('repairDate').value;

  const technician = $('repairTechnician').value.trim();

  const status = $('repairStatus').value;

  if (!equipmentId || !problem) {

    alert('Please select registered equipment and describe the problem.');

    return;

  }

  try {

  const response = await fetch('https://healthcare-machine-aix.xoosh280.workers.dev/api/repair-history', {

      method: 'POST',

      headers: { 'Content-Type': 'application/json' },

      body: JSON.stringify({

        equipment_id: equipmentId,

        problem,

        action_taken: actionTaken,

        repair_date: repairDate,

        technician,

        status

      })

    });

    const result = await response.json();

    if (!response.ok || !result.ok) {

      throw new Error(result.error || 'Could not save repair record');

    }

    e.target.reset();

    await loadCloudRecords();

    alert('Repair history saved successfully to Cloudflare D1!');

  } catch (error) {

    alert('Repair record was not saved: ' + error.message);

  }

});

// Synchronize registered equipment with calibration form

const repairEquipmentSelect = $('repairDevice');

const calibrationEquipmentSelect = $('calibrationDevice');

function syncCalibrationEquipment() {

  if (!repairEquipmentSelect || !calibrationEquipmentSelect) return;

  calibrationEquipmentSelect.innerHTML = repairEquipmentSelect.innerHTML;

}

syncCalibrationEquipment();

if (repairEquipmentSelect) {

  new MutationObserver(syncCalibrationEquipment).observe(

    repairEquipmentSelect,

    { childList: true, subtree: true }

  );

}

// Save calibration record to Cloudflare D1

$('calibrationForm').addEventListener('submit', async e => {

  e.preventDefault();

  const equipmentId = Number($('calibrationDevice').value);

  const calibrationDate = $('calibrationDate').value;

  const nextDueDate = $('nextDueDate').value;

  const resultText = $('calibrationResult').value.trim();

  const technician = $('calibrationTechnician').value.trim();

  if (!equipmentId || !calibrationDate || !resultText) {

    alert('Please select equipment, calibration date and result.');

    return;

  }

  try {

    const response = await fetch(

      'https://healthcare-machine-aix.xoosh280.workers.dev/api/calibration',

      {

        method: 'POST',

        headers: { 'Content-Type': 'application/json' },

        body: JSON.stringify({

          equipment_id: equipmentId,

          calibration_date: calibrationDate,

          next_due_date: nextDueDate,

          result: resultText,

          technician

        })

      }

    );

    const result = await response.json();

    if (!response.ok || !result.ok) {

      throw new Error(result.error || 'Could not save calibration record');

    }

    e.target.reset();

    await loadCloudRecords();

    alert('Calibration record saved successfully to Cloudflare D1!');

  } catch (error) {

    alert('Calibration record was not saved: ' + error.message);

  }

});

async function renderLogs() {

  const box = $('logList');

  box.innerHTML = '<p class="muted">Loading maintenance records...</p>';

  try {

    
const response = await fetch(

  'https://healthcare-machine-aix.xoosh280.workers.dev/api/maintenance'

);
      

   

    const result = await response.json();

    if (!response.ok || !result.ok) {

      throw new Error(result.error || 'Could not load maintenance records');

    }

    const rows = result.data || [];
    box.innerHTML = rows.length

      ? rows.map(r => `

          <div class="record-item">

            <strong>${esc(r.equipment_name || 'Registered equipment')}</strong>

            <small>${esc(r.maintenance_date || '')} • ${esc(r.facility || '')}</small>

            <p>${esc(r.description || '')}</p>

          </div>

        `).join('')

      : `<p class="muted">${t('noRecords')}</p>`;
    

      

            

           

            

                    

        

                
        

        
       

  

  } catch (error) {

    console.error('Maintenance records loading error:', error);

    box.innerHTML =

      '<p class="muted">Could not load maintenance records.</p>';

  }

}


            

      



 

  
   

    

     

    

   

   

     

        

         

          

      

      

     

 

    
$('exportInventory').addEventListener('click', async () => {

  try {

    const response = await fetch('https://healthcare-machine-aix.xoosh280.workers.dev/api/equipment');

    const result = await response.json();

    if (!response.ok || !result.ok) {

      throw new Error(result.error || 'Could not load equipment');

    }

    const rows = result.data || [];

    const data = [

      ['Hospital ID', 'Department', 'Equipment', 'Asset ID', 'Status'],

      ...rows.map(r => [

        r.hospital_id,

        r.department,

        r.name,

        r.serial_number,

        r.status

      ])

    ];

    downloadCsv(data, 'healthcare-equipment-inventory.csv');

  } catch (error) {

    alert('Could not export equipment: ' + error.message);

  }

});
fillSelects();renderEquipment();renderInventory();renderLogs();
// CLOUDFLARE D1 DATABASE CONNECTION

// LOAD EQUIPMENT INTO MAINTENANCE FORM

async function loadMaintenanceEquipment() {

  const select = $('logDevice');

  select.innerHTML =

    '<option value="">Loading registered equipment...</option>';

  try {

    const response = await fetch('https://healthcare-machine-aix.xoosh280.workers.dev/api/equipment');

    const result = await response.json();

    if (!response.ok || !result.ok) {

      throw new Error('Could not load equipment');

    }

    const rows = result.data || [];

    select.innerHTML =

      '<option value="">Select registered equipment</option>' +

      rows.map(row =>

        `<option value="${Number(row.id)}">${esc(row.name)} — ${esc(row.serial_number || 'No asset ID')}</option>`

      ).join('');

  } catch (error) {

    select.innerHTML =

      '<option value="">Could not load equipment</option>';

  }

}

// LOAD CLOUD DATABASE RECORDS

async function loadCloudRecords() {

 const API = 'https://healthcare-machine-aix.xoosh280.workers.dev';

const endpoints = [

  {url: API + '/api/hospitals', id:'cloudHospitals'},

  {url: API + '/api/equipment', id:'cloudEquipment'},

  {url: API + '/api/maintenance', id:'cloudMaintenance'},

  {url: API + '/api/calibration', id:'cloudCalibration'},

  {url: API + '/api/repair-history', id:'cloudRepairs'}

];

    

 

    

  

  const status = $('cloudStatus');

  status.textContent = 'Connecting to Cloudflare database...';

  let successful = 0;

  await Promise.all(endpoints.map(async endpoint => {

    const box = $(endpoint.id);

    box.textContent = 'Loading records...';

    try {

      const response = await fetch(endpoint.url);

      const result = await response.json();

      if (!response.ok || !result.ok) {

        throw new Error(result.error || 'Request failed');

      }

      const rows = result.data || [];

      if (!rows.length) {

        box.innerHTML =

          '<p class="muted">No records available.</p>';

      } else {

        box.innerHTML = rows.map(row => `

          <div class="cloud-record">

            ${Object.entries(row).map(([key, value]) => `

              <small>${esc(key.replace(/_/g,' '))}</small>

              <strong>${esc(value)}</strong>

            `).join('')}

          </div>

        `).join('');

      }

      successful++;

    } catch (error) {

      box.innerHTML =

        '<p class="muted">Unable to load records. Please try again.</p>';

    }

  }));

  status.textContent =

    successful === 5

      ? 'Connected successfully — all five database sections loaded.'

      : successful + ' of 5 database sections loaded. Check the connection and refresh.';

}

// LOAD REGISTERED EQUIPMENT INTO REPAIR FORM

async function loadRepairEquipment() {

  const select = $('repairDevice');

  select.innerHTML =

    '<option value="">Loading registered equipment...</option>';

  try {

    const response = await fetch('https://healthcare-machine-aix.xoosh280.workers.dev/api/equipment');

    const result = await response.json();

    if (!response.ok || !result.ok) {

      throw new Error('Could not load equipment');

    }

    const rows = result.data || [];

    select.innerHTML =

      '<option value="">Select registered equipment</option>' +

      rows.map(row =>

        `<option value="${Number(row.id)}">${esc(row.name)} — ${esc(row.serial_number || 'No asset ID')}</option>`

      ).join('');

  } catch (error) {

    select.innerHTML =

      '<option value="">Could not load equipment</option>';

  }

}

// REFRESH DATABASE DASHBOARD

$('refreshCloud').addEventListener('click', loadCloudRecords);

// START DATABASE FUNCTIONS

loadCloudRecords();

loadMaintenanceEquipment();

loadRepairEquipment();
