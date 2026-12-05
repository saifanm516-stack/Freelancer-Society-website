(function(){
var $=function(i){return document.getElementById(i)};
var SALT="fs-salt:",ADMIN_HASH="e2ed6a13a725bd81b2f3ec8a68a5f972286e51eeef3040d79e127970e9c8be78";
var G=["linear-gradient(135deg,#020c7a,#0a22d6)","linear-gradient(135deg,#0a22d6,#4d7bff)","linear-gradient(135deg,#0b1437,#1a3bd6)","linear-gradient(135deg,#1530c9,#6a8dff)"];

function ld(k,d){try{return JSON.parse(localStorage.getItem(k)||d)}catch(e){return JSON.parse(d)}}
function drawThumbs(){document.querySelectorAll("canvas[data-mo]").forEach(function(cv){var x=cv.getContext("2d"),q=SC[cv.getAttribute("data-mo")];x.setTransform(.5,0,0,.5,0,0);q.draw(x,q.th)})}
var items=ld("fs_items_v2","[]"),users=ld("fs_users_v2","{}"),sess=ld("fs_sess_v2","null"),cat="All",mode="in";
function sv(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function sha(s){return crypto.subtle.digest("SHA-256",new TextEncoder().encode(SALT+s)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("")})}
/* render */
function render(){
 var all=items.map(function(m,k){m.k=k;return m}).concat(base),cats=["All"];
 all.forEach(function(p){if(cats.indexOf(p.c)<0)cats.push(p.c)});
 if(cats.indexOf(cat)<0)cat="All";
 $("fl").innerHTML=cats.map(function(c){return '<button class="'+(c==cat?"on":"")+'" data-c="'+esc(c)+'">'+esc(c)+'</button>'}).join("");
 var list=all.filter(function(p){return cat=="All"||p.c==cat});
 $("pg").innerHTML=list.map(function(p,n){
  var th=p.img?'background-image:url('+p.img+')':'background:'+G[n%4],ic=p.mo?'<canvas class="mc" width="640" height="360" data-mo="'+p.mo+'"></canvas>':(p.img?"":'<svg class="i"><use href="#'+(p.i||"code")+'"/></svg>');
  var can=p.k!==undefined&&sess&&(sess.admin||sess.email===p.owner);
  var del=can?'<button class="del" data-k="'+p.k+'" aria-label="Delete"><svg class="i"><use href="#tr"/></svg></button>':"";
  return '<div class="pc" style="animation-delay:'+Math.min(n,8)*60+'ms" data-l="'+esc(p.l||"")+'" data-g="'+(p.gal||"")+'" data-m="'+(p.mo||"")+'"><div class="th" style="'+th+'">'+ic+'<span class="cat">'+esc(p.c)+'</span>'+(p.gal?'<span class="cnt"><svg class="i"><use href="#img"/></svg>'+GAL[p.gal].length+' pages</span>':"")+(p.mo?'<span class="cnt"><svg class="i"><use href="#play"/></svg>0:'+("0"+SC[p.mo].dur).slice(-2)+'</span>':"")+'</div>'+del+'<h3>'+esc(p.t)+'</h3><div class="meta"><span>'+esc(p.by||"Freelancer Society")+'</span><b>'+esc(p.p)+'</b></div></div>'}).join("")||'<p class="empty">No projects yet.</p>';drawThumbs();
 document.body.classList.toggle("in",!!sess);
 $("navauth").innerHTML=sess?'<a class="btn s" href="#dash">Dashboard</a> <button class="btn s o" id="so">Sign out</button>':'<button class="btn s" id="si">Sign in</button>';
 if(sess){$("dn").textContent=sess.admin?"Signed in as administrator. You can publish and remove any project.":"Signed in as "+sess.name+". You can publish and remove only your own projects."}
}
$("fl").onclick=function(e){var c=e.target.getAttribute("data-c");if(c){cat=c;render()}};
$("pg").onclick=function(e){var d=e.target.closest(".del");if(d){items.splice(+d.getAttribute("data-k"),1);sv("fs_items_v2",items);render();return}
 var c=e.target.closest(".pc");if(c&&c.getAttribute("data-m")){openMV(c.getAttribute("data-m"));return}if(c&&c.getAttribute("data-g")){openLB(c.getAttribute("data-g"));return}if(c&&/^https:\/\//.test(c.getAttribute("data-l")))window.open(c.getAttribute("data-l"),"_blank","noopener")};
document.addEventListener("click",function(e){
 if(e.target.closest("#si")){openM()}
 if(e.target.closest("#so")){sess=null;sv("fs_sess_v2",null);render()}});
/* modal */
function setMode(m){mode=m;document.querySelectorAll(".tabs button").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-t")==m)});
 $("m0").style.display=m=="up"?"block":"none";$("m0").required=m=="up";$("m1").placeholder=m=="up"?"Email":"Email (or admin username)";$("mb").textContent=m=="up"?"Create account":"Sign in";$("me").textContent=""}
function openM(){$("md").classList.add("on");setMode("in")}
function closeM(){$("md").classList.remove("on");$("mf").reset()}
document.querySelector(".tabs").onclick=function(e){var t=e.target.getAttribute("data-t");if(t)setMode(t)};
$("mx").onclick=closeM;$("md").onclick=function(e){if(e.target==$("md"))closeM()};
$("mf").onsubmit=function(e){e.preventDefault();var id=$("m1").value.trim().toLowerCase(),pw=$("m2").value,er=$("me");er.textContent="";
 sha(pw).then(function(h){
  if(mode=="in"){
   if(id=="admin"){if(h===ADMIN_HASH){sess={admin:true,name:"Admin",email:"admin"}}else{er.textContent="Incorrect username or password.";return}}
   else if(users[id]&&users[id].h===h){sess={email:id,name:users[id].n}}
   else{er.textContent="Incorrect email or password.";return}
  }else{
   if(!/^\S+@\S+\.\S+$/.test(id)){er.textContent="Enter a valid email address.";return}
   if(pw.length<6){er.textContent="Password must be at least 6 characters.";return}
   if(users[id]){er.textContent="This email is already registered.";return}
   users[id]={n:$("m0").value.trim()||id.split("@")[0],h:h};sv("fs_users_v2",users);sess={email:id,name:users[id].n}}
  sv("fs_sess_v2",sess);closeM();render();$("dash").scrollIntoView({behavior:"smooth"})})};
/* add */
function shrink(f,cb){var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var w=Math.min(640,im.width),h=im.height*w/im.width,cv=document.createElement("canvas");cv.width=w;cv.height=h;cv.getContext("2d").drawImage(im,0,0,w,h);cb(cv.toDataURL("image/jpeg",.78))};im.src=r.result};r.readAsDataURL(f)}
$("add").onclick=function(){if(!sess)return;var t=$("a1").value.trim();if(!t){$("a1").focus();return}
 var push=function(img){items.unshift({t:t,c:$("a2").value.trim()||"Other",p:$("a3").value.trim()||"Contact",l:$("a5").value.trim(),img:img,owner:sess.email,by:sess.admin?"Freelancer Society":sess.name});
  if(!sv("fs_items_v2",items)){items.shift();alert("Storage is full. Use a smaller image.");return}
  ["a1","a2","a3","a4","a5"].forEach(function(i){$(i).value=""});render()};
 var f=$("a4").files[0];f?shrink(f,push):push("")};
/* intro */
var pre=$("pre"),done=false,au=new Audio("intro-voice.mp3"),tm;au.preload="auto";
function fin(){if(done)return;done=true;clearTimeout(tm);pre.classList.add("go");document.body.style.overflow="";setTimeout(function(){pre.remove()},1100)}
$("skip").onclick=function(){try{au.pause()}catch(e){}fin()};
if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){fin()}
else{document.body.style.overflow="hidden";tm=setTimeout(fin,7600);try{var pl=au.play();pl&&pl.catch(function(){})}catch(e){}}


var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("vw");io.unobserve(e.target)}})},{threshold:.1});
document.querySelectorAll(".rv").forEach(function(n){io.observe(n)});
var lb=$("lb"),lg=[],li=0;
function showLB(){$("lbi").src=lg[li];$("lbc").textContent=(li+1)+" / "+lg.length}
function openLB(k){lg=GAL[k];li=0;showLB();lb.classList.add("on");document.body.style.overflow="hidden"}
function closeLB(){lb.classList.remove("on");document.body.style.overflow=""}
function stepLB(d){li=(li+d+lg.length)%lg.length;showLB()}
$("lbx").onclick=closeLB;$("lbp").onclick=function(){stepLB(-1)};$("lbn").onclick=function(){stepLB(1)};
lb.onclick=function(e){if(e.target==lb||e.target.id=="lbs")closeLB()};
document.addEventListener("keydown",function(e){if(!lb.classList.contains("on"))return;if(e.key=="Escape")closeLB();if(e.key=="ArrowRight")stepLB(1);if(e.key=="ArrowLeft")stepLB(-1)});
var tx=0;$("lbs").addEventListener("touchstart",function(e){tx=e.touches[0].clientX},{passive:true});$("lbs").addEventListener("touchend",function(e){var d=e.changedTouches[0].clientX-tx;if(Math.abs(d)>50)stepLB(d<0?1:-1)});
var mv=$("mv"),mx=$("mvc").getContext("2d"),cu=null,tt=0,pl=false,lt0=0,raf=0;
function fm(x){return Math.floor(x/60)+":"+("0"+Math.floor(x%60)).slice(-2)}
function fr(){mx.setTransform(1,0,0,1,0,0);mx.clearRect(0,0,1280,720);cu.draw(mx,tt);$("mvr").value=tt/cu.dur*1000;$("mvt").textContent=fm(tt)+" / "+fm(cu.dur)}
function lp(ts){if(!pl)return;if(lt0)tt+=(ts-lt0)/1000;lt0=ts;if(tt>=cu.dur)tt=0;fr();raf=requestAnimationFrame(lp)}
function play(){pl=true;lt0=0;$("mvp").textContent="Pause";raf=requestAnimationFrame(lp)}
function pause(){pl=false;cancelAnimationFrame(raf);$("mvp").textContent="Play"}
function openMV(k){cu=SC[k];tt=0;mv.classList.add("on");document.body.style.overflow="hidden";fr();play()}
function closeMV(){pause();mv.classList.remove("on");document.body.style.overflow=""}
$("mvx").onclick=closeMV;$("mvp").onclick=function(){pl?pause():play()};$("mvr").oninput=function(){tt=this.value/1000*cu.dur;fr()};
mv.onclick=function(e){if(e.target==mv)closeMV()};
document.addEventListener("keydown",function(e){if(e.key=="Escape"&&mv.classList.contains("on"))closeMV()});
$("mn").onclick=function(){document.querySelector("header").classList.toggle("open")};$("mp").onclick=function(e){if(e.target.tagName=="A")document.querySelector("header").classList.remove("open")};
window.fsRefresh=render;
render();
})();
