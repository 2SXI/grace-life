const h=document.querySelector("header");addEventListener("scroll",()=>h.classList.toggle("on",scrollY>40),{passive:true});
const m=document.getElementById("menu"),l=document.getElementById("links");
m.onclick=()=>m.setAttribute("aria-expanded",l.classList.toggle("open"));
/* events: move past events down automatically */
const today=new Date().toISOString().slice(0,10),pg=document.getElementById("past");
document.querySelectorAll(".ev[data-date]").forEach(e=>{if(e.dataset.date<today&&pg){e.classList.add("past");const b=e.querySelector(".btn");if(b)b.remove();pg.appendChild(e);document.getElementById("pasth").hidden=false}});
const up=document.querySelector("[data-upcoming]");if(up&&!up.querySelector(".ev"))up.innerHTML='<p class="empty">New events will be announced soon. Follow us on WhatsApp for updates.</p>';
/* forms: FormSubmit (ajax) with same-page thank-you; falls back to normal post with _next redirect */
const AJAX="https://formsubmit.co/ajax/"+"info@blessingchigodora.org";
const done=f=>{f.hidden=true;const t=document.querySelector('[data-thanks="'+f.dataset.id+'"]');if(t){t.hidden=false;t.focus()}};
document.querySelectorAll("form.fs").forEach(f=>{
if(location.search.includes("sent="+f.dataset.id))done(f);
f.addEventListener("submit",ev=>{ev.preventDefault();const b=f.querySelector("button[type=submit]");b.disabled=true;
fetch(AJAX,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}}).then(r=>{if(!r.ok)throw 0;done(f)}).catch(()=>HTMLFormElement.prototype.submit.call(f))})});
/* welcome video fallback */
const wv=document.getElementById("wv");if(wv)wv.querySelector("source").addEventListener("error",()=>{wv.hidden=true;document.getElementById("wsoon").hidden=false});
