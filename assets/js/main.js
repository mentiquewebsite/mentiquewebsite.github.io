(function(){
"use strict";
var WA="919960625674", reduce=matchMedia("(prefers-reduced-motion: reduce)").matches, fine=matchMedia("(hover:hover) and (pointer:fine)").matches;
var $=function(s){return document.querySelector(s)}, $$=function(s){return Array.prototype.slice.call(document.querySelectorAll(s))};
$("#yr").textContent=new Date().getFullYear();

/* toast / copy */
var tt;function toast(m){var t=$("#toast");t.textContent=m;t.classList.add("show");clearTimeout(tt);tt=setTimeout(function(){t.classList.remove("show")},2200)}
function copyText(txt,sel){var done=function(){toast(txt.length>40?"Message copied":"Copied "+txt)};
  try{navigator.clipboard.writeText(txt).then(done,fb)}catch(e){fb()}
  function fb(){if(sel){var r=document.createRange();r.selectNodeContents(sel);var s=getSelection();s.removeAllRanges();s.addRange(r)}toast("Selected — press Ctrl+C to copy")}}
document.addEventListener("click",function(e){var b=e.target.closest("[data-copy]");if(b)copyText(b.dataset.copy,b.parentNode.querySelector("b"))});

/* ---- links you can configure ----
   WA_CHANNEL: paste your WhatsApp channel link, e.g. "https://whatsapp.com/channel/XXXXXXXX".
   AI_APP_URL: paste the AI Interview Helper app link (website / Play Store / App Store).
   While empty, the buttons open a WhatsApp chat asking for access instead. */
var WA_CHANNEL="", AI_APP_URL="https://github.com/mentiquewebsite/releases/releases/download/app/Mentique.exe";
function waText(t){return "https://wa.me/"+WA+"?text="+encodeURIComponent(t)}
$$("[data-channel]").forEach(function(a){a.href=WA_CHANNEL||waText("Hi Mentique, please add me to your WhatsApp job-updates channel.")});
$$("[data-aiapp]").forEach(function(a){a.href=AI_APP_URL||waText("Hi Mentique, I'd like access to the AI Interview Helper app.")});

/* ---- AI Interview Helper: ALL TEXT FOR THIS APP IS EDITABLE HERE ----
   Change any value below and the matching text on the Home teaser and AI page updates.
   Lists (ticks, features, steps) keep their order; add or remove items in the HTML too. */
var AI_CONTENT={
  "teaser_label": "Featured app · Collab",
  "teaser_title": "AI Interview Helper.",
  "teaser_title_hl": "Snap it. Say it. Type it.",
  "teaser_text": "Stuck on an interview question while you prepare? Ask it by voice, type it, or snap a photo, and get a clear, structured model answer in seconds. Study it, practise it, and make it your own.",
  "teaser_ticks": [
    "Voice, text & image input",
    "Structured answers in seconds",
    "HR, technical & aptitude questions",
    "Practise until you're confident"
  ],
  "hero_title": "Any interview question. ",
  "hero_title_hl": "A strong answer",
  "hero_title_end": ", in seconds.",
  "hero_text": "AI Interview Helper turns any interview question into a clear, structured model answer. Ask by voice, type it, or snap a photo of it, then practise the answer until it sounds like you.",
  "hero_facts": [
    "Voice · Text · Image",
    "Instant answers",
    "Featured app · Collab"
  ],
  "show_label": "See it in action",
  "show_title": "Ask it any way. ",
  "show_title_hl": "Get a clear answer.",
  "show_text": "Speak the question, type it or photograph it. In seconds the app understands it and builds a structured model answer you can learn from and adapt to your own experience.",
  "show_ticks": [
    "Understands voice, text and photos",
    "Answers built on proven structures like STAR",
    "Key points first, so they're easy to remember",
    "Covers HR, technical, behavioural and aptitude"
  ],
  "feat_label": "What it does",
  "feat_title": "Every question, ",
  "feat_title_hl": "three ways to ask.",
  "feat_text": "Built for fast, focused interview preparation, whichever way the question reaches you.",
  "features": [
    [
      "Ask by voice",
      "Say the question out loud and the app picks it up instantly."
    ],
    [
      "Type or paste",
      "Type any question, or paste it from a job post or practice list."
    ],
    [
      "Snap a photo",
      "Photograph a question from an aptitude paper, notes or a screen."
    ],
    [
      "Structured model answers",
      "Clear answers built on proven frameworks, with the key points first."
    ],
    [
      "Every round covered",
      "HR, technical, behavioural and aptitude questions for your target role."
    ],
    [
      "Make it your own",
      "Rehearse each answer until you can say it naturally in your own words."
    ]
  ],
  "steps_label": "How it works",
  "steps_title": "Three steps to ",
  "steps_title_hl": "a stronger answer.",
  "steps": [
    [
      "Ask your question",
      "Speak it, type it or snap a photo. Any round, any role."
    ],
    [
      "Get a model answer",
      "In seconds you get a structured answer with the key points to cover."
    ],
    [
      "Practise it your way",
      "Adapt the answer to your experience and rehearse until it feels natural."
    ]
  ],
  "cta_title": "Ready to try it?",
  "cta_text": "Get access to the AI Interview Helper, or start with a free Mentique demo lecture."
};
(function(){function get(o,path){return path.split(".").reduce(function(a,k){return a==null?a:a[k]},o)}
  $$("[data-c]").forEach(function(el){var v=get(AI_CONTENT,el.getAttribute("data-c"));if(typeof v!=="string")return;var sp=el.querySelector(":scope>span");if(el.tagName==="LI"&&sp)sp.textContent=v;else el.textContent=v})})();

/* ---- AI Interview Helper preview animation ---- */
(function(){
  var apps=$$(".aiapp.aq");if(!apps.length)return;
  var QS=[
    {m:"voice",q:"Tell me about yourself.",fw:"Intro",a:["Start with your current role or studies in one line.","Highlight one project with a measurable result.","Link your skills to this job and close with your goal."]},
    {m:"text",q:"Why should we hire you?",fw:"Fit",a:["Match two of your strengths to the job's needs.","Back each one with a quick, real example.","End with what you'll deliver in your first months."]},
    {m:"image",q:"Describe a challenge you overcame.",fw:"STAR",a:["Situation and task: set the context briefly.","Action: what you did, step by step.","Result: the outcome, with a number if you can."]}];
  apps.forEach(function(app,ai){
    var qn=app.querySelector(".aa-qn"),qt=app.querySelector(".aa-qtext"),car=app.querySelector(".aa-caret"),fw=app.querySelector(".aa-fw"),lis=app.querySelectorAll(".aa-ans li"),modes=app.querySelectorAll(".aa-modes span"),k=ai%QS.length,T=[];
    function later(f,ms){T.push(setTimeout(f,ms))}
    function st(x){app.className=app.className.replace(/\s*(st|m)-\w+/g,"")+" "+x}
    function type(el,str,speed,done){var i=0;(function go(){el.textContent=str.slice(0,i++);if(i<=str.length)later(go,speed);else if(done)done()})()}
    function run(){
      var Q=QS[k];T.forEach(clearTimeout);T=[];
      st("st-ask m-"+Q.m);qn.textContent=k+1;qt.textContent="\u00a0";car.textContent="";fw.textContent=Q.fw;
      modes.forEach(function(s){s.classList.toggle("on",s.getAttribute("data-m")===Q.m)});
      lis.forEach(function(li){li.classList.remove("on");li.querySelector("span").textContent=""});
      if(reduce){qt.textContent=Q.q;car.textContent=Q.q;st("st-ans m-"+Q.m);lis.forEach(function(li,i){li.classList.add("on");li.querySelector("span").textContent=Q.a[i]});return}
      var t0=Q.m==="text"?0:1300;
      if(Q.m==="text")type(car,Q.q,45);
      later(function(){type(qt,Q.q,Q.m==="text"?0:30)},Q.m==="text"?Q.q.length*45+200:t0);
      var t1=(Q.m==="text"?Q.q.length*45+400:t0+Q.q.length*30+300);
      later(function(){st("st-ans m-"+Q.m);lis.forEach(function(li,i){later(function(){li.classList.add("on");type(li.querySelector("span"),Q.a[i],16)},300+i*900)})},t1);
      later(function(){k=(k+1)%QS.length;run()},t1+4600);
    }
    var seen=false;new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting&&!seen){seen=true;run()}})}).observe(app);
  });
})();

/* name: letters and spaces only */
(function(){var nm=$("#f-name");if(!nm)return;nm.addEventListener("input",function(){var v=nm.value.replace(/[^\p{L}\p{M} ]/gu,"").replace(/ {2,}/g," ").replace(/^ /,"");if(v!==nm.value)nm.value=v})})();
/* phone: digits only, max 10 (India +91 is fixed) */
(function(){var ph=$("#f-phone");if(!ph)return;ph.addEventListener("input",function(){var d=ph.value.replace(/\D/g,"");if(d.length>10)d=d.replace(/^(91|0)(?=\d{10}$)/,"").slice(0,10);ph.value=d})})();

/* theme */
function isDark(){var a=document.documentElement.getAttribute("data-theme");return a?a==="dark":!matchMedia("(prefers-color-scheme: light)").matches}
try{var sv=localStorage.getItem("mq-theme");if(sv)document.documentElement.setAttribute("data-theme",sv)}catch(e){}
function syncTheme(){$("#themeBtn").setAttribute("aria-checked",isDark()?"true":"false")}syncTheme();matchMedia("(prefers-color-scheme: light)").addEventListener("change",syncTheme);
$("#themeBtn").addEventListener("click",function(){var n=isDark()?"light":"dark";document.documentElement.setAttribute("data-theme",n);try{localStorage.setItem("mq-theme",n)}catch(e){}syncTheme()});
/* smooth nav */
var PAGES=["home","services","process","ai","stories","join","faq","contact","book","privacy","terms"],curPage=null;
function pageOf(id){if(PAGES.indexOf(id)>=0)return id;var el=document.getElementById(id);var pg=el&&el.closest(".page");return pg?pg.dataset.page:"home"}
function scrollToId(id,focus){if(id==="top")id="home";var pg=pageOf(id),changed=pg!==curPage;
  if(changed){$$(".page").forEach(function(x){x.classList.toggle("on",x.dataset.page===pg)});curPage=pg;
    $$("#menu a").forEach(function(a){var o=a.dataset.to===pg;a.classList.toggle("on",o);if(o)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")});document.body.setAttribute("data-page",pg);
    try{history.replaceState(null,"","#"+pg)}catch(e){}
    document.title=pg==="home"?"Mentique":"Mentique · "+({services:"Services",process:"How it works",ai:"AI Interview Helper",privacy:"Privacy Policy",terms:"Terms & Conditions",stories:"Success stories",join:"Who can join",faq:"FAQ",contact:"Contact",book:"Book a free demo"})[pg];
    dispatchEvent(new Event("resize"))}
  var el=PAGES.indexOf(id)>=0?null:document.getElementById(id);
  var first=el&&el.closest(".page")&&el.closest(".page").firstElementChild===el;
  if(el&&!first){var y=el.getBoundingClientRect().top+scrollY-90;scrollTo({top:y,behavior:changed||reduce?"auto":"smooth"})}else scrollTo({top:0,behavior:"auto"});
  if(focus)setTimeout(function(){$("#f-name").focus({preventScroll:true})},changed?400:0);
  $("#menu").classList.remove("open");$("#menuBtn").setAttribute("aria-expanded","false");journeyScroll()}
document.addEventListener("click",function(e){var a=e.target.closest("[data-to]");if(!a)return;e.preventDefault();scrollToId(a.dataset.to,a.dataset.focus)});
addEventListener("hashchange",function(){var h=location.hash.slice(1);if(h&&h!==curPage)scrollToId(h)});
$("#menuBtn").addEventListener("click",function(){var o=$("#menu").classList.toggle("open");this.setAttribute("aria-expanded",o?"true":"false")});
function spy(){}

/* progress + scroll */
var prog=$("#progress");
addEventListener("scroll",function(){var h=document.documentElement.scrollHeight-innerHeight;prog.style.transform="scaleX("+(h>0?scrollY/h:0)+")";spy();journeyScroll()},{passive:true});

/* cursor glow, magnetic, tilt */
if(fine&&!reduce){
  addEventListener("pointermove",function(e){
    var t=e.target.closest&&e.target.closest(".tile");
    $$(".tile.tl").forEach(function(x){if(x!==t){x.classList.remove("tl");x.style.setProperty("--rx","0deg");x.style.setProperty("--ry","0deg")}});
    if(t){var r=t.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;t.classList.add("tl");
      t.style.setProperty("--ry",((px-.5)*6).toFixed(2)+"deg");t.style.setProperty("--rx",((.5-py)*5).toFixed(2)+"deg");t.style.setProperty("--mx",px*100+"%");t.style.setProperty("--my",py*100+"%")}
  },{passive:true});
}

/* counters */
if("IntersectionObserver" in window&&!reduce){var co=new IntersectionObserver(function(es){es.forEach(function(en){if(!en.isIntersecting)return;co.unobserve(en.target);
  var b=en.target,end=+b.dataset.count,node=null;for(var i=0;i<b.childNodes.length;i++)if(b.childNodes[i].nodeType===3&&/\d/.test(b.childNodes[i].nodeValue))node=b.childNodes[i];if(!node)return;
  var t0=performance.now();(function tk(t){var k=Math.min(1,(t-t0)/1500);node.nodeValue=String(Math.round(end*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(tk)})(t0)})},{threshold:.6});
  $$("[data-count]").forEach(function(b){co.observe(b)})}

/* tracker demo */
(function(){var rows=$$("#tracker .row"),bar=$("#trackBar"),i=0;
  function paint(n){rows.forEach(function(r,k){r.classList.toggle("done",k<n);r.classList.toggle("now",k===n);r.querySelector("em").textContent=k<n?"Done":k===n?"In progress":"Pending"});bar.style.width=(n/rows.length*100)+"%"}
  paint(reduce?5:3);if(reduce)return;
  var io=new IntersectionObserver(function(e){if(e[0].isIntersecting&&!tim){i=0;paint(0);tim=setInterval(function(){i=(i+1)%(rows.length+2);paint(Math.min(i,rows.length))},1100)}else if(!e[0].isIntersecting&&tim){clearInterval(tim);tim=null}});var tim=null;io.observe($("#tracker"))})();

/* footer wordmark: scale to the exact footer width */
(function(){var w=$(".wordmark");if(!w)return;w.style.display="block";
  function fit(){w.style.fontSize="100px";var span=w.getBoundingClientRect().width;var r=document.createRange();r.selectNodeContents(w);var tw=r.getBoundingClientRect().width;if(tw>0)w.style.fontSize=(100*span/tw*.995)+"px"}
  fit();addEventListener("resize",fit);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit)})();
/* 3D demo pass */
(function(){var st=$("#demo3d"),tk=$("#ticket");if(!st)return;var flipped=false;
  if(fine&&!reduce){st.addEventListener("pointermove",function(e){var r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;st.classList.add("track");
    st.style.setProperty("--ry",((x-.5)*34).toFixed(1)+"deg");st.style.setProperty("--rx",((.5-y)*26).toFixed(1)+"deg");st.style.setProperty("--hx",(x*100).toFixed(0)+"%")});
    st.addEventListener("pointerleave",function(){st.classList.remove("track");st.style.setProperty("--rx","0deg");st.style.setProperty("--ry","0deg");st.style.setProperty("--hx","50%")})}
  else if(!reduce){var t0=performance.now();(function sway(t){var k=(t-t0)/1000;st.style.setProperty("--ry",(Math.sin(k*.8)*12).toFixed(1)+"deg");st.style.setProperty("--hx",(50+Math.sin(k*.8)*40).toFixed(0)+"%");requestAnimationFrame(sway)})(t0)}
  tk.addEventListener("click",function(){flipped=!flipped;st.classList.remove("track");st.style.setProperty("--flip",flipped?"180deg":"0deg");tk.setAttribute("aria-pressed",flipped?"true":"false")})})();
/* success stories: add real, approved testimonials here (name, role, company, quote, optional photo path) */
var STORIES=[
  // Shown as first name + last initial (e.g. "Rohit Sharma" -> "Rohit S.") with an initials avatar; photo is optional.
  // {name:"Full name", role:"Job title", company:"Company", from:"Fresher / Student / Job switcher", quote:"Their words, with permission.", photo:"", rating:5}
];
(function(){var host=$("#storyList");
  var EX=[
    {tag:"Fresher → first job",ic:"f",t:"From 100 ignored applications to interview calls",steps:["Profile check showed a generic resume sent to every role","Narrowed down to one target role with a clear roadmap","Mentique ran the job search: matched companies, applications, recruiter follow-ups","Interview guidance before each round, then offer &amp; joining support"]},
    {tag:"Professional → better role",ic:"w",t:"Five years in one role, then a planned switch",steps:["Career assessment mapped experience to higher-level roles","Resume and LinkedIn repositioned for the next level","Discreet job search while still working full-time","Offer comparison and salary negotiation before joining"]},
    {tag:"Graduate → right career",ic:"s",t:"A degree, ten opinions, and then one clear direction",steps:["Assessment of strengths, interests and goals","A personal mentor to talk the options through","Skill-gap plan for the chosen role, learned in the right order","Placement support until the first day at work"]}
  ];
  if(!STORIES.length){var one=function(i){return '<article class="tcard glass rv tph"><div class="ph"><span><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="8.5" r="4"/><path d="M4 20.5c.9-4.2 4.1-6.5 8-6.5s7.1 2.3 8 6.5"/></svg></span></div><div class="tq tnum">'+(i<9?"0":"")+(i+1)+'</div><h3>Candidate name</h3><div class="ds">Job title · Company</div><p>The candidate\'s own words about their Mentique journey will appear here once they share their story.</p><div class="ft"><span class="tph-note">Testimonial coming soon</span><span class="placed">Placed</span></div></article>'};
    host.innerHTML='<div class="tgrid">'+one(0)+one(1)+one(2)+'</div>';return}
  var esc=function(t){var d=document.createElement("div");d.textContent=t||"";return d.innerHTML};
  var shortName=function(n){var w=(n||"").trim().split(/\s+/);return w.length>1?w[0]+" "+w[w.length-1][0].toUpperCase()+".":w[0]};
  var star='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.8l2.8 5.8 6.4.9-4.6 4.5 1.1 6.3L12 17.3 6.3 20.3l1.1-6.3L2.8 9.5l6.4-.9z"/></svg>';
  host.innerHTML='<div class="tgrid">'+STORIES.map(function(x,i){var nm=shortName(x.name),ini=(x.name||"?").split(/\s+/).map(function(w){return w[0]}).join("").slice(0,2).toUpperCase(),r=Math.max(0,Math.min(5,x.rating||0)),st="";
    for(var k=0;k<5;k++)st+='<span class="'+(k<r?"":"off")+'">'+star+'</span>';
    return '<article class="tcard glass rv"><div class="ph">'+(x.photo?'<img src="'+esc(x.photo)+'" alt="'+esc(nm)+'">':'<span>'+esc(ini)+'</span>')+'</div><div class="tq tnum">'+(i<9?"0":"")+(i+1)+'</div><h3>'+esc(nm)+'</h3><div class="ds">'+esc(x.role)+(x.company?' · '+esc(x.company):'')+'</div><p>'+esc(x.quote)+'</p><div class="ft">'+(r?'<div class="stars" aria-label="'+r+' out of 5 stars">'+st+'</div>':'<span></span>')+(x.company?'<span class="placed">Placed</span>':'')+'</div></article>'}).join("")+'</div>';
})();
/* hero booking form -> WhatsApp */
(function(){var f=$("#heroForm");if(!f)return;
  function er(id,m){$("#h-"+id).closest(".fld").classList.toggle("bad",!!m);$("#he-"+id).textContent=m||""}
  ["name","phone"].forEach(function(id){$("#h-"+id).addEventListener("input",function(){er(id)})});
  f.addEventListener("submit",function(e){e.preventDefault();
    var name=$("#h-name").value.trim(),phone=$("#h-phone").value.replace(/\D/g,"").replace(/^(91|0)(?=\d{10}$)/,""),bad=false;
    if(name.length<2){er("name","Please enter your name.");bad=true}else er("name");
    if(!/^[6-9]\d{9}$/.test(phone)){er("phone","Enter a 10-digit Indian mobile number.");bad=true}else er("phone");
    if(bad){(name.length<2?$("#h-name"):$("#h-phone")).focus();return}
    var msg="Hi Mentique, I'd like to book a FREE demo lecture.\n\nName: "+name+"\nMobile: +91 "+phone+"\nI am a: "+$("#h-role").value;
    var s=$("#hsent");s.hidden=false;
    s.innerHTML='<b></b><span>Tap below to open WhatsApp with your details filled in, then press Send. If it doesn\'t open, send this to +91 99606 25674.</span><pre></pre><div class="r"><a class="btn btn-v btn-sm" target="_blank" rel="noopener">Open WhatsApp &amp; send</a><button class="btn btn-o btn-sm" type="button">Copy message</button></div>';
    s.querySelector("b").textContent="Ready, "+name.split(" ")[0]+"!";s.querySelector("pre").textContent=msg;
    s.querySelector("a").href="https://wa.me/"+WA+"?text="+encodeURIComponent(msg);
    s.querySelector("button").addEventListener("click",function(){copyText(msg,s.querySelector("pre"))})});
})();
/* custom dropdowns (native select kept for values) */
(function(){var CH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',OK='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4 4 10-10"/></svg>';
  var all=[];
  $$(".fld select").forEach(function(sel,n){
    var wrap=document.createElement("div");wrap.className="cs";sel.parentNode.insertBefore(wrap,sel);wrap.appendChild(sel);sel.classList.add("sr-sel");sel.tabIndex=-1;sel.setAttribute("aria-hidden","true");
    var bid=sel.id+"-btn",lid=sel.id+"-list";
    var btn=document.createElement("button");btn.type="button";btn.className="cs-btn";btn.id=bid;btn.setAttribute("aria-haspopup","listbox");btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-controls",lid);
    btn.innerHTML='<span class="cs-val"></span>'+CH;wrap.appendChild(btn);
    var lab=document.querySelector('label[for="'+sel.id+'"]');if(lab){lab.htmlFor=bid;lab.id=lab.id||sel.id+"-lab";btn.setAttribute("aria-labelledby",lab.id+" "+bid)}
    var ul=document.createElement("ul");ul.className="cs-list";ul.id=lid;ul.setAttribute("role","listbox");ul.tabIndex=-1;
    [].forEach.call(sel.options,function(o,i){if(o.value===""&&o.disabled)return;var li=document.createElement("li");li.setAttribute("role","option");li.id=lid+"-"+i;li.dataset.i=i;li.innerHTML="<span></span>"+OK;li.firstChild.textContent=o.text;ul.appendChild(li)});
    wrap.appendChild(ul);
    var act=0;
    function sync(){var o=sel.options[sel.selectedIndex],ph=!o||!o.value;var v=btn.querySelector(".cs-val");v.textContent=ph?"Select":o.text;v.classList.toggle("ph",ph);[].forEach.call(ul.children,function(li){li.setAttribute("aria-selected",+li.dataset.i===sel.selectedIndex?"true":"false")})}
    function preview(li){var v=btn.querySelector(".cs-val");v.textContent=li.firstChild.textContent;v.classList.remove("ph")}
    function pos(){for(var k=0;k<ul.children.length;k++)if(+ul.children[k].dataset.i===sel.selectedIndex)return k;return 0}
    function setAct(i){act=(i+ul.children.length)%ul.children.length;[].forEach.call(ul.children,function(li,k){li.classList.toggle("act",k===act)});ul.setAttribute("aria-activedescendant",ul.children[act].id);ul.children[act].scrollIntoView({block:"nearest"})}
    function open(){all.forEach(function(c){if(c!==api)c.close()});wrap.classList.add("open");btn.setAttribute("aria-expanded","true");setAct(pos());ul.focus({preventScroll:true})}
    function close(f){if(wrap.classList.contains("open"))sync();wrap.classList.remove("open");btn.setAttribute("aria-expanded","false");if(f)btn.focus({preventScroll:true})}
    function pick(i){sel.selectedIndex=i;sel.dispatchEvent(new Event("change"));sync();close(true)}
    var api={close:close};all.push(api);
    btn.addEventListener("click",function(){wrap.classList.contains("open")?close():open()});
    btn.addEventListener("keydown",function(e){if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();open()}});
    ul.addEventListener("click",function(e){var li=e.target.closest("li");if(li)pick(+li.dataset.i)});
    ul.addEventListener("mousemove",function(e){var li=e.target.closest("li");if(!li)return;var k=[].indexOf.call(ul.children,li);if(k!==act)setAct(k);preview(li)});
    ul.addEventListener("keydown",function(e){if(e.key==="ArrowDown"){e.preventDefault();setAct(act+1)}else if(e.key==="ArrowUp"){e.preventDefault();setAct(act-1)}else if(e.key==="Home"){e.preventDefault();setAct(0)}else if(e.key==="End"){e.preventDefault();setAct(-1)}else if(e.key==="Enter"||e.key===" "){e.preventDefault();pick(+ul.children[act].dataset.i)}else if(e.key==="Escape"||e.key==="Tab"){close(e.key==="Escape")}});
    sel.addEventListener("change",sync);sync();
  });
  document.addEventListener("click",function(e){if(!e.target.closest(".cs"))all.forEach(function(c){c.close()})});
})();
/* FAQ filter + search */
(function(){var tabs=$$(".ftab"),items=$$("#faqList details"),q=$("#faqQ"),cat="all";
  function run(){var t=(q.value||"").trim().toLowerCase(),n=0;items.forEach(function(d){var ok=(cat==="all"||d.dataset.cat===cat)&&(!t||d.textContent.toLowerCase().indexOf(t)>=0);d.hidden=!ok;if(ok)n++});$("#faqNone").hidden=n>0}
  tabs.forEach(function(b){b.addEventListener("click",function(){cat=b.dataset.cat;tabs.forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false")});run()})});
  q.addEventListener("input",run)})();
/* who can join */
var IC={s:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/>',f:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4 4-6.5 8-6.5s7.2 2.5 8 6.5"/>',w:'<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7"/>',t:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',c:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',n:'<circle cx="8" cy="8" r="3"/><circle cx="16" cy="8" r="3"/><path d="M2 20c.5-3.4 2.8-5.5 6-5.5 1.6 0 3 .5 4 1.4 1-.9 2.4-1.4 4-1.4 3.2 0 5.5 2.1 6 5.5"/>'};
var ROLES=[
 {k:"s",t:"Student",s:"Looking for my first job",h:"Your first job, planned properly.",sub:"You're still in college or just finishing. The earlier you start, the stronger your first offer.",p:[["Career assessment","Find the roles your degree and interests suit best."],["Skill-gap guidance","Learn what recruiters for those roles actually check."],["Resume & LinkedIn","A first resume that stands out, even without experience."],["Placement support","We apply, follow up and prepare you for each interview."]]},
 {k:"f",t:"Fresher",s:"Looking for employment",h:"From applying everywhere to getting replies.",sub:"You've graduated and applications aren't working yet. We change how you search, not just how much.",p:[["Profile check","See why applications get ignored, and fix it."],["Focused roadmap","Target the roles where you can win now."],["We run the job search","Suitable companies, applications, recruiter follow-ups."],["Interview guidance","Prepare for every round until the offer comes."]]},
 {k:"w",t:"Working professional",s:"Looking for a job change",h:"A better job, not just a different one.",sub:"You have experience, but growth has stopped. Switch to a role and salary that match your worth.",p:[["Career assessment","Map your experience to better-paying roles."],["Profile repositioning","Resume and LinkedIn rewritten for the next level."],["Discreet job search","We apply to openings while you keep working."],["Offer negotiation","Compare and negotiate, aiming for up to a 300% hike."]]},
 {k:"t",t:"Role or tech switcher",s:"Moving to a new role or technology",h:"Switch fields without starting from zero.",sub:"You want a new role or technology. We show how your existing skills carry over.",p:[["Transferable skills","What you already have that the new role needs."],["Skill-gap roadmap","Learn only the missing pieces, in the right order."],["Projects & profile","Present yourself as a fit for the new field."],["Placement support","Applications and interview guidance for the new role."]]},
 {k:"c",t:"Confused about direction",s:"Not sure which career to pick",h:"One clear direction instead of ten opinions.",sub:"Everyone tells you something different. We look at you, not at trends, and help you choose.",p:[["Career assessment","Strengths, interests and goals, measured properly."],["A personal mentor","Talk options through with someone who knows hiring."],["Your roadmap","One target role and a step-by-step plan to reach it."],["Confidence to commit","Start moving, with support at every step."]]},
 {k:"n",t:"Need full support",s:"Help with the whole job search",h:"We handle the job search, end to end.",sub:"You want a team doing this with you. That's exactly what the placement program is.",p:[["Assessment & roadmap","Know where you're heading from week one."],["Resume, LinkedIn, projects","Your full profile, improved."],["Complete job search","We find jobs, apply, talk to recruiters, track everything."],["Until joining day","Offer guidance and support until you've joined."]]}];
var pick=0;
function renderRoles(){
  $("#roles").innerHTML=ROLES.map(function(r,i){return '<button type="button" class="role" data-role="'+i+'" aria-pressed="'+(i===pick)+'"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+IC[r.k]+'</svg></span><span style="min-width:0"><b>'+r.t+'</b><small>'+r.s+'</small></span><span class="ar">→</span></button>'}).join("");
  var r=ROLES[pick];
  $("#pathOut").innerHTML='<span class="label">Your Mentique path</span><h3 class="j-anim">'+r.h+'</h3><p class="sub">'+r.sub+'</p><ol>'+r.p.map(function(x){return"<li><div><b>"+x[0]+"</b><span>"+x[1]+"</span></div></li>"}).join("")+'</ol><a class="btn btn-w" href="#book" data-to="book" data-focus="1" data-prefill="'+pick+'">Book my free demo →</a>';
}
document.addEventListener("click",function(e){var b=e.target.closest("[data-role]");if(b){pick=+b.dataset.role;renderRoles();if(innerWidth<960)$("#pathOut").scrollIntoView({behavior:reduce?"auto":"smooth",block:"nearest"})}
  var p=e.target.closest("[data-prefill]");if(p){$("#f-role").selectedIndex=+p.dataset.prefill+1;$("#f-role").dispatchEvent(new Event("change"))}},true);
renderRoles();

/* booking form -> backend
   FORM_ENDPOINT: your backend URL that accepts a JSON POST with:
   name, mobile, profile, interested_in, best_time, note, page, submitted_at */
var FORM_ENDPOINT=(window.MENTIQUE_API_BASE?String(window.MENTIQUE_API_BASE).replace(/\/$/,"")+"/lead":"");
function setErr(id,m){$("#f-"+id).closest(".fld").classList.toggle("bad",!!m);$("#e-"+id).textContent=m||""}
$("#bookForm").addEventListener("submit",function(e){e.preventDefault();
  var name=$("#f-name").value.trim(),phone=$("#f-phone").value.replace(/\D/g,"").replace(/^(91|0)(?=\d{10}$)/,""),email=$("#f-email").value.trim(),bad=false;
  if(name.length<2){setErr("name","Please enter your name.");bad=true}else if(!/^[\p{L}\p{M} ]+$/u.test(name)){setErr("name","Use letters and spaces only.");bad=true}else setErr("name");
  if(!/^[6-9]\d{9}$/.test(phone)){setErr("phone","Enter a 10-digit Indian mobile number.");bad=true}else setErr("phone");
  if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)){setErr("email","Enter a valid email address.");bad=true}else setErr("email");
  if(!$("#f-role").value){setErr("role","Please choose an option.");bad=true}else setErr("role");
  setErr("want");
  if(bad){var fb=document.querySelector("#bookForm .fld.bad");if(fb){var fi=fb.querySelector("input,.cs-btn");if(fi)fi.focus()}return}
  var time=(document.querySelector('input[name="time"]:checked')||{}).value||"Any time",note=$("#f-msg").value.trim();
  var msg="Hi Mentique, I'd like to book a FREE demo lecture.\n\nName: "+name+"\nMobile: +91 "+phone+"\nEmail: "+email+"\nI am a: "+$("#f-role").value+"\nInterested in: "+($("#f-want").value||"Not sure yet")+"\nBest time to call: "+time+(note?"\nNote: "+note:"");
  var data={name:name,mobile:"+91"+phone,email:email,profile:$("#f-role").value,interested_in:$("#f-want").value||"Not sure yet",best_time:time,note:note,page:location.href,submitted_at:new Date().toISOString()};
  var form=this,btn=form.querySelector('button[type="submit"]');btn.disabled=true;
  function done(){form.reset();["#f-role","#f-want"].forEach(function(id){$(id).selectedIndex=0;$(id).dispatchEvent(new Event("change"))});btn.disabled=false;toast("Thank you, "+name.split(" ")[0]+"! We'll contact you soon.")}
  if(!FORM_ENDPOINT){console.info("[Mentique] Booking form data (set FORM_ENDPOINT to send it to your backend):",data);done();return}
  fetch(FORM_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)})
    .then(function(r){if(!r.ok)throw new Error(r.status);done()})
    .catch(function(){btn.disabled=false;toast("Couldn't submit right now. Please try again.")});});
["name","phone","email"].forEach(function(id){$("#f-"+id).addEventListener("input",function(){setErr(id)})});

/* journey data + UI */
var STEPS=[
 {n:"Career assessment",b:"We start with you: education, work history, skills, strengths, goals and interests, to find the direction that suits you.",o:["A clear picture of your strengths and gaps","The career direction that fits you","An honest answer to “where do I start?”"]},
 {n:"Personalized roadmap",b:"We turn the assessment into a step-by-step plan for your target role, so you always know what to do next.",o:["Your target role, written down","A plan with milestones","A timeline to become job-ready"]},
 {n:"Skill development & guidance",b:"We identify the skills that matter for your role and the order to learn them, and rebuild your resume, LinkedIn and projects.",o:["Prioritized skill-gap guidance","An improved resume and LinkedIn","Projects presented the way recruiters like"]},
 {n:"Job search & interviews",b:"We find suitable companies, apply, talk to recruiters, follow up and track every interview, and guide you before each round.",o:["Applications to relevant openings","Recruiter follow-ups and tracking","Interview guidance before every round"]},
 {n:"Offer & joining",b:"When offers arrive we help you understand them, negotiate better and choose well, and we stay with you until you've joined.",o:["Help comparing and negotiating offers","Guidance through joining formalities","Support until your first day"]}];
var jStep=-1,jP=0;
$("#jRail").innerHTML=STEPS.map(function(s,i){return '<button type="button" data-j="'+i+'"><span>'+s.n+'</span><i></i></button>'}).join("");
function setStep(i){if(i===jStep)return;jStep=i;var s=STEPS[i];
  $("#jCard").innerHTML='<div class="j-anim"><span class="label">Step '+(i+1)+' of 5</span><div class="j-num">0'+(i+1)+'</div><h3>'+s.n+'</h3><p>'+s.b+'</p><ul>'+s.o.map(function(x){return"<li>"+x+"</li>"}).join("")+'</ul></div>';
  $$("#jRail button").forEach(function(b){b.classList.toggle("on",+b.dataset.j===i)})}
setStep(0);
function journeyScroll(){var sec=$("#journey");if(!sec||!sec.offsetParent)return;var r=sec.getBoundingClientRect(),span=sec.offsetHeight-innerHeight;jP=Math.max(0,Math.min(1,-r.top/span));setStep(Math.min(4,Math.floor(jP*5*.999+.0001)))}
document.addEventListener("click",function(e){var b=e.target.closest("[data-j]");if(!b)return;var sec=$("#journey"),span=sec.offsetHeight-innerHeight;scrollTo({top:sec.offsetTop+span*((+b.dataset.j+.5)/5),behavior:reduce?"auto":"smooth"})});

scrollToId((location.hash||"#home").slice(1)||"home");spy();
/* ================= 3D ================= */
if(!window.THREE)return;
function makeRenderer(host){try{var r=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"high-performance"});r.setPixelRatio(Math.min(2,devicePixelRatio||1));host.appendChild(r.domElement);return r}catch(e){return null}}
function sizer(host,r,cam){function s(){var b=host.getBoundingClientRect();r.setSize(Math.max(1,b.width),Math.max(1,b.height),false);cam.aspect=Math.max(1,b.width)/Math.max(1,b.height);cam.updateProjectionMatrix()}s();if(window.ResizeObserver)new ResizeObserver(s).observe(host);else addEventListener("resize",s)}
function loop(host,draw){var on=false,vis=true,last=performance.now();function f(t){if(!on)return;requestAnimationFrame(f);var dt=Math.min(.05,(t-last)/1000);last=t;draw(t/1000,dt)}
  function upd(){var s=vis&&!document.hidden;if(s&&!on){on=true;last=performance.now();requestAnimationFrame(f)}else if(!s)on=false}
  if("IntersectionObserver" in window)new IntersectionObserver(function(e){vis=e[0].isIntersecting;upd()}).observe(host);document.addEventListener("visibilitychange",upd);upd()}

var NOISE="vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}vec4 mod289(vec4 x){return x-floor(x*(1./289.))*289.;}vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-.85373472095314*r;}"+
"float snoise(vec3 v){const vec2 C=vec2(1./6.,1./3.);const vec4 D=vec4(0.,.5,1.,2.);vec3 i=floor(v+dot(v,C.yyy));vec3 x0=v-i+dot(i,C.xxx);vec3 g=step(x0.yzx,x0.xyz);vec3 l=1.-g;vec3 i1=min(g.xyz,l.zxy);vec3 i2=max(g.xyz,l.zxy);vec3 x1=x0-i1+C.xxx;vec3 x2=x0-i2+C.yyy;vec3 x3=x0-D.yyy;i=mod289(i);"+
"vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));float n_=.142857142857;vec3 ns=n_*D.wyz-D.xzx;vec4 j=p-49.*floor(p*ns.z*ns.z);vec4 x_=floor(j*ns.z);vec4 y_=floor(j-7.*x_);vec4 x=x_*ns.x+ns.yyyy;vec4 y=y_*ns.x+ns.yyyy;vec4 h=1.-abs(x)-abs(y);"+
"vec4 b0=vec4(x.xy,y.xy);vec4 b1=vec4(x.zw,y.zw);vec4 s0=floor(b0)*2.+1.;vec4 s1=floor(b1)*2.+1.;vec4 sh=-step(h,vec4(0.));vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;vec3 p0=vec3(a0.xy,h.x);vec3 p1=vec3(a0.zw,h.y);vec3 p2=vec3(a1.xy,h.z);vec3 p3=vec3(a1.zw,h.w);"+
"vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.);m=m*m;return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));}";

/* ---- hero: career staircase (confusion -> offer) ---- */
(function(){
  var host=$("#heroGL"),r=makeRenderer(host);if(!r)return;
  var scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,1,.1,100);sizer(host,r,cam);
  function C(h){return new THREE.Color(h)}
  scene.add(new THREE.HemisphereLight(0xffffff,0x6a50c0,.75));
  var dl=new THREE.DirectionalLight(0xffffff,1.05);dl.position.set(-4,7,6);scene.add(dl);
  var fl=new THREE.DirectionalLight(0xf0a8ff,.45);fl.position.set(5,2,-3);scene.add(fl);

  var rig=new THREE.Group();scene.add(rig);var spin=new THREE.Group();rig.add(spin);
  function rr(w,h,rad){var s=new THREE.Shape(),x=-w/2,y=-h/2;s.moveTo(x+rad,y);s.lineTo(x+w-rad,y);s.quadraticCurveTo(x+w,y,x+w,y+rad);s.lineTo(x+w,y+h-rad);s.quadraticCurveTo(x+w,y+h,x+w-rad,y+h);s.lineTo(x+rad,y+h);s.quadraticCurveTo(x,y+h,x,y+h-rad);s.lineTo(x,y+rad);s.quadraticCurveTo(x,y,x+rad,y);return s}
  function tex(draw,w,h){var c=document.createElement("canvas");c.width=w;c.height=h;draw(c.getContext("2d"),w,h);var t=new THREE.CanvasTexture(c);t.anisotropy=4;return t}

  /* soft floor glow */
  var floorTx=tex(function(x,w,h){var g=x.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);g.addColorStop(0,"rgba(255,255,255,.9)");g.addColorStop(.55,"rgba(255,255,255,.25)");g.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=g;x.fillRect(0,0,w,h)},256,256);
  var floorM=new THREE.MeshBasicMaterial({map:floorTx,color:0x7b4cff,transparent:true,opacity:.55,depthWrite:false});
  var floor=new THREE.Mesh(new THREE.PlaneGeometry(8,5),floorM);floor.rotation.x=-Math.PI/2;floor.position.y=-.01;spin.add(floor);
  var ringM=new THREE.MeshBasicMaterial({color:0xb79cff,transparent:true,opacity:.35});
  var ring=new THREE.Mesh(new THREE.RingGeometry(2.75,2.77,160),ringM);ring.rotation.x=-Math.PI/2;spin.add(ring);

  /* five steps, each taller: a staircase that is also a growth chart */
  var N=5,W=.78,D=1.05,GAP=.92,steps=[],tops=[],stepM=[];
  var cols=[0xe3d9ff,0xc9b6ff,0xab8dff,0x9068ff,0x7b4cff];
  for(var i=0;i<N;i++){
    var h=.42+i*.34,x=(i-2)*GAP;
    var g=new THREE.ExtrudeGeometry(rr(W,h,.09),{depth:D,bevelEnabled:true,bevelThickness:.04,bevelSize:.04,bevelSegments:4,curveSegments:8});g.translate(0,h/2,-D/2);
    var m=new THREE.MeshPhysicalMaterial({color:C(cols[i]),roughness:.28,clearcoat:1,clearcoatRoughness:.15,emissive:C(0x2a0f90),emissiveIntensity:.08});stepM.push(m);
    var mesh=new THREE.Mesh(g,m);mesh.position.x=x;spin.add(mesh);steps.push(mesh);tops.push(new THREE.Vector3(x,h+.04,0));
    /* big number on the front face */
    var nt=tex((function(k){return function(c,w,hh){c.clearRect(0,0,w,hh);c.font='700 150px "Geist",system-ui,sans-serif';c.textAlign="center";c.textBaseline="middle";c.fillStyle=k<2?"rgba(123,76,255,.85)":"rgba(255,255,255,.95)";c.fillText("0"+(k+1),w/2,hh/2+8)}})(i),256,192);
    var np=new THREE.Mesh(new THREE.PlaneGeometry(.46,.345),new THREE.MeshBasicMaterial({map:nt,transparent:true,depthWrite:false}));np.position.set(x,Math.min(h-.26,.3+i*.05),D/2+.045);spin.add(np);
  }
  /* gold cap on the last step */
  var gold=new THREE.MeshPhysicalMaterial({color:C(0xffc65c),roughness:.25,metalness:.35,clearcoat:1,emissive:C(0x7a4a00),emissiveIntensity:.25});

  /* icons on each step (back half of the top) */
  var lav=new THREE.MeshPhysicalMaterial({color:C(0xffffff),roughness:.2,clearcoat:1,emissive:C(0x6a50c0),emissiveIntensity:.12});
  var vio=new THREE.MeshPhysicalMaterial({color:C(0x5b2ee0),roughness:.25,clearcoat:1});
  var icons=[];function slot(k){var g=new THREE.Group();g.position.copy(tops[k]);g.position.z=-.24;spin.add(g);icons.push(g);return g}
  /* 01 assessment: magnifier */
  var mag=new THREE.Group();mag.position.y=.24;slot(0).add(mag);
  mag.add(new THREE.Mesh(new THREE.TorusGeometry(.14,.035,14,48),vio));
  mag.add(new THREE.Mesh(new THREE.CircleGeometry(.13,32),new THREE.MeshBasicMaterial({color:0xcbe9ff,transparent:true,opacity:.45,side:THREE.DoubleSide})));
  var hd=new THREE.Mesh(new THREE.CylinderGeometry(.03,.036,.2,12),vio);hd.position.set(.15,-.15,0);hd.rotation.z=Math.PI/4;mag.add(hd);
  /* 02 roadmap: flag */
  var fg=slot(1);var pole=new THREE.Mesh(new THREE.CylinderGeometry(.014,.014,.5,8),vio);pole.position.set(-.08,.25,0);fg.add(pole);
  var flag=new THREE.Mesh(new THREE.PlaneGeometry(.24,.15,10,1),new THREE.MeshPhysicalMaterial({color:C(0xf07ad8),roughness:.4,side:THREE.DoubleSide}));flag.position.set(.04,.42,0);fg.add(flag);var fBase=flag.geometry.attributes.position.array.slice();
  var base=new THREE.Mesh(new THREE.CylinderGeometry(.07,.08,.04,20),vio);base.position.set(-.08,.02,0);fg.add(base);
  /* 03 skills: rising bars */
  var bars=[];var bg=slot(2);[.16,.26,.38].forEach(function(hh,k){var b=new THREE.Mesh(new THREE.BoxGeometry(.085,1,.085),k==2?gold:vio);b.position.x=-.11+k*.11;b.userData.h=hh;bg.add(b);bars.push(b)});
  /* 04 interviews: two people facing, like the logo */
  var ig=slot(3),fig=[];[-1,1].forEach(function(s){var f=new THREE.Group();f.position.x=s*.13;
    var body=new THREE.Mesh(new THREE.CylinderGeometry(.05,.1,.22,20),s<0?vio:lav);body.position.y=.11;f.add(body);
    var head=new THREE.Mesh(new THREE.SphereGeometry(.065,24,16),s<0?vio:lav);head.position.y=.29;f.add(head);ig.add(f);fig.push(f)});
  /* 05 offer: briefcase + star */
  var og=slot(4);var bc=new THREE.Group();bc.position.y=.14;og.add(bc);
  bc.add(new THREE.Mesh(new THREE.BoxGeometry(.34,.22,.13),gold));
  var dark5=new THREE.MeshStandardMaterial({color:C(0x8a5a00),roughness:.4});
  var hdl=new THREE.Mesh(new THREE.TorusGeometry(.06,.015,8,24,Math.PI),dark5);hdl.position.y=.11;bc.add(hdl);
  bc.add(new THREE.Mesh(new THREE.BoxGeometry(.345,.026,.135),dark5));
  var sh=new THREE.Shape();for(var s5=0;s5<10;s5++){var ra=s5%2?.05:.11,aa=s5/10*Math.PI*2+Math.PI/2;s5?sh.lineTo(Math.cos(aa)*ra,Math.sin(aa)*ra):sh.moveTo(Math.cos(aa)*ra,Math.sin(aa)*ra)}
  var star=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.035,bevelEnabled:false}),gold);star.position.y=.5;og.add(star);
  icons.forEach(function(g){g.visible=false});og.visible=true;bc.visible=false;star.position.y=.32;star.scale.setScalar(1.5);
  ring.visible=false;

  /* the candidate: a little figure that climbs */
  var who=new THREE.Group();spin.add(who);
  var wm=new THREE.MeshPhysicalMaterial({color:C(0xffb44c),roughness:.25,clearcoat:1,emissive:C(0x7a3a00),emissiveIntensity:.25});
  var wb=new THREE.Mesh(new THREE.CylinderGeometry(.06,.115,.26,22),wm);wb.position.y=.13;who.add(wb);
  var wh=new THREE.Mesh(new THREE.SphereGeometry(.075,24,16),wm);wh.position.y=.34;who.add(wh);
  var qTx=tex(function(c,w,h){c.font='700 110px "Geist",system-ui,sans-serif';c.textAlign="center";c.textBaseline="middle";c.fillStyle="#9b8fb8";c.fillText("?",w/2,h/2+6)},128,128);
  var qm=new THREE.Sprite(new THREE.SpriteMaterial({map:qTx,transparent:true,depthWrite:false}));qm.scale.set(.28,.28,1);qm.position.y=.62;who.add(qm);
  var START=new THREE.Vector3(-2*GAP-.72,0,.12);
  /* confetti */
  var CN=90,cpos=new Float32Array(CN*3),cvel=[],cg=new THREE.BufferGeometry();cg.setAttribute("position",new THREE.BufferAttribute(cpos,3));
  var ccol=new Float32Array(CN*3),pal=[0xffc65c,0xf0a8ff,0x9b74ff,0x5cc3ff,0xffffff];for(i=0;i<CN;i++){var cc=C(pal[i%5]);ccol.set([cc.r,cc.g,cc.b],i*3);cvel.push(new THREE.Vector3())}
  cg.setAttribute("color",new THREE.BufferAttribute(ccol,3));
  var confM=new THREE.PointsMaterial({size:.06,vertexColors:true,transparent:true,opacity:0,depthWrite:false});spin.add(new THREE.Points(cg,confM));var confT=-1;
  function burst(){var o=tops[N-1];for(var k=0;k<CN;k++){cpos.set([o.x,o.y+.5,o.z],k*3);var a=Math.random()*6.283,sp=.5+Math.random()*1;cvel[k].set(Math.cos(a)*sp*.7,1.3+Math.random()*1.4,Math.sin(a)*sp*.7)}confT=0}

  /* HTML labels */
  var LBL=[["?","Career confusion","Confusion"],["01","Career assessment","Assessment"],["02","Personalized roadmap","Roadmap"],["03","Skill development","Skills"],["04","Job search &amp; interviews","Interviews"],["05","Offer &amp; joining","Offer"]];
  var lay=document.createElement("div");lay.className="hz-lbls";host.appendChild(lay);
  var tags=LBL.map(function(l,k){var b=document.createElement("button");b.type="button";b.tabIndex=-1;b.className="hz-lbl"+(k==0?" q":k==N?" win":"");b.setAttribute("data-to","process");b.innerHTML="<i>"+l[0]+"</i><span class=\"lf\">"+l[1]+"</span><span class=\"ls\">"+l[2]+"</span>";lay.appendChild(b);return b});
  lay.style.display="none";
  var INFO=[["Feeling stuck?","Here's how Mentique gets you hired"],["Career assessment","Find the role that truly fits you"],["Personalized roadmap","A clear plan, step by step"],["Skill development","Close the gaps employers look for"],["Job search &amp; interviews","Applications, mock interviews, referrals"],["Offer &amp; joining","Accept the offer and start your new job"]];
  var card=document.createElement("a");card.className="hz-card";card.href="#process";card.setAttribute("data-to","process");card.tabIndex=-1;
  card.innerHTML='<span class="hz-k">STEP <b>00</b> / 05</span><span class="hz-t"></span><span class="hz-d"></span><span class="hz-bar"><i></i><i></i><i></i><i></i><i></i></span>';host.appendChild(card);
  var cK=card.querySelector(".hz-k b"),cT=card.querySelector(".hz-t"),cD=card.querySelector(".hz-d"),cB=card.querySelectorAll(".hz-bar i"),shown=-9;
  function showInfo(k){if(k===shown)return;shown=k;card.classList.remove("swap");void card.offsetWidth;card.classList.add("swap");cK.textContent=k?"0"+k:"00";cT.innerHTML=INFO[k][0];cD.textContent=INFO[k][1].replace("&amp;","&");card.classList.toggle("win",k===5);for(var j=0;j<5;j++)cB[j].className=j<k?"on":""}

  var dark=null;function theme(){var d=isDark();if(d===dark)return;dark=d;floorM.opacity=d?.55:.3;ringM.color.set(d?0xb79cff:0x7b4cff);ringM.opacity=d?.35:.25;
    stepM.forEach(function(m){m.emissiveIntensity=d?.1:.02})}

  /* drag to turn (springs back), pointer parallax */
  var m={x:0,y:0,tx:0,ty:0},rotY=0,drag=null;
  addEventListener("pointermove",function(e){m.tx=e.clientX/innerWidth*2-1;m.ty=e.clientY/innerHeight*2-1;if(drag!==null){rotY=Math.max(-.9,Math.min(.9,rotY+(e.clientX-drag)*.006));drag=e.clientX}},{passive:true});
  host.style.pointerEvents="auto";host.style.touchAction="pan-y";
  host.addEventListener("pointerdown",function(e){if(e.target.closest(".hz-lbl"))return;drag=e.clientX;host.classList.add("grab")});
  addEventListener("pointerup",function(){drag=null;host.classList.remove("grab")});

  /* timeline: stand at start, hop up each step, celebrate */
  var HOP=.75,DW=1.15,SEG=HOP+DW,END=2.6,CYC=DW+SEG*N+END;
  function posAt(k){return k<0?START:tops[k]}
  var last=-2,v3=new THREE.Vector3(),t0=null;
  loop(host,function(t,dt){
    theme();if(t0===null)t0=t;
    var tt=reduce?CYC-1:(t-t0)%CYC,at,from=-1,to=-1,f=0;
    if(tt<DW)at=-1;else{var q=tt-DW,k=Math.floor(q/SEG);if(k>=N){at=N-1}else{var w=q-k*SEG;if(w<HOP){from=k-1;to=k;f=w/HOP;at=null}else at=k}}
    var reached;
    if(at===null){var A=posAt(from),B=posAt(to),e=f<.5?2*f*f:1-Math.pow(-2*f+2,2)/2;who.position.lerpVectors(A,B,e);who.position.z=.12;who.position.y+=Math.sin(f*Math.PI)*.45;who.scale.set(1,1+Math.sin(f*Math.PI)*.08,1);reached=from}
    else{var P=posAt(at);who.position.set(P.x,P.y,.12);var sq=Math.max(0,1-(tt%SEG)/.25);who.scale.set(1+sq*.08,1-sq*.1,1+sq*.08);reached=at}
    if(at!==null&&at!==last){last=at}
    who.rotation.y=Math.sin(t*1.5)*.25;
    qm.visible=reached<0;qm.position.y=.62+Math.sin(t*3)*.03;
    var s;if(at!==null)showInfo(at+1);
    for(s=0;s<N;s++){var tgt=at===s?.35:reached>=s?.14:(dark?.1:.02);stepM[s].emissiveIntensity+=(tgt-stepM[s].emissiveIntensity)*.1}
    mag.rotation.y=Math.sin(t*1.2)*.6;mag.position.x=at===0?Math.sin(t*4)*.04:0;
    var fa=flag.geometry.attributes.position.array;for(var fi=0;fi<fa.length;fi+=3){var fx=fBase[fi]+.12;fa[fi+2]=Math.sin(fx*20-t*6)*fx*.2}flag.geometry.attributes.position.needsUpdate=true;
    bars.forEach(function(b){var hh=reached>=2?b.userData.h:b.userData.h*.35;var cur=b.scale.y+(hh-b.scale.y)*.07;b.scale.y=Math.max(.01,cur);b.position.y=cur/2});
    var lean=reached>=3?.25:0;fig[0].rotation.z+=(-lean-fig[0].rotation.z)*.08;fig[1].rotation.z+=(lean-fig[1].rotation.z)*.08;
    bc.rotation.y=t*.5;star.rotation.y=t*1.6;star.position.y=.5+Math.sin(t*2)*.03;
    if(confT>=0){confT+=dt;for(var c2=0;c2<CN;c2++){cvel[c2].y-=2.6*dt;cpos[c2*3]+=cvel[c2].x*dt;cpos[c2*3+1]+=cvel[c2].y*dt;cpos[c2*3+2]+=cvel[c2].z*dt}cg.attributes.position.needsUpdate=true;confM.opacity=Math.max(0,1-confT/2.3);if(confT>2.5)confT=-1}
    m.x+=(m.tx-m.x)*.05;m.y+=(m.ty-m.y)*.05;if(drag===null)rotY*=.95;
    spin.rotation.y=-.32+rotY+m.x*.12+(reduce?0:Math.sin(t*.25)*.05);
    var narrow=host.clientWidth<1000||getComputedStyle(host).position!=="absolute";rig.position.x=narrow?.05:Math.min(2.45,cam.aspect*1.22);rig.position.y=(narrow?-1.05:-.95)+Math.sin(t*.8)*.04;rig.scale.setScalar(narrow?Math.min(.9,cam.aspect*.92):.74);
    cam.position.set(m.x*.35,3.1-m.y*.25,narrow?9.6:9.4);cam.lookAt(narrow?0:0,.15,0);
    r.render(scene,cam);
    var bx=host.getBoundingClientRect(),W2=bx.width,H2=bx.height;
    if(!narrow){v3.set(tops[0].x-.3,tops[N-1].y+1.15,0);spin.localToWorld(v3);v3.project(cam);card.style.left=((v3.x*.5+.5)*W2).toFixed(0)+"px";card.style.top=((-v3.y*.5+.5)*H2).toFixed(0)+"px"}else{card.style.left="";card.style.top=""}
  });
})();

/* ---- journey: fly along the career path ---- */
(function(){
  var host=$("#journeyGL"),r=makeRenderer(host);if(!r)return;
  var scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x07050f,.045);var lastDark=null;
  var cam=new THREE.PerspectiveCamera(60,1,.1,200);sizer(host,r,cam);
  var pts=[[0,0,6],[0,0,0],[2.6,1.2,-9],[-2.8,-1,-18],[2.4,.6,-27],[-2.2,1.3,-36],[0,0,-45],[0,0,-52]].map(function(p){return new THREE.Vector3(p[0],p[1],p[2])});
  var curve=new THREE.CatmullRomCurve3(pts,false,"catmullrom",.5);
  var coreM=new THREE.MeshBasicMaterial({color:0xe9e0ff});var core=new THREE.Mesh(new THREE.TubeGeometry(curve,600,.035,10,false),coreM);scene.add(core);
  var haloM=new THREE.MeshBasicMaterial({color:0x8b5cf6,transparent:true,opacity:.18,blending:THREE.AdditiveBlending,depthWrite:false});var halo=new THREE.Mesh(new THREE.TubeGeometry(curve,600,.16,12,false),haloM);scene.add(halo);
  // milestones
  var US=[.2,.37,.54,.71,.88],gates=[];
  function numTex(n){var c=document.createElement("canvas");c.width=c.height=256;var x=c.getContext("2d");x.fillStyle="rgba(0,0,0,0)";x.fillRect(0,0,256,256);
    x.font='700 140px "Geist",system-ui,sans-serif';x.textAlign="center";x.textBaseline="middle";var g=x.createLinearGradient(40,0,216,0);g.addColorStop(0,"#b79cff");g.addColorStop(.5,"#f0a8ff");g.addColorStop(1,"#7cc8ff");x.fillStyle=g;x.fillText("0"+n,128,136);return new THREE.CanvasTexture(c)}
  US.forEach(function(u,i){var p=curve.getPointAt(u),tg=curve.getTangentAt(u);var g=new THREE.Group();g.position.copy(p);g.lookAt(p.clone().add(tg));scene.add(g);
    var ring=new THREE.Mesh(new THREE.TorusGeometry(1.5,.035,12,120),new THREE.MeshBasicMaterial({color:0xb79cff}));g.add(ring);
    var ring2=new THREE.Mesh(new THREE.TorusGeometry(1.75,.012,8,120),new THREE.MeshBasicMaterial({color:0xf0a8ff,transparent:true,opacity:.5}));g.add(ring2);
    var glow=new THREE.Mesh(new THREE.RingGeometry(1.3,2.2,64),new THREE.MeshBasicMaterial({color:0x8b5cf6,transparent:true,opacity:.12,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));g.add(glow);
    var sp=new THREE.Sprite(new THREE.SpriteMaterial({map:numTex(i+1),transparent:true,depthWrite:false}));sp.scale.set(1.3,1.3,1);sp.position.set(i%2?-2.4:2.4,1.4,0);g.add(sp);
    gates.push({g:g,ring:ring,ring2:ring2,glow:glow})});
  // floating geometry along the path
  var shapes=[],geos=[new THREE.IcosahedronGeometry(.3,0),new THREE.OctahedronGeometry(.3),new THREE.TorusGeometry(.25,.08,10,30),new THREE.BoxGeometry(.4,.4,.4)];
  var smat=new THREE.MeshStandardMaterial({color:0x6a3ce6,roughness:.3,metalness:.4,emissive:0x2a0f90,emissiveIntensity:.4,flatShading:true});
  scene.add(new THREE.HemisphereLight(0xcbb8ff,0x07050f,1.1));var jl=new THREE.PointLight(0xf0a8ff,2,20);scene.add(jl);
  for(var i=0;i<46;i++){var u=Math.random(),p=curve.getPointAt(u),off=new THREE.Vector3((Math.random()-.5)*14,(Math.random()-.5)*8,(Math.random()-.5)*4);
    if(Math.abs(off.x)<2.2)off.x+=off.x<0?-2.2:2.2;var m=new THREE.Mesh(geos[i%4],smat);m.position.copy(p).add(off);m.userData.s=Math.random()*.6+.2;m.scale.setScalar(.6+Math.random()*1.2);scene.add(m);shapes.push(m)}
  // stars
  var SN=1600,sg=new THREE.BufferGeometry(),sp_=new Float32Array(SN*3);for(i=0;i<SN;i++)sp_.set([(Math.random()-.5)*60,(Math.random()-.5)*40,10-Math.random()*70],i*3);
  sg.setAttribute("position",new THREE.BufferAttribute(sp_,3));var starM=new THREE.PointsMaterial({color:0xd8ccff,size:.06,transparent:true,opacity:.8,depthWrite:false});scene.add(new THREE.Points(sg,starM));
  // pulses travelling along the path
  var PN=24,pg=new THREE.BufferGeometry(),pa=new Float32Array(PN*3);pg.setAttribute("position",new THREE.BufferAttribute(pa,3));
  var pulseM=new THREE.PointsMaterial({color:0xffffff,size:.16,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false});scene.add(new THREE.Points(pg,pulseM));
  var cp=0,mx=0,my=0,tmx=0,tmy=0,tv=new THREE.Vector3(),la=new THREE.Vector3();
  addEventListener("pointermove",function(e){tmx=e.clientX/innerWidth*2-1;tmy=e.clientY/innerHeight*2-1},{passive:true});
  loop(host,function(t,dt){
    var dk=isDark();if(dk!==lastDark){lastDark=dk;var bg=dk?0x07050f:0xf1ecff;r.setClearColor(bg,1);scene.fog.color.setHex(bg);coreM.color.setHex(dk?0xe9e0ff:0x6c3be0);haloM.blending=dk?THREE.AdditiveBlending:THREE.NormalBlending;haloM.opacity=dk?.18:.14;haloM.needsUpdate=true;starM.color.setHex(dk?0xd8ccff:0x8a6be8);pulseM.color.setHex(dk?0xffffff:0x6c3be0);pulseM.blending=dk?THREE.AdditiveBlending:THREE.NormalBlending;pulseM.needsUpdate=true;gates.forEach(function(G){G.glow.material.blending=dk?THREE.AdditiveBlending:THREE.NormalBlending;G.glow.material.needsUpdate=true;G.ring.material.color.setHex(dk?0xb79cff:0x7c4dff);G.ring2.material.color.setHex(dk?0xf0a8ff:0xc04ad6)})}
    cp+=(jP-cp)*(reduce?1:.08);mx+=(tmx-mx)*.04;my+=(tmy-my)*.04;
    var u=.02+cp*.86;curve.getPointAt(u,tv);la.copy(curve.getPointAt(Math.min(1,u+.035)));
    cam.position.set(tv.x+mx*.6+(innerWidth>860?-1.1:0),tv.y+.35-my*.4,tv.z);cam.lookAt(la.x+(innerWidth>860?-1.1:0)*.4,la.y,la.z);
    jl.position.copy(la);
    gates.forEach(function(G,i){var near=Math.max(0,1-Math.abs(u-US[i])*9);G.ring.rotation.z=t*.4*(i%2?1:-1);G.ring2.rotation.z=-t*.25;G.glow.material.opacity=.08+near*.3;G.ring.scale.setScalar(1+near*.08)});
    shapes.forEach(function(s,i){s.rotation.x+=dt*s.userData.s;s.rotation.y+=dt*s.userData.s*.7});
    for(var k=0;k<PN;k++){curve.getPointAt(((t*.035+k/PN)%1),tv);pa.set([tv.x,tv.y,tv.z],k*3)}pg.attributes.position.needsUpdate=true;
    r.render(scene,cam)});
})();
})();
