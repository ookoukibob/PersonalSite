(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const layer = $("#window-layer");
  const taskApps = $("#task-apps");
  const startMenu = $("#start-menu");
  const startButton = $("#start-button");
  const contextMenu = $("#context-menu");
  const toast = $("#desktop-toast");
  let zIndex = 20;
  let activeWindow = null;
  let toastTimer;

  const projectData = [
    {name:"TextDeck",type:"DESKTOP + EMBEDDED",desc:"A Windows text-input toolkit with virtual HID, SendInput and ESP32-S3 backends, plus a flexible input-mapping engine.",tags:["WINDOWS","EMBEDDED","C++"],url:"https://github.com/ookoukibob/TextDeck"},
    {name:"Neuropharmacology Sandbox",type:"SCIENTIFIC SOFTWARE",desc:"A transparent pharmacology calculation environment with explicit inputs, traceable calculations and data provenance.",tags:["PHARMACOLOGY","DATA","WEB"],url:"https://github.com/ookoukibob/Neuropharmacology-Sandbox"},
    {name:"Polyrhythmic Metronome",type:"MUSIC + WEB AUDIO",desc:"An offline metronome for arbitrary time signatures, custom groupings, accents and simultaneous rhythmic layers.",tags:["JAVASCRIPT","WEB AUDIO","ELECTRON"],url:"https://github.com/ookoukibob/polyrhythmic-metronome"},
    {name:"Contribution Grid GIF",type:"CREATIVE TOOLING",desc:"A Python tool that turns local video into looping animations built from GitHub-style contribution squares.",tags:["PYTHON","IMAGE PROCESSING"],url:"https://github.com/ookoukibob/Contribution-Grid-GIF"},
    {name:"精神药物 Wiki",type:"KNOWLEDGE + HARM REDUCTION",desc:"A public knowledge base focused on psychoactive-substance safety, evidence-informed education and harm reduction.",tags:["KNOWLEDGE BASE","HARM REDUCTION","WEB"],url:"https://github.com/ookoukibob/psydrugs.org"}
  ];
  const apps = {
    projects:{title:"PROJECTS.EXE",icon:"▰",width:760,height:600,html:() => '<p class="app-kicker">01 / PROJECT DIRECTORY</p><h1>Things I made<span class="accent">.</span></h1><p class="lead">A collection of tools, experiments and software projects. Select a repository to inspect the public source.</p><div class="app-grid">'+projectData.map((p,i)=>'<article class="app-card"><div class="meta">0'+(i+1)+' / '+p.type+'</div><h2>'+p.name+'</h2><p>'+p.desc+'</p><div class="chips">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div><p><a href="'+p.url+'" target="_blank" rel="noreferrer">OPEN REPOSITORY ↗</a></p></article>').join('')+'</div><div class="app-footer">PUBLIC REPOSITORIES ONLY · PRIVATE WORK IS NOT LINKED</div>'},
    research:{title:"RESEARCH.EXE",icon:"⚗",width:780,height:610,html:() => '<p class="app-kicker">02 / RESEARCH SOFTWARE</p><h1>NeuropharmacologyNext</h1><p class="lead">A computational neuropharmacology platform for exploring relationships between molecules and CNS-related targets.</p><section class="feature-card"><div class="meta">FEATURED PROJECT / PRIVATE REPOSITORY</div><h2>Evidence before confidence.</h2><p>Designed to keep model predictions, measured experimental data and hypothesised mechanisms explicitly separate, with provenance attached to reported values.</p><div class="stats"><div><b>147</b><span>CNS TARGETS</span></div><div><b>92,363</b><span>MEASUREMENTS</span></div><div><b>51,116</b><span>COMPOUNDS</span></div><div><b>40 / 147</b><span>TARGETS MODELLED</span></div></div><div class="chips"><span>PYTHON</span><span>REACT</span><span>FASTAPI</span><span>RDKIT</span><span>CHEMINFORMATICS</span></div></section><h2>Research principles</h2><div class="app-grid"><div class="app-card"><h3>Prediction ≠ measurement</h3><p>Predicted activity and experimental records are represented as different evidence types.</p></div><div class="app-card"><h3>Score ≠ probability</h3><p>Scores are not presented as probabilities unless calibrated for that interpretation.</p></div><div class="app-card"><h3>Absence ≠ inactivity</h3><p>Missing evidence is not treated as proof that a compound is inactive.</p></div><div class="app-card"><h3>Reproducibility</h3><p>Reports are designed to retain dataset hashes, model versions and split manifests.</p></div></div><p class="fine-print">External validation remains pending. This is research software, not a clinical decision-support tool, diagnosis system or efficacy-prediction service. The repository is private and is intentionally not linked here.</p>'},
    notes:{title:"NOTES.TXT — TEXT EDITOR",icon:"▤",width:610,height:500,html:() => '<p class="app-kicker">03 / SCRATCHPAD</p><h1>Notes<span class="accent">.txt</span></h1><p class="lead">A small public notebook index. No private drafts or personal data live here.</p><div class="note-list"><div class="note-row"><span>README</span><div><b>How this desktop works</b><p>Double-click desktop icons, use the Start menu, or type <code>help</code> in Terminal.</p></div></div><div class="note-row"><span>IDEA</span><div><b>Current interests</b><p>Software architecture · computational pharmacology · rhythm · philosophy.</p></div></div><div class="note-row"><span>TODO</span><div><b>Keep making things</b><p>Build, test, document, repeat.</p></div></div></div><div class="app-footer">STATIC PUBLIC NOTES · EDITABLE NOTE STORAGE NOT ENABLED</div>'},
    music:{title:"MUSIC.PLAYER",icon:"♫",width:440,height:480,html:() => '<p class="app-kicker">04 / AUDIO PLAYER</p><h1>Music player</h1><div class="music-deck"><div class="music-disc"></div><div class="music-empty">NO TRACK LOADED</div><p style="text-align:center">The player interface is ready, but no audio has been published here.</p><div class="music-controls"><button type="button" disabled>PREV</button><button type="button" disabled>PLAY</button><button type="button" disabled>NEXT</button></div></div><p class="fine-print">No fake playback, autoplay or third-party music embed. A real player can be connected when there is an audio library to publish.</p>'},
    about:{title:"ABOUT.EXE",icon:"◎",width:570,height:490,html:() => '<p class="app-kicker">05 / README</p><h1>OokoukiBob<span class="accent">.</span></h1><p class="lead">Curiosity first. Make it tangible.</p><p>This desktop is a living index of projects, experiments and interests. A place to collect work, document what is being explored and leave room for whatever comes next.</p><h2>Interest inventory</h2><div class="app-grid"><div class="app-card"><h3>Computer science & engineering</h3><p>Software architecture, programming languages and embedded systems.</p></div><div class="app-card"><h3>Pharmacology & life science</h3><p>Neuropharmacology, molecular interactions and computational biology.</p></div><div class="app-card"><h3>Music & rhythm</h3><p>Woodwinds, drums, bass, unusual meters and sound.</p></div><div class="app-card"><h3>Philosophy & ideas</h3><p>Mind, knowledge, causality and how we make sense of the world.</p></div></div><div class="app-footer"><a href="https://github.com/ookoukibob" target="_blank" rel="noreferrer">GITHUB ↗</a>　·　<a href="https://x.com/OokoukiBob" target="_blank" rel="noreferrer">X ↗</a></div>'},
    blog:{title:"BLOG.EXE",icon:"▧",width:540,height:420,html:() => '<p class="app-kicker">06 / TRANSMISSIONS</p><h1>Blog archive</h1><div class="blog-empty"><strong>Nothing published. Yet.</strong>This corner is reserved for notes, write-ups and occasional transmissions.<p class="fine-print">NO POSTS IN THE ARCHIVE</p></div>'},
    psydrugs:{title:"PSYDRUGS WIKI // MEMORIAL",icon:"✶",width:760,height:640,html:() => `
      <div class="memorial-page">
        <div class="memorial-mast"><span>PERSONAL ARCHIVE / MEMORY NO. 01</span><span>PROJECT CLOSED</span></div>
        <section class="memorial-hero">
          <div class="memorial-stamp">PD<br><small>ARCHIVE</small></div>
          <p class="memorial-kicker">ARCHIVED PROJECT / NO LONGER OPERATING</p>
          <h1>PsyDrugs <em>Wiki</em></h1>
          <p class="memorial-manifesto">知情，是减害的起点。</p>
          <p class="memorial-intro">一个曾围绕精神活性物质、风险认知与减害知识整理的中文知识库。它试图让分散的信息变得可读，让风险被认真看见。如今项目已经关停，这里留下的是对它的纪念。</p>
          <div class="memorial-rule"><span>KNOWLEDGE</span><i></i><span>CONTEXT</span><i></i><span>HARM REDUCTION</span></div>
        </section>
        <div class="memorial-section-head"><span>01 / WHAT IT HELD</span><span>FOUR PILLARS</span></div>
        <div class="memorial-grid">
          <article class="memorial-tile"><span class="memorial-index">01</span><h2>药物百科</h2><p>整理药理信息与风险资料，让读者理解信息背后的证据与边界。</p><small>REFERENCE / KNOWLEDGE</small></article>
          <article class="memorial-tile"><span class="memorial-index">02</span><h2>用户报告</h2><p>保存真实经历与警示，让个体经验成为理解风险的材料，而不是可复制的范本。</p><small>REPORTS / TESTIMONIES</small></article>
          <article class="memorial-tile"><span class="memorial-index">03</span><h2>紧急处理</h2><p>把危险信号、应急意识与寻求专业帮助放在显眼的位置。</p><small>EMERGENCY / SAFETY</small></article>
          <article class="memorial-tile"><span class="memorial-index">04</span><h2>恢复指南</h2><p>把关注延伸到风险发生之后：照护、恢复，以及重新建立生活。</p><small>RECOVERY / CARE</small></article>
        </div>
        <section class="memorial-epilogue">
          <p class="memorial-kicker">02 / WHY REMEMBER</p>
          <h2>Not to glorify.<br>Not to look away.</h2>
          <p>关于精神活性物质，沉默和恐惧并不会自动带来安全。这个项目曾努力实践的核心想法，是尽可能用清晰、审慎、可追溯的信息帮助人们理解风险——不美化，也不妖魔化。项目已经结束，但这份初衷值得被记住。</p>
          <div class="memorial-actions"><a href="https://github.com/ookoukibob/psydrugs.org" target="_blank" rel="noreferrer">VIEW PROJECT REPOSITORY ↗</a><span>THIS IS A MEMORIAL, NOT A MIRROR</span></div>
        </section>
        <p class="memorial-disclaimer">PsyDrugs Wiki 已关停。本窗口仅用于纪念项目及回顾其内容结构，不是实时药物数据库，也不构成医疗建议；上方链接指向留存的 GitHub 项目仓库。</p>
        <div class="memorial-footer"><span>PSYDRUGS WIKI</span><span>KEPT IN THIS LITTLE CORNER OF THE INTERNET · 2026</span></div>
      </div>`},
    terminal:{title:"TERMINAL — COMMAND LINE",icon:">_",width:620,height:430,html:() => '<p class="app-kicker">07 / SYSTEM CONSOLE</p><div class="terminal-body"><div class="terminal-history" id="terminal-history">OokoukiBob [Version 2026.12]\nA tiny shell for navigating this personal desktop.\nType <b>help</b> to see available commands.\n\n</div><form class="terminal-input-row" id="terminal-form"><label for="terminal-input">&gt;</label><input id="terminal-input" autocomplete="off" spellcheck="false" aria-label="Terminal command"><button type="submit">RUN</button></form></div>'}
  };

  function notify(message){
    toast.textContent=message;toast.classList.add("show");clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);
  }
  function focusWindow(win){
    if(!win||!win.isConnected)return;
    zIndex+=1;win.style.zIndex=zIndex;activeWindow=win;
    $$(".app-window").forEach(w=>w.classList.toggle("focused",w===win));
    $$(".task-app").forEach(b=>b.classList.toggle("active",b.dataset.window===win.dataset.window));
  }
  function makeDraggable(win,bar){
    let drag=null;
    bar.addEventListener("pointerdown",e=>{
      if(e.target.closest("button")||win.classList.contains("maximized"))return;
      focusWindow(win);const rect=win.getBoundingClientRect();
      drag={x:e.clientX-rect.left,y:e.clientY-rect.top};
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener("pointermove",e=>{
      if(!drag)return;
      const area=$(".desktop-area").getBoundingClientRect();
      const maxX=area.width-win.offsetWidth, maxY=area.height-win.offsetHeight;
      win.style.left=Math.max(0,Math.min(maxX,e.clientX-area.left-drag.x))+"px";
      win.style.top=Math.max(0,Math.min(maxY,e.clientY-area.top-drag.y))+"px";
      win.style.transform="none";
    });
    const stop=()=>drag=null;
    bar.addEventListener("pointerup",stop);bar.addEventListener("pointercancel",stop);
    bar.addEventListener("dblclick",()=>toggleMaximize(win));
  }
  function toggleMaximize(win){
    win.classList.toggle("maximized");
    if(!win.classList.contains("maximized")){win.style.left="50%";win.style.top="50%";win.style.transform="translate(-50%,-50%)";}
    focusWindow(win);
  }
  function closeWindow(win){
    if(!win)return;
    const id=win.dataset.window;win.remove();
    const task=$('[data-window="'+id+'"]',taskApps);task?.remove();
    if(activeWindow===win)activeWindow=$$(".app-window").at(-1)||null;
    if(activeWindow)focusWindow(activeWindow);
  }
  function minimizeWindow(win){win.classList.add("minimized");if(activeWindow===win)activeWindow=null;const task=$('[data-window="'+win.dataset.window+'"]',taskApps);task?.classList.remove("active");}
  function openApp(id){
    const app=apps[id];if(!app)return;
    startMenu.hidden=true;startButton.classList.remove("active");contextMenu.hidden=true;
    let existing=$('.app-window[data-window="'+id+'"]');
    if(existing){if(existing.classList.contains("minimized"))existing.classList.remove("minimized");focusWindow(existing);return;}
    const win=document.createElement("section");win.className="app-window";win.dataset.window=id;
    if(app.width)win.style.width="min("+app.width+"px, calc(100% - 210px))";
    if(app.height)win.style.height="min("+app.height+"px, calc(100% - 92px))";
    win.innerHTML='<div class="app-titlebar"><span class="app-led"></span><span class="app-title">'+app.title+'</span><button class="window-control minimize" title="Minimize" aria-label="Minimize">—</button><button class="window-control maximize" title="Maximize" aria-label="Maximize">□</button><button class="window-control close" title="Close" aria-label="Close">×</button></div><div class="app-content">'+app.html()+'</div>';
    layer.append(win);
    const task=document.createElement("button");task.className="task-app";task.dataset.window=id;task.innerHTML='<i>'+app.icon+'</i><span>'+app.title.replace(".EXE","").replace(" — COMMAND LINE","")+'</span>';task.title="Minimize / restore "+app.title;taskApps.append(task);
    task.addEventListener("click",()=>{if(win.classList.contains("minimized")){win.classList.remove("minimized");focusWindow(win);}else if(activeWindow===win){minimizeWindow(win);}else focusWindow(win);});
    $(".close",win).addEventListener("click",()=>closeWindow(win));
    $(".minimize",win).addEventListener("click",()=>minimizeWindow(win));
    $(".maximize",win).addEventListener("click",()=>toggleMaximize(win));
    win.addEventListener("pointerdown",()=>focusWindow(win));
    makeDraggable(win,$(".app-titlebar",win));focusWindow(win);
    if(id==="terminal")setupTerminal(win);
  }
  function setupTerminal(win){
    const form=$("#terminal-form",win),input=$("#terminal-input",win),history=$("#terminal-history",win);
    input?.focus();
    form?.addEventListener("submit",e=>{
      e.preventDefault();const cmd=input.value.trim().toLowerCase();if(!cmd)return;
      const responses={
        help:"help       list commands\nprojects   open Projects\nresearch   open Research\nnotes      open Notes\nmusic      open Music\nabout      open About\nblog       open Blog\nclear      clear terminal\nexit       close terminal\ngithub     open GitHub profile\nx          open X profile",
        projects:"Launching PROJECTS.EXE…",research:"Launching RESEARCH.EXE…",notes:"Launching NOTES.TXT…",music:"Launching MUSIC.PLAYER…",about:"Launching ABOUT.EXE…",blog:"Launching BLOG.EXE…",
        github:"Opening GitHub profile in a new tab…",x:"Opening X profile in a new tab…"
      };
      history.textContent+="> "+cmd+"\n"+(responses[cmd]||"Command not found. Type help.")+"\n\n";
      if(cmd==="clear")history.textContent="";
      else if(cmd==="exit"){closeWindow(win);return;}
      else if(["projects","research","notes","music","about","blog"].includes(cmd))openApp(cmd);
      else if(cmd==="github")window.open("https://github.com/ookoukibob","_blank","noopener");
      else if(cmd==="x")window.open("https://x.com/OokoukiBob","_blank","noopener");
      history.scrollTop=history.scrollHeight;input.value="";input.focus();
    });
  }

  const touchLike = window.matchMedia("(pointer: coarse)").matches;
  $$(".desktop-icon[data-app],.start-apps [data-app],.taskbar-shortcut[data-app]").forEach(el=>{
    if(el.classList.contains("desktop-icon")){
      el.addEventListener("click",()=>{
        $$(".desktop-icon").forEach(i=>i.classList.remove("selected"));
        el.classList.add("selected");
        if(touchLike) openApp(el.dataset.app);
      });
      if(!touchLike) el.addEventListener("dblclick",()=>openApp(el.dataset.app));
      el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" ")openApp(el.dataset.app);});
      el.tabIndex=0;
    }else el.addEventListener("click",()=>openApp(el.dataset.app));
  });
  startButton.addEventListener("click",()=>{
    startMenu.hidden=!startMenu.hidden;startButton.classList.toggle("active",!startMenu.hidden);contextMenu.hidden=true;
  });
  document.addEventListener("pointerdown",e=>{
    if(!e.target.closest("#start-menu")&&!e.target.closest("#start-button")){startMenu.hidden=true;startButton.classList.remove("active");}
    if(!e.target.closest("#context-menu"))contextMenu.hidden=true;
  });
  $("#restart-desktop").addEventListener("click",()=>{
    $$(".app-window").forEach(w=>closeWindow(w));startMenu.hidden=true;notify("Desktop session restarted.");
  });
  $("#desktop").addEventListener("contextmenu",e=>{
    if(e.target.closest(".app-window")||e.target.closest(".taskbar"))return;
    e.preventDefault();contextMenu.hidden=false;contextMenu.style.left=Math.min(e.clientX,innerWidth-180)+"px";contextMenu.style.top=Math.min(e.clientY,innerHeight-130)+"px";
  });
  contextMenu.addEventListener("click",e=>{
    const action=e.target.dataset.context;if(!action)return;contextMenu.hidden=true;
    if(action==="new-terminal")openApp("terminal");if(action==="about")openApp("about");if(action==="refresh"){ $$(".desktop-icon").forEach(i=>i.classList.remove("selected"));notify("Desktop refreshed.");}
  });
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"){startMenu.hidden=true;contextMenu.hidden=true;}
    if(e.key==="/"&&!e.target.matches("input,textarea")){e.preventDefault();openApp("terminal");}
    if(e.altKey&&e.key==="F4"&&activeWindow){e.preventDefault();closeWindow(activeWindow);}
  });

  // Featured project widget: rotates locally through public repositories only.
  let spotlightIndex=0, spotlightTimer=null;
  const spotlightWidget=$("#spotlight-title")?.closest(".spotlight-widget");
  function renderSpotlight(index){
    spotlightIndex=(index+projectData.length)%projectData.length;
    const p=projectData[spotlightIndex];
    $("#spotlight-counter").textContent=String(spotlightIndex+1).padStart(2,"0")+" / "+String(projectData.length).padStart(2,"0");
    $("#spotlight-type").textContent=p.type;
    $("#spotlight-title").textContent=p.name;
    $("#spotlight-desc").textContent=p.desc;
    $("#spotlight-tags").replaceChildren(...p.tags.map(tag=>{const el=document.createElement("span");el.textContent=tag;return el;}));
    $("#spotlight-link").href=p.url;
    const bar=$("#spotlight-progress");
    if(bar){bar.classList.remove("running");void bar.offsetWidth;bar.classList.add("running");}
  }
  function stopSpotlight(){clearInterval(spotlightTimer);spotlightTimer=null;}
  function startSpotlight(){stopSpotlight();if(!spotlightWidget)return;renderSpotlight(spotlightIndex);spotlightTimer=setInterval(()=>renderSpotlight(spotlightIndex+1),7000);}
  $("#spotlight-prev")?.addEventListener("click",()=>renderSpotlight(spotlightIndex-1));
  $("#spotlight-next")?.addEventListener("click",()=>renderSpotlight(spotlightIndex+1));
  spotlightWidget?.addEventListener("mouseenter",stopSpotlight);
  spotlightWidget?.addEventListener("mouseleave",()=>{if(!spotlightWidget.contains(document.activeElement))startSpotlight();});
  spotlightWidget?.addEventListener("focusin",stopSpotlight);
  spotlightWidget?.addEventListener("focusout",e=>{if(!spotlightWidget.contains(e.relatedTarget))startSpotlight();});
  startSpotlight();

  function updateClock(){
    const now=new Date(),time=new Intl.DateTimeFormat(undefined,{hour:"2-digit",minute:"2-digit",hour12:false}).format(now);
    const date=new Intl.DateTimeFormat(undefined,{weekday:"short",month:"short",day:"numeric"}).format(now).toUpperCase();
    $("#clock").textContent=time;$("#tray-clock").textContent=time;$("#widget-clock").textContent=time;$("#widget-date").textContent=date;
  }
  updateClock();setInterval(updateClock,1000);
  const statuses=["SOFTWARE / SCIENCE","MUSIC / RHYTHM","STRANGE QUESTIONS","MAKING SMALL TOOLS"];
  let statusIndex=0;setInterval(()=>{$("#status-rotation").textContent=statuses[++statusIndex%statuses.length];},4800);
})();