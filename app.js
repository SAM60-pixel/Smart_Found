const STORAGE_KEY = "beyondLostListings_v1";
const CLAIM_KEY = "beyondLostClaims_v1";
const sampleListings = [
 {id:"demo1",type:"Lost",name:"Blue insulated bottle",category:"Water bottles",place:"School library",date:dateOffset(-1),description:"A navy-blue bottle with a silver cap. Has a small star sticker near the bottom.",photo:"",created:1},
 {id:"demo2",type:"Found",name:"Navy blue water bottle",category:"Water bottles",place:"Library reading area",date:dateOffset(-1),description:"Found on a table near the reading corner. Silver lid, star sticker.",photo:"",created:2},
 {id:"demo3",type:"Found",name:"Black pencil pouch",category:"Books & Stationery",place:"Room 204",date:dateOffset(-2),description:"A black zip pouch with a little rocket patch. Handed in safely.",photo:"",created:3},
 {id:"demo4",type:"Lost",name:"Wireless earbuds case",category:"Electronics",place:"Sports ground",date:dateOffset(-3),description:"White charging case. The case has a tiny blue mark on its side.",photo:"",created:4},
 {id:"demo5",type:"Lost",name:"Green school hoodie",category:"Clothing",place:"Auditorium",date:dateOffset(-4),description:"Green hoodie with initials written on the inside label.",photo:"",created:5},
 {id:"demo6",type:"Found",name:"Set of keys with yellow tag",category:"Keys & Cards",place:"Main reception",date:dateOffset(-1),description:"A small set of keys with a bright yellow smiley tag. Given to reception.",photo:"",created:6}
];
function dateOffset(days){const d=new Date();d.setDate(d.getDate()+days);return d.toISOString().slice(0,10)}
function loadListings(){try{const v=JSON.parse(localStorage.getItem(STORAGE_KEY));return Array.isArray(v)?v:sampleListings}catch{return sampleListings}}
let listings=loadListings(), activeType="All", matchOnly=false, currentClaimId=null, photoData="";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const grid=$("#listingGrid"), empty=$("#emptyState"), banner=$("#matchBanner");
function escapeHTML(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function save(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(listings))}catch{toast("Storage is full. Try a smaller photo.")}}
function day(s){if(!s)return "Date not set";return new Date(s+"T00:00:00").toLocaleDateString(undefined,{day:"numeric",month:"short",year:"numeric"})}
function norm(s){return (s||"").toLowerCase().replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim()}
function matches(a,b){if(a.type===b.type||a.status==="Returned"||b.status==="Returned")return false;const x=norm(a.name+" "+a.description+" "+a.category),y=norm(b.name+" "+b.description+" "+b.category);const words=s=>new Set(s.split(" ").filter(w=>w.length>2));const A=words(x),B=words(y);let common=[...A].filter(w=>B.has(w)).length;const placeA=norm(a.place),placeB=norm(b.place);const samePlace=placeA&&placeB&&(placeA.includes(placeB)||placeB.includes(placeA));return common>=2||(common>=1&&samePlace)}
function getMatches(){const pairs=[];for(let i=0;i<listings.length;i++)for(let j=i+1;j<listings.length;j++)if(matches(listings[i],listings[j]))pairs.push([listings[i].id,listings[j].id]);return pairs}
function render(){
 const active=listings.filter(x=>x.status!=="Returned"), pairs=getMatches(), matched=new Set(pairs.flat());
 const lost=active.filter(x=>x.type==="Lost").length,found=active.filter(x=>x.type==="Found").length;
 $("#allCount").textContent=active.length;$("#lostCount").textContent=lost;$("#foundCount").textContent=found;
 banner.classList.toggle("visible",pairs.length>0&&!matchOnly);
 $("#matchText").textContent=pairs.length?`${pairs.length} possible lost-and-found connection${pairs.length===1?"":"s"} spotted. Check the details to confirm.`:"";
 let items=active.filter(x=>activeType==="All"||x.type===activeType);
 const cat=$("#categoryFilter").value,query=norm($("#searchInput").value);
 if(cat!=="All")items=items.filter(x=>x.category===cat);
 if(query)items=items.filter(x=>norm(x.name+" "+x.place+" "+x.description+" "+x.category).includes(query));
 if(matchOnly)items=items.filter(x=>matched.has(x.id));
 items.sort((a,b)=>(b.created||0)-(a.created||0));
 grid.innerHTML=items.map(x=>`<article class="item-card">${matched.has(x.id)?'<span class="match-tag">✦ POSSIBLE MATCH</span>':""}<div class="item-image">${x.photo?`<img src="${x.photo}" alt="${escapeHTML(x.name)}">`:`<span class="item-placeholder">${iconFor(x.category)}</span>`}<span class="item-type ${x.type.toLowerCase()}">${x.type.toUpperCase()}</span></div><div class="item-body"><div class="item-category">${escapeHTML(x.category)}</div><h3>${escapeHTML(x.name)}</h3><div class="item-meta"><span>⌖ ${escapeHTML(x.place)}</span><span>◷ ${day(x.date)}</span></div><p class="item-desc">${escapeHTML(x.description)}</p><div class="item-actions"><button data-claim="${x.id}">${x.type==="Lost"?"I found this":"This is mine"} ↗</button><button class="secondary-action" data-return="${x.id}">Mark returned ✓</button></div></div></article>`).join("");
 empty.hidden=items.length!==0;grid.hidden=items.length===0;
 $("#resultSummary").textContent=`Showing ${items.length} active listing${items.length===1?"":"s"}${matchOnly?" with possible matches":""}`;
}
function iconFor(c){return({"Electronics":"⌁","Clothing":"♧","Accessories":"✧","Books & Stationery":"▤","Bags":"▱","Water bottles":"♧","Keys & Cards":"⚿","Other":"◇"})[c]||"◇"}
function toast(s){const t=$("#toast");t.textContent=s;t.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove("show"),3000)}
function openModal(id){const el=$("#"+id);el.classList.add("open");el.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeModal(id){const el=$("#"+id);el.classList.remove("open");el.setAttribute("aria-hidden","true");document.body.style.overflow=""}
function openPost(){photoData="";$("#photoPreview").hidden=true;$("#photoPreview").src="";$("#postForm").reset();$("#postModal").querySelector('input[name="date"]').value=dateOffset(0);openModal("postModal")}
["navPost","heroPost","boardPost","ctaPost","emptyPost"].forEach(id=>$("#"+id)?.addEventListener("click",openPost));
$$("[data-close]").forEach(b=>b.addEventListener("click",()=>closeModal(b.dataset.close)));
$$(".modal-backdrop").forEach(b=>b.addEventListener("click",e=>{if(e.target===b)closeModal(b.id)}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")$$(".modal-backdrop.open").forEach(m=>closeModal(m.id))});
$("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
$$("nav a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));
$$(".filter-tab").forEach(b=>b.addEventListener("click",()=>{$$(".filter-tab").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeType=b.dataset.type;matchOnly=false;render()}));
$("#searchInput").addEventListener("input",render);$("#categoryFilter").addEventListener("change",render);
$("#clearFilters").addEventListener("click",()=>{$("#searchInput").value="";$("#categoryFilter").value="All";activeType="All";matchOnly=false;$$(".filter-tab").forEach(x=>x.classList.toggle("active",x.dataset.type==="All"));render()});
$("#showMatches").addEventListener("click",()=>{matchOnly=true;activeType="All";$("#categoryFilter").value="All";$("#searchInput").value="";$$(".filter-tab").forEach(x=>x.classList.toggle("active",x.dataset.type==="All"));banner.classList.remove("visible");render()});
$("#photoInput").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;if(!f.type.startsWith("image/")){toast("Please choose an image file.");e.target.value="";return}if(f.size>2*1024*1024){toast("Please choose an image under 2 MB.");e.target.value="";return}const r=new FileReader();r.onload=()=>{photoData=r.result;$("#photoPreview").src=photoData;$("#photoPreview").hidden=false};r.readAsDataURL(f)});
$("#postForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);const item={id:"item_"+Date.now(),type:f.get("type"),name:f.get("name").trim(),category:f.get("category"),place:f.get("place").trim(),date:f.get("date"),description:f.get("description").trim(),photo:photoData,status:"Active",created:Date.now()};listings.unshift(item);save();render();closeModal("postModal");toast("Your listing is live in this browser. Thank you for helping!");e.target.reset();photoData=""});
grid.addEventListener("click",e=>{const claim=e.target.closest("[data-claim]");const ret=e.target.closest("[data-return]");if(claim){const item=listings.find(x=>x.id===claim.dataset.claim);if(!item)return;currentClaimId=item.id;$("#claimItemName").textContent=`Listing: ${item.name} · ${item.place}`;$("#claimForm").reset();openModal("claimModal")}if(ret){const item=listings.find(x=>x.id===ret.dataset.return);if(!item)return;if(!confirm(`Mark “${item.name}” as returned? It will leave the active board.`))return;item.status="Returned";save();render();toast("Marked as returned. One more happy reunion!")}});
$("#claimForm").addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);let claims=[];try{claims=JSON.parse(localStorage.getItem(CLAIM_KEY)||"[]")}catch{}claims.push({id:"claim_"+Date.now(),listingId:currentClaimId,claimant:f.get("claimant").trim(),message:f.get("message").trim(),reply:f.get("reply").trim(),created:Date.now()});try{localStorage.setItem(CLAIM_KEY,JSON.stringify(claims))}catch{}closeModal("claimModal");toast("Claim request saved in this browser demo.");e.target.reset()});
render();
