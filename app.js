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
