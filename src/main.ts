import "./style.css";

import { brand, items, features, packages, faqs, categories } from "./data";
type Item = typeof items[number];
const money = (n:number)=> brand.currency + n.toLocaleString("en-IN");
const $ = (s:string)=>document.querySelector(s) as HTMLElement;
const basket = new Map<string,number>();
let filter="All", query="", sort="featured", annual=false;
function toast(msg:string){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600);}
function renderItems(){
  let list=items.filter(i=>(filter==="All"||i.category===filter)&&(i.name+i.blurb).toLowerCase().includes(query));
  if(sort==="low")list=[...list].sort((a,b)=>a.price-b.price);
  if(sort==="high")list=[...list].sort((a,b)=>b.price-a.price);
  $("#catalogue").innerHTML=list.length?list.map(i=>`<article class="card reveal in"><span class="tag">${i.category}</span><h3>${i.name}</h3><p>${i.blurb}</p><p class="price">${money(i.price)}</p><div class="actions"><button class="btn" data-add="${i.name}">Add to basket</button><button class="btn ghost" data-detail="${i.name}">Details</button></div></article>`).join(""):"<p>No matches — try another search.</p>";
  document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>{const n=(b as HTMLElement).dataset.add!;basket.set(n,(basket.get(n)||0)+1);renderBasket();toast(n+" added to basket");}));
  document.querySelectorAll("[data-detail]").forEach(b=>b.addEventListener("click",()=>{const i=items.find(x=>x.name===(b as HTMLElement).dataset.detail)!;showDetail(i);}));
}
function showDetail(i:Item){$("#detail").innerHTML=`<span class="tag">${i.category}</span><h3>${i.name}</h3><p>${i.blurb}</p><p>${i.detail}</p><p class="price">${money(i.price)}</p>`;$("#detail-wrap").scrollIntoView({behavior:"smooth"});}
function renderBasket(){
  const rows=[...basket.entries()];const count=rows.reduce((a,[,q])=>a+q,0);
  $("#basket-count").textContent=String(count);
  const total=rows.reduce((a,[n,q])=>a+items.find(i=>i.name===n)!.price*q,0);
  const discount=count>=3?Math.round(total*0.1):0;
  $("#basket-items").innerHTML=rows.length?rows.map(([n,q])=>`<div class="line-item"><div><strong>${n}</strong><br>${money(items.find(i=>i.name===n)!.price)} each</div><div class="qty"><button data-dec="${n}">−</button> ${q} <button data-inc="${n}">+</button></div></div>`).join(""):"<p>Your basket is empty.</p>";
  $("#basket-total").innerHTML=`Subtotal ${money(total)}${discount?`<br>Bundle saving −${money(discount)}`:""}<br><strong>Total ${money(total-discount)}</strong>${count<3?`<br><small>Add ${3-count} more item(s) for 10% bundle saving.</small>`:""}`;
  document.querySelectorAll("[data-inc]").forEach(b=>b.addEventListener("click",()=>{const n=(b as HTMLElement).dataset.inc!;basket.set(n,(basket.get(n)||0)+1);renderBasket();}));
  document.querySelectorAll("[data-dec]").forEach(b=>b.addEventListener("click",()=>{const n=(b as HTMLElement).dataset.dec!;const q=(basket.get(n)||1)-1;q<=0?basket.delete(n):basket.set(n,q);renderBasket();}));
}
function renderPackages(){
  $("#packages").innerHTML=packages.map(p=>`<article class="card reveal in"><h3>${p.name}</h3><p class="price">${money(annual?Math.round(p.price*10):p.price)}${annual?" / year":" / month"}</p><ul>${p.includes.map(x=>`<li>${x}</li>`).join("")}</ul><button class="btn" data-plan="${p.name}">Choose ${p.name}</button></article>`).join("");
  document.querySelectorAll("[data-plan]").forEach(b=>b.addEventListener("click",()=>toast((b as HTMLElement).dataset.plan+" selected — complete the enquiry form below")));
}
function init(){
  document.title=`${brand.name} ${brand.suffix} — ${brand.tagline}`;
  $("#brand-name").innerHTML=`${brand.name} <em>${brand.suffix}</em>`;
  $("#hero-title").textContent=brand.hero;$("#hero-lede").textContent=brand.lede;$("#kicker").textContent=brand.tagline+" · "+brand.city;
  $("#marquee").innerHTML=("<span>"+categories.concat(features.map(f=>f.title)).map(x=>x+" ✦ ").join("")+"</span>").repeat(2);
  $("#features").innerHTML=features.map(f=>`<article class="card reveal"><h3>${f.title}</h3><p>${f.blurb}</p></article>`).join("");
  $("#faqs").innerHTML=faqs.map(f=>`<details class="reveal"><summary>${f.q}</summary><p>${f.a}</p></details>`).join("");
  $("#filters").innerHTML=["All",...categories].map(c=>`<button class="chip${c==="All"?" active":""}" data-filter="${c}">${c}</button>`).join("");
  document.querySelectorAll("[data-filter]").forEach(b=>b.addEventListener("click",()=>{filter=(b as HTMLElement).dataset.filter!;document.querySelectorAll(".chip").forEach(c=>c.classList.toggle("active",c===b));renderItems();}));
  ($("#search") as HTMLInputElement).addEventListener("input",e=>{query=(e.target as HTMLInputElement).value.toLowerCase();renderItems();});
  ($("#sort") as HTMLSelectElement).addEventListener("change",e=>{sort=(e.target as HTMLSelectElement).value;renderItems();});
  ($("#annual") as HTMLInputElement).addEventListener("change",e=>{annual=(e.target as HTMLInputElement).checked;renderPackages();});
  const calc=()=>{const a=Number(($("#calc-a") as HTMLInputElement).value),b=Number(($("#calc-b") as HTMLInputElement).value);
    $("#calc-out").innerHTML=brand.calc(a,b,money);};
  $("#calc-a").addEventListener("input",calc);$("#calc-b").addEventListener("input",calc);calc();
  $("#basket-open").addEventListener("click",()=>$("#drawer").classList.add("open"));
  $("#basket-close").addEventListener("click",()=>$("#drawer").classList.remove("open"));
  $("#drawer").addEventListener("click",e=>{if(e.target===$("#drawer"))$("#drawer").classList.remove("open");});
  $("#menu").addEventListener("click",()=>$("#main-nav").classList.toggle("open"));
  ($("#enquiry") as HTMLFormElement).addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target as HTMLFormElement);
    const name=String(f.get("name")||"").trim(),email=String(f.get("email")||"");
    if(name.length<2||!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){toast("Please add your name and a valid email");return;}
    $("#enquiry-result").innerHTML=`<strong>Thank you, ${name}.</strong><br>Your ${f.get("interest")} enquiry for ${f.get("date")||"your chosen date"} is noted. We reply to ${email} within one working day. Reference: ${brand.name.toUpperCase()}-${Math.floor(1000+Math.random()*9000)}`;
    toast("Enquiry sent");(e.target as HTMLFormElement).reset();});
  ($("#checkout") as HTMLFormElement).addEventListener("submit",e=>{e.preventDefault();if(!basket.size){toast("Basket is empty");return;}
    toast("Order summary created — connect your payment provider to go live");$("#drawer").classList.remove("open");});
  $("#contact-line").textContent=`${brand.email} · ${brand.phone} · ${brand.city}`;
  renderItems();renderBasket();renderPackages();showDetail(items[0]);
  const io=new IntersectionObserver(es=>es.forEach(x=>x.isIntersecting&&x.target.classList.add("in")),{threshold:.12});
  document.querySelectorAll(".reveal").forEach(el=>io.observe(el));
}
init();
