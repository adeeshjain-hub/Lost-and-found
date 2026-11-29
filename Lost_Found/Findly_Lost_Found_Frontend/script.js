const STORAGE_ITEMS = "findly_items_v1";
const STORAGE_CLAIMS = "findly_claims_v1";
const STORAGE_THEME = "findly_theme_v1";

const demoItems = [
  {id:"demo-1",type:"lost",itemName:"Wireless headphones",category:"Electronics",color:"Black",description:"Black over-ear headphones with a small silver mark on the left side.",location:"Central Library, 2nd floor",userName:"Aarav",email:"aarav@example.com",date:"2026-11-27"},
  {id:"demo-2",type:"found",itemName:"Blue water bottle",category:"Accessories",color:"Blue",description:"Reusable blue bottle found near the main entrance.",location:"Main college entrance",userName:"Meera",email:"meera@example.com",date:"2026-11-26"},
  {id:"demo-3",type:"lost",itemName:"Student ID card",category:"Documents",color:"White",description:"Student ID card in a transparent holder. Name details can be verified privately.",location:"Cafeteria",userName:"Rohan",email:"rohan@example.com",date:"2026-11-25"},
  {id:"demo-4",type:"found",itemName:"Key ring",category:"Keys",color:"Silver",description:"A small key ring with two keys and a blue tag.",location:"Parking area",userName:"Sana",email:"sana@example.com",date:"2026-11-24"},
  {id:"demo-5",type:"lost",itemName:"Grey backpack",category:"Bags",color:"Grey",description:"Grey backpack with a laptop sleeve and a small red keychain.",location:"Computer lab",userName:"Kabir",email:"kabir@example.com",date:"2026-11-23"},
  {id:"demo-6",type:"found",itemName:"Wrist watch",category:"Accessories",color:"Brown",description:"Brown strap wrist watch found on a classroom desk.",location:"Block B, Room 204",userName:"Isha",email:"isha@example.com",date:"2026-11-22"}
];
const icons = {Electronics:"⌁",Accessories:"✧",Documents:"▤",Clothing:"◇",Keys:"⚿",Bags:"▱",Other:"✦"};
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
let items = load(STORAGE_ITEMS, demoItems);
let claims = load(STORAGE_CLAIMS, []);
let toastTimer;

function load(key, fallback){try{const v=localStorage.getItem(key);return v?JSON.parse(v):fallback}catch{return fallback}}
function save(){localStorage.setItem(STORAGE_ITEMS,JSON.stringify(items));localStorage.setItem(STORAGE_CLAIMS,JSON.stringify(claims))}
function escapeHTML(value=""){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function localDate(){const now=new Date();now.setMinutes(now.getMinutes()-now.getTimezoneOffset());return now.toISOString().slice(0,10)}
function prettyDate(date){return new Date(date+"T00:00:00").toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"})}
function showToast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2800)}
function setTheme(theme){document.documentElement.dataset.theme=theme;$("#themeSelect").value=theme;localStorage.setItem(STORAGE_THEME,theme)}
function navigate(page){$$(".page").forEach(p=>p.classList.toggle("active",p.id===`page-${page}`));$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("#pageCrumb").textContent=({dashboard:"Overview",browse:"Browse items",report:"Report an item",claims:"My claims"})[page];$("#sidebar").classList.remove("open");if(page==="browse")renderBrowse();if(page==="claims")renderClaims();window.scrollTo({top:0,behavior:"smooth"})}
function itemCard(item,index){const tone=(index%5),icon=icons[item.category]||icons.Other;return `<article class="item-card"><div class="item-visual tone-${tone}"><span class="item-type ${item.type}">${item.type==="lost"?"LOST ITEM":"FOUND ITEM"}</span><span class="item-emoji">${icon}</span></div><div class="item-body"><div class="item-title-row"><h3>${escapeHTML(item.itemName)}</h3><span class="item-category">${escapeHTML(item.category)}</span></div><p class="item-description">${escapeHTML(item.description)}</p><div class="item-meta"><span>⌖</span>${escapeHTML(item.location)}</div><div class="item-footer"><span class="item-date">${prettyDate(item.date)}</span>${item.type==="found"?`<button class="small-action" data-claim="${escapeHTML(item.id)}">This is mine</button>`:`<span class="item-date">Reported by ${escapeHTML(item.userName)}</span>`}</div></div></article>`}
function renderRecent(){const latest=[...items].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,3);$("#recentGrid").innerHTML=latest.map(itemCard).join("");if(!latest.length)$("#recentGrid").innerHTML='<div class="empty-state">No items have been reported yet.</div>'}
function renderStats(){$("#statTotal").textContent=items.length;$("#statLost").textContent=items.filter(x=>x.type==="lost").length;$("#statFound").textContent=items.filter(x=>x.type==="found").length;$("#statClaims").textContent=claims.filter(x=>x.status==="Pending").length;$("#itemCount").textContent=items.length}
function renderBrowse(){const q=$("#searchInput").value.trim().toLowerCase(),type=$("#typeFilter").value,cat=$("#categoryFilter").value;const filtered=items.filter(x=>(type==="all"||x.type===type)&&(cat==="all"||x.category===cat)&&[x.itemName,x.description,x.color,x.category,x.location].join(" ").toLowerCase().includes(q)).sort((a,b)=>b.date.localeCompare(a.date));$("#browseGrid").innerHTML=filtered.map(itemCard).join("");$("#resultsCount").textContent=`${filtered.length} ${filtered.length===1?"item":"items"}`;$("#emptyBrowse").classList.toggle("hidden",filtered.length!==0);$("#browseGrid").classList.toggle("hidden",filtered.length===0)}
function renderClaims(){if(!claims.length){$("#claimsList").innerHTML='<div class="empty-claims"><span>◇</span><h3>No claims yet</h3><p>When you request an item, your claim will appear here.</p><button class="outline-button" data-go="browse">Browse found items →</button></div>';return}$("#claimsList").innerHTML=claims.map(c=>`<div class="claim-row"><div><strong>${escapeHTML(c.itemName)}</strong><small>Submitted ${prettyDate(c.date)} · ${escapeHTML(c.claimant)}</small></div><span class="status-pill pending">● ${escapeHTML(c.status)}</span></div>`).join("")}
function openClaim(id){const item=items.find(x=>x.id===id);if(!item)return;$("#claimForm").elements.itemId.value=id;$("#claimItemName").textContent=`You're requesting to claim “${item.itemName}”. Share details only the rightful owner would know.`;$("#claimModal").classList.remove("hidden")}
function closeClaim(){$("#claimModal").classList.add("hidden")}
function setReportType(type){$(`input[name="type"][value="${type}"]`).checked=true;$("#lostChoice").classList.toggle("selected",type==="lost");$("#foundChoice").classList.toggle("selected",type==="found")}
function refresh(){renderStats();renderRecent();renderBrowse();renderClaims()}

$("#themeSelect").addEventListener("change",e=>setTheme(e.target.value));
$$(".nav-link").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
document.addEventListener("click",e=>{const go=e.target.closest("[data-go]");if(go){navigate(go.dataset.go);if(go.dataset.type)setReportType(go.dataset.type)}const claim=e.target.closest("[data-claim]");if(claim)openClaim(claim.dataset.claim)});
$("#quickReport").addEventListener("click",()=>navigate("report"));
$("#menuToggle").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#searchInput").addEventListener("input",renderBrowse);$("#typeFilter").addEventListener("change",renderBrowse);$("#categoryFilter").addEventListener("change",renderBrowse);
$("#clearFilters").addEventListener("click",()=>{$("#searchInput").value="";$("#typeFilter").value="all";$("#categoryFilter").value="all";renderBrowse()});
$("#lostChoice").addEventListener("click",()=>setReportType("lost"));$("#foundChoice").addEventListener("click",()=>setReportType("found"));
$("#reportForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget);const item={id:"item-"+Date.now(),type:f.get("type"),itemName:f.get("itemName").trim(),category:f.get("category"),color:f.get("color").trim(),description:f.get("description").trim(),location:f.get("location").trim(),userName:f.get("userName").trim(),email:f.get("email").trim(),phone:f.get("phone").trim(),date:localDate()};items.unshift(item);save();e.currentTarget.reset();setReportType("lost");refresh();navigate("browse");showToast("Your item report was added successfully.")});
$("#closeModal").addEventListener("click",closeClaim);$("#claimModal").addEventListener("click",e=>{if(e.target===$("#claimModal"))closeClaim()});
$("#claimForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.currentTarget),item=items.find(x=>x.id===f.get("itemId"));if(!item)return;claims.unshift({id:"claim-"+Date.now(),itemName:item.itemName,claimant:f.get("claimant").trim(),email:f.get("claimEmail").trim(),proof:f.get("proof").trim(),date:localDate(),status:"Pending"});save();e.currentTarget.reset();closeClaim();refresh();navigate("claims");showToast("Claim request submitted. Keep an eye on your claims.")});
const savedTheme=localStorage.getItem(STORAGE_THEME)||"system";setTheme(savedTheme);refresh();

// BACKEND INTEGRATION NOTE:
// This starter currently stores demo reports and claims in this browser's localStorage.
// Connect these functions to your Java REST API (fetch calls) when your backend is ready.
