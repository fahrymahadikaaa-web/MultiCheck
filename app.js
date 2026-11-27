
const DB={tasks:'dokuTasksV2',records:'dokuAttendanceV2',legacyTask:'jadwalDoku',legacyRecords:'absensiDoku'};
const ADMIN_USER='admin', ADMIN_PASS='multimediaadmin112344'; // Ganti sebelum digunakan.
function read(key,fallback){try{return JSON.parse(localStorage.getItem(key)??JSON.stringify(fallback))}catch{return fallback}}
function tasks(){return read(DB.tasks,[])}
function records(){return read(DB.records,[])}
function saveTasks(v){localStorage.setItem(DB.tasks,JSON.stringify(v))}
function saveRecords(v){localStorage.setItem(DB.records,JSON.stringify(v))}
function esc(v){return String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function isAdmin(){return sessionStorage.getItem('dokuAdmin')==='true'}
function requireAdmin(){if(!isAdmin()){location.href='dashboard.html';return false}return true}
function logout(){sessionStorage.removeItem('dokuAdmin');location.href='index.html'}
function dateLabel(iso){if(!iso)return '-';return new Date(iso+'T00:00:00').toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}
function compressImage(file,max=1100,quality=.72){return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>{const scale=Math.min(1,max/Math.max(im.width,im.height));const c=document.createElement('canvas');c.width=Math.round(im.width*scale);c.height=Math.round(im.height*scale);c.getContext('2d').drawImage(im,0,0,c.width,c.height);resolve(c.toDataURL('image/jpeg',quality))};im.onerror=reject;im.src=r.result};r.onerror=reject;r.readAsDataURL(file)})}
