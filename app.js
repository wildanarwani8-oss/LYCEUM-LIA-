/* CP-LIA-16 — responsive campus framing: central arrival axis on Android, full campus on larger screens */
const campusMap = document.querySelector(".campus-map");
const mobileMapFrame = window.matchMedia?.("(max-width: 760px)");
function applyCampusMapFrame() {
  if (!campusMap) return;
  campusMap.setAttribute("preserveAspectRatio", mobileMapFrame?.matches ? "xMidYMid slice" : "xMidYMid meet");
}
applyCampusMapFrame();
if (mobileMapFrame?.addEventListener) {
  mobileMapFrame.addEventListener("change", applyCampusMapFrame);
} else if (mobileMapFrame?.addListener) {
  mobileMapFrame.addListener(applyCampusMapFrame);
}

const zones = [
  {id:"gerbang",name:"Gerbang Lebak Cawene",short:"Gerbang Utama",subtitle:"Pintu masuk utama · Selatan",description:"Landmark utama dan pintu orientasi menuju kawasan akademi. Dari sini Founder dapat menjelajahi seluruh zona Lebak Cawene World.",symbol:"⌂",status:"Pratinjau visual",note:"Dashboard dan route workspace belum tersambung."},
  {id:"bale",name:"Bale Pangawasa",short:"Bale Pangawasa",subtitle:"Pusat kewenangan · Poros utama",description:"Pusat kendali institusional untuk keputusan, arahan Founder, dan tata kelola ekosistem. Data kewenangan dan persetujuan belum tersedia di antarmuka ini.",symbol:"◇",status:"Belum terhubung",note:"API Founder dan approval belum tersedia."},
  {id:"pawiyatan",name:"Pawiyatan Akademi",short:"Pawiyatan Akademi",subtitle:"Ruang pembelajaran · Barat laut",description:"Kawasan pembelajaran dan pengembangan akademik. Bangunan ini menjadi pintu menuju workspace Pawiyatan setelah route dan sumber datanya diintegrasikan.",symbol:"⌑",status:"Route belum diverifikasi",note:"Tidak ada workspace yang dibuka dari pratinjau ini."},
  {id:"perpustakaan",name:"Perpustakaan",short:"Perpustakaan",subtitle:"Arsip dan pengetahuan · Timur laut",description:"Rumah pengetahuan, referensi, dan arsip LYCEUM. Katalog dan layanan pencarian belum tersambung ke LIA.",symbol:"▤",status:"Belum terhubung",note:"Belum ada API perpustakaan yang terverifikasi."},
  {id:"kebon",name:"Kebon Pangaweruh",short:"Kebon Pangaweruh",subtitle:"Taman riset · Barat",description:"Lingkungan eksplorasi, eksperimen, dan pengembangan gagasan. Status proyek riset akan ditampilkan setelah sumber kerja resmi terhubung.",symbol:"❋",status:"Belum terhubung",note:"Belum ada data proyek riset yang terhubung."},
  {id:"faber",name:"Faber Studio",short:"Faber Studio",subtitle:"Atelier kreasi · Timur",description:"Ruang produksi dan kreasi untuk proyek LYCEUM. LIA akan mengarahkan ke workspace yang benar setelah integrasi route dikonfirmasi.",symbol:"✳",status:"Route belum diverifikasi",note:"Belum ada koneksi workspace dari pratinjau ini."},
  {id:"paseban",name:"Paseban",short:"Paseban",subtitle:"Ruang pertemuan · Barat daya",description:"Paviliun terbuka untuk kolaborasi, musyawarah, dan pertemuan. Kalender serta catatan pertemuan belum dihubungkan.",symbol:"⌘",status:"Belum terhubung",note:"Belum ada sumber agenda atau meeting yang tersambung."}
];
const nav = document.querySelector("#zone-nav");
const mobileList = document.querySelector("#mobile-zone-list");
const panel = document.querySelector("#detail-panel");
const emptyPanel = document.querySelector("#panel-empty");
const contentPanel = document.querySelector("#panel-content");
const toast = document.querySelector("#toast");
let selected = null;
let toastTimer;
const iconFor = id => zones.find(z=>z.id===id)?.symbol || "•";
function buildNavigation(){
  zones.forEach((zone,index)=>{
    const desktop = document.createElement("button");
    desktop.type="button"; desktop.className="nav-link"; desktop.dataset.select=zone.id;
    desktop.innerHTML=`<span class="nav-glyph" aria-hidden="true">${zone.symbol}</span><span>${zone.short}</span><span class="nav-dot"></span>`;
    nav.append(desktop);
    const mobile = document.createElement("button");
    mobile.type="button"; mobile.dataset.select=zone.id;
    mobile.innerHTML=`<span class="list-index">0${index+1}</span><span>${zone.short}</span>`;
    mobileList.append(mobile);
  });
}
function selectZone(id){
  const zone=zones.find(item=>item.id===id); if(!zone)return;
  selected=id;
  document.querySelectorAll("[data-select]").forEach(el=>el.classList.toggle("active",el.dataset.select===id));
  document.querySelectorAll(".zone-building").forEach(el=>el.classList.toggle("is-selected",el.dataset.zone===id));
  document.querySelector("#zone-index").textContent=`ZONE 0${zones.findIndex(item=>item.id===id)+1}`;
  document.querySelector("#zone-title").textContent=zone.name;
  document.querySelector("#zone-subtitle").textContent=zone.subtitle;
  document.querySelector("#zone-description").textContent=zone.description;
  document.querySelector("#zone-status").textContent=zone.status;
  document.querySelector("#zone-status-note").textContent=zone.note;
  emptyPanel.hidden=true; contentPanel.hidden=false;
  panel.classList.add("open");
  if(window.matchMedia("(min-width: 1251px)").matches) panel.classList.remove("open");
}
function closePanel(){panel.classList.remove("open")}
function showToast(message){
  toast.textContent=message; toast.classList.add("show"); clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>toast.classList.remove("show"),2600);
}
buildNavigation();
document.addEventListener("click",event=>{
  const select=event.target.closest("[data-select]");
  if(select){selectZone(select.dataset.select);return}
  const building=event.target.closest(".zone-building");
  if(building){selectZone(building.dataset.zone);return}
  if(event.target.closest("[data-close]")){closePanel();return}
  if(event.target.closest("[data-home]")){selected=null;document.querySelectorAll(".zone-building").forEach(el=>el.classList.remove("is-selected"));document.querySelectorAll("[data-select]").forEach(el=>el.classList.remove("active"));emptyPanel.hidden=false;contentPanel.hidden=true;closePanel();return}
  if(event.target.closest("[data-about]"))showToast("LIA adalah command center visual Founder, bukan game. Status operasional menunggu integrasi sumber data.");
});
document.querySelectorAll(".zone-building").forEach(building=>{
  building.addEventListener("keydown",event=>{
    if(event.key==="Enter"||event.key===" "){event.preventDefault();selectZone(building.dataset.zone)}
  });
});
function updateClock(){
  const now=new Date();
  document.querySelector("#local-time").textContent=new Intl.DateTimeFormat("id-ID",{hour:"2-digit",minute:"2-digit",hour12:false,timeZone:"Asia/Jakarta"}).format(now);
}
updateClock();setInterval(updateClock,30000);
document.querySelector("#workspace-action").addEventListener("click",()=>showToast("Workspace belum tersedia — menunggu integrasi route resmi."));


/* CP-LIA-04 — identity asset fallback and truthful availability */
const identityImages = [...document.querySelectorAll(".identity-art img")];
let identityAssetsLoaded = 0;
let identityAssetsFailed = 0;
const identityStatus = document.querySelector("#identity-asset-status");
function updateIdentityAssetStatus() {
  if (!identityStatus) return;
  const total = identityImages.length;
  if (identityAssetsLoaded === total) {
    identityStatus.textContent = "Seluruh referensi visual CP-LIA-04 berhasil dimuat.";
  } else if (identityAssetsFailed === total) {
    identityStatus.textContent = "File referensi visual belum tersedia di repository. Slot identitas tetap ditampilkan tanpa gambar pengganti.";
  } else if (identityAssetsLoaded + identityAssetsFailed === total) {
    identityStatus.textContent = `${identityAssetsLoaded} dari ${total} referensi visual berhasil dimuat; ${identityAssetsFailed} belum tersedia.`;
  }
}
identityImages.forEach(image => {
  const frame = image.closest("[data-asset-frame]");
  const fallback = frame?.querySelector(".asset-fallback");
  const markLoaded = () => {
    if (image.dataset.assetState) return;
    image.dataset.assetState = "loaded";
    identityAssetsLoaded += 1;
    if (fallback) fallback.hidden = true;
    updateIdentityAssetStatus();
  };
  const markFailed = () => {
    if (image.dataset.assetState) return;
    image.dataset.assetState = "failed";
    identityAssetsFailed += 1;
    image.hidden = true;
    if (fallback) fallback.hidden = false;
    updateIdentityAssetStatus();
  };
  image.addEventListener("load", markLoaded, { once: true });
  image.addEventListener("error", markFailed, { once: true });
  if (image.complete) {
    if (image.naturalWidth > 0) markLoaded();
    else markFailed();
  }
});

/* CP-LIA-05B — canonical 21-identity directory; no fabricated presence or portraits */
const rosterGroups = {
 founder:[{name:"Founder",role:"Otoritas tertinggi · keputusan dan persetujuan final",kind:"FOUNDER",mark:"F",portrait:"00-FOUNDER/dr-anak-kiri-demograzy.jpg"}],
 agents:[
  {name:"AINUN CORE",role:"Orkestrasi pusat · CEO dan koordinasi agen",kind:"LIVING AGENT · CEO",mark:"AC",emblem:"assets/official-masters/file_000000006dec82078f4f2997912ab875.webp"},
  {name:"ANGEL",role:"Strategy & Social Media · pemimpin divisi",kind:"LIVING AGENT · STRATEGY",mark:"AN"},
  {name:"ODYSSEUS",role:"Strategic scenario analysis · partner",kind:"LIVING AGENT · STRATEGY",mark:"OD"},
  {name:"ROBERT",role:"Technology, Website & Apps · pemimpin divisi",kind:"LIVING AGENT · TECHNOLOGY",mark:"RO"},
  {name:"ACHILLES",role:"Technical resilience, testing & risk review · partner",kind:"LIVING AGENT · TECHNOLOGY",mark:"AC"},
  {name:"PLATO",role:"Research & Innovation · pemimpin divisi",kind:"LIVING AGENT · RESEARCH",mark:"PL"},
  {name:"IBN SINA",role:"Kajian sejarah filsafat, sains, dan kedokteran · partner",kind:"LIVING AGENT · RESEARCH",mark:"IS"},
  {name:"IBN RUSHD",role:"Logika, argumentasi, dan filsafat · spesialis di bawah PLATO",kind:"LIVING AGENT · SPECIALIST",mark:"IR"},
  {name:"LUBNA OF CORDOBA",role:"Perpustakaan, manuskrip, bahasa, dan kurasi · spesialis di bawah PLATO",kind:"LIVING AGENT · SPECIALIST",mark:"LC"},
  {name:"ANTONIO CASSANO",role:"Creative Production · pemimpin divisi",kind:"LIVING AGENT · CREATIVE",mark:"AC"},
  {name:"SENECA",role:"Narrative & ethics review · partner",kind:"LIVING AGENT · CREATIVE",mark:"SE"},
  {name:"SOCRATES",role:"Education · pemimpin divisi",kind:"LIVING AGENT · EDUCATION",mark:"SO"},
  {name:"AL-FARABI",role:"Klasifikasi pengetahuan dan dukungan kerangka kurikulum · partner",kind:"LIVING AGENT · EDUCATION",mark:"AF"},
  {name:"FATIMAH AL-FIHRI",role:"Pengembangan institusi pendidikan · spesialis di bawah SOCRATES",kind:"LIVING AGENT · SPECIALIST",mark:"FF"},
  {name:"ROCKY GERUNG",role:"Legal & Compliance · pemimpin divisi",kind:"LIVING AGENT · LEGAL & SOCIAL",mark:"RG"},
  {name:"IBN KHALDUN",role:"Dinamika sosial, institusi, dan konteks peradaban · partner",kind:"LIVING AGENT · LEGAL & SOCIAL",mark:"IK"},
  {name:"NAGITA",role:"Finance & Commercial Revenue · pemimpin divisi",kind:"LIVING AGENT · FINANCE",mark:"NA"}
 ],
 hosts:[
  {name:"Pak Guru Aidan",role:"Host Kelas Santai · pengajar dan pembawa kelas",kind:"HOST KELAS SANTAI",mark:"PA"},
  {name:"Kristoper Asnawi",role:"Host Kelas Santai · maskot harimau",kind:"HOST KELAS SANTAI",mark:"KA"},
  {name:"Asep Sekelekton",role:"Host Kelas Santai · maskot skeleton hidup",kind:"HOST KELAS SANTAI",mark:"AS"}
 ]
};
/* CP-LIA-07 — canonical character portraits from IC-V2 FINAL_MASTER_LOCKED library */
const portraitRoot = "https://raw.githubusercontent.com/wildanarwani8-oss/LYCEUM-IC-V2/feature/lyceum-character-library-consolidation/public/assets/lyceum-character-library/";
const agentPortraits = {
 "AINUN CORE": "01-AINUN-CORE/ainun-core.jpg",
 "ANGEL": "02-LIVING-AGENTS/angel.jpg",
 "ODYSSEUS": "02-LIVING-AGENTS/odysseus.jpg",
 "ROBERT": "02-LIVING-AGENTS/robert.jpg",
 "ACHILLES": "02-LIVING-AGENTS/achilles.jpg",
 "PLATO": "02-LIVING-AGENTS/plato.jpg",
 "IBN SINA": "02-LIVING-AGENTS/ibn-sina.jpg",
 "IBN RUSHD": "02-LIVING-AGENTS/ibn-rushd.jpg",
 "LUBNA OF CORDOBA": "02-LIVING-AGENTS/lubna-of-cordoba.jpg",
 "ANTONIO CASSANO": "02-LIVING-AGENTS/antonio-cassano.jpg",
 "SENECA": "02-LIVING-AGENTS/seneca.jpg",
 "SOCRATES": "02-LIVING-AGENTS/socrates.jpg",
 "AL-FARABI": "02-LIVING-AGENTS/al-farabi.jpg",
 "FATIMAH AL-FIHRI": "02-LIVING-AGENTS/fatimah-al-fihri.jpg",
 "ROCKY GERUNG": "02-LIVING-AGENTS/rocky-gerung.jpg",
 "IBN KHALDUN": "02-LIVING-AGENTS/ibn-khaldun.jpg",
 "NAGITA": "02-LIVING-AGENTS/nagita.jpg"
};
rosterGroups.founder.forEach(item => { item.portrait = portraitRoot + item.portrait; });
rosterGroups.agents.forEach(item => { item.portrait = agentPortraits[item.name] ? portraitRoot + agentPortraits[item.name] : null; });
function renderRosterGroup(targetId,items){
 const target=document.getElementById(targetId); if(!target)return;
 items.forEach(item=>{
  const card=document.createElement("article"); card.className="roster-card";
  const art=document.createElement("div"); art.className="roster-art";
  const mark=document.createElement("span");mark.className="roster-mark";mark.textContent=item.mark;mark.setAttribute("aria-hidden","true");
  const copy=document.createElement("div"); copy.className="roster-copy";
  const kind=document.createElement("span"); kind.className="roster-kind"; kind.textContent=item.kind;
  const name=document.createElement("h4"); name.textContent=item.name;
  const role=document.createElement("p"); role.textContent=item.role;
  const asset=document.createElement("span"); asset.className="roster-asset-state";
  if(item.portrait){
   asset.textContent="Memuat potret master…";
   const img=document.createElement("img");img.className="roster-portrait";img.src=item.portrait;img.alt="Potret master "+item.name;img.loading="lazy";
   img.addEventListener("load",()=>{asset.textContent="Potret master · FINAL_MASTER_LOCKED";},{once:true});
   img.addEventListener("error",()=>{asset.textContent="Potret master gagal dimuat";art.replaceChildren(mark);},{once:true});
   art.append(img);
  }else if(item.emblem){
   asset.textContent="Emblem resmi";
   const img=document.createElement("img");img.className="roster-emblem";img.src=item.emblem;img.alt="Emblem resmi AINUN CORE INSIDE";art.append(img);
  }else{
   asset.textContent="Potret belum tersedia di master library";
   art.append(mark);
  }
  copy.append(kind,name,role,asset); card.append(art,copy); target.append(card);
 });
}
renderRosterGroup("roster-founder",rosterGroups.founder);
renderRosterGroup("roster-agents",rosterGroups.agents);
renderRosterGroup("roster-hosts",rosterGroups.hosts);
const rosterCount=rosterGroups.founder.length+rosterGroups.agents.length+rosterGroups.hosts.length;
const rosterStatus=document.getElementById("roster-asset-status");
if(rosterStatus)rosterStatus.textContent=rosterCount+" identitas terdaftar: 1 Founder, 17 Living Agents (AINUN CORE + 16 spesialis), dan 3 Host Kelas Santai. Potret Living Agents dimuat dari master FINAL_MASTER_LOCKED IC-V2; salinan AINUN CORE di folder intake tidak dihitung sebagai spesialis tambahan.";
