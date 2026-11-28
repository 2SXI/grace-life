/* hero slideshow */
(()=>{let sl=[...document.querySelectorAll(".hs")],i=0,t,paused=matchMedia("(prefers-reduced-motion:reduce)").matches;
const dots=document.getElementById("dots"),pp=document.getElementById("pp"),HOLD=6000;
const vs=sl.find(x=>x.hasAttribute("data-video")),vid=vs&&vs.querySelector("video");
function build(){dots.innerHTML="";sl.forEach((_,n)=>{const b=document.createElement("button");b.setAttribute("aria-label","Show slide "+(n+1));b.onclick=()=>go(n);dots.appendChild(b)});mark()}
function mark(){const v=sl[i].querySelector("video");dots.style.setProperty("--dur",((v&&v.duration?v.duration*1000-900:v?6800:HOLD))+"ms");
[...dots.children].forEach((b,n)=>b.setAttribute("aria-current",n===i))}
function ui(){pp.innerHTML=paused?"&#9654;":"&#10074;&#10074;";pp.setAttribute("aria-label",paused?"Play slideshow":"Pause slideshow");dots.classList.toggle("paused",paused)}
function go(n){clearTimeout(t);const cur=sl[i].querySelector("video");if(cur)cur.pause();
sl[i].classList.remove("on");i=(n+sl.length)%sl.length;sl[i].classList.add("on");mark();
const v=sl[i].querySelector("video");
if(v){v.currentTime=0;
if(!paused){v.play().catch(()=>{});const tick=()=>{if(v.duration&&v.currentTime>=v.duration-.9){v.removeEventListener("timeupdate",tick);if(!paused)go(i+1)}};v.addEventListener("timeupdate",tick);t=setTimeout(()=>{if(!paused)go(i+1)},9500)}}
else if(!paused)t=setTimeout(()=>go(i+1),HOLD)}
pp.onclick=()=>{paused=!paused;ui();if(paused){clearTimeout(t);const v=sl[i].querySelector("video");if(v)v.pause()}else go(i+1)};
document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(t)}else if(!paused){go(i)}});
if(vid){const drop=()=>{if(!vs.isConnected)return;const cur=sl[i];sl=sl.filter(x=>x!==vs);vs.remove();i=Math.max(0,sl.indexOf(cur));build()};
vid.querySelector("source").addEventListener("error",drop);setTimeout(()=>{if(vid.networkState===3||vid.error)drop()},2500);vid.addEventListener("loadedmetadata",mark)}
build();ui();if(!paused)t=setTimeout(()=>go(1),HOLD);
})();