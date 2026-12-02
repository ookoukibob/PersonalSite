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
    music:{title:"MUSIC.PLAYER",icon:"♫",width:500,height:590,html:() => '<p class="app-kicker">04 / AUDIO LIBRARY</p><h1>Gymnopédies<span class="accent">.</span></h1><p class="lead">Erik Satie · Three piano pieces · 1888</p><div class="music-deck satie-deck"><div class="satie-art"><div class="satie-record-stage"><div class="satie-record" role="img" aria-label="A rotating black vinyl record with a Gymnopédie label"><div class="satie-record-label"><span>ÉRIK SATIE</span><b>GYMNOPÉDIE</b><small>33⅓ RPM · SIDE A</small></div></div></div></div><div class="satie-track-meta"><div class="satie-now">NOW PLAYING</div><strong id="satie-track-title">Gymnopédie No. 1</strong><span id="satie-track-mood">Lent et douloureux</span></div><audio id="satie-audio" preload="none" src="https://commons.wikimedia.org/wiki/Special:Redirect/file/Kevin_MacLeod_-_Erik_Satie_Gymnopedie_No_1.ogg"></audio><div class="satie-progress"><span id="satie-current">0:00</span><input id="satie-seek" type="range" min="0" max="1000" value="0" aria-label="Seek through track"><span id="satie-duration">0:00</span></div><div class="music-controls satie-controls"><button type="button" id="satie-prev">PREV</button><button type="button" id="satie-play" aria-label="Play">PLAY</button><button type="button" id="satie-next">NEXT</button></div><div class="satie-volume"><label for="satie-volume">VOLUME</label><input id="satie-volume" type="range" min="0" max="1" step="0.01" value="0.72"></div><div class="satie-playlist" id="satie-playlist"><button type="button" class="active" data-track="0"><span>01</span><b>Gymnopédie No. 1</b><small>Lent et douloureux</small></button><button type="button" data-track="1"><span>02</span><b>Gymnopédie No. 2</b><small>Lent et triste</small></button><button type="button" data-track="2"><span>03</span><b>Gymnopédie No. 3</b><small>Lent et grave</small></button></div></div><p class="fine-print">Recordings: Kevin MacLeod · Creative Commons Attribution 3.0 · <a href="https://incompetech.com/" target="_blank" rel="noreferrer">incompetech.com</a>. Original compositions by Erik Satie (1866–1925). No autoplay.</p>'},
    about:{title:"ABOUT.EXE",icon:"◎",width:570,height:490,html:() => '<p class="app-kicker">05 / README</p><h1>OokoukiBob<span class="accent">.</span></h1><p class="lead">Curiosity first. Make it tangible.</p><p>This desktop is a living index of projects, experiments and interests. A place to collect work, document what is being explored and leave room for whatever comes next.</p><h2>Interest inventory</h2><div class="app-grid"><div class="app-card"><h3>Computer science & engineering</h3><p>Software architecture, programming languages and embedded systems.</p></div><div class="app-card"><h3>Pharmacology & life science</h3><p>Neuropharmacology, molecular interactions and computational biology.</p></div><div class="app-card"><h3>Music & rhythm</h3><p>Woodwinds, drums, bass, unusual meters and sound.</p></div><div class="app-card"><h3>Philosophy & ideas</h3><p>Mind, knowledge, causality and how we make sense of the world.</p></div></div><div class="app-footer"><a href="https://github.com/ookoukibob" target="_blank" rel="noreferrer">GITHUB ↗</a>　·　<a href="https://x.com/OokoukiBob" target="_blank" rel="noreferrer">X ↗</a></div>'},
    blog:{title:"BLOG.EXE",icon:"▧",width:540,height:420,html:() => '<p class="app-kicker">06 / TRANSMISSIONS</p><h1>Blog archive</h1><div class="blog-empty"><strong>Nothing published. Yet.</strong>This corner is reserved for notes, write-ups and occasional transmissions.<p class="fine-print">NO POSTS IN THE ARCHIVE</p></div>'},
    psydrugs:{title:"BROWSER.EXE",icon:"🌐",width:1080,height:790,html:() => `
      <div class="browser-shell">
        <div class="browser-tabs">
          <div class="browser-tab active"><span class="browser-favicon">✶</span><span>psydrugs.org</span><b>×</b></div>
          <span class="browser-tab-add">+</span>
          <span class="browser-tabs-note">ARCHIVED SITE MIRROR</span>
        </div>
        <div class="browser-toolbar">
          <button type="button" id="browser-back" title="Back" aria-label="Back">‹</button>
          <button type="button" id="browser-forward" title="Forward" aria-label="Forward">›</button>
          <button type="button" id="browser-reload" title="Reload" aria-label="Reload">↻</button>
          <div class="browser-address"><span class="browser-lock">◈</span><span id="browser-address-text">https://psydrugs.org/</span><small>LOCAL ARCHIVE</small></div>
          <a class="browser-popout" href="/PersonalSite/psydrugs/" target="_blank" rel="noreferrer" title="Open archive in a new tab">↗</a>
        </div>
        <iframe class="browser-viewport" id="psydrugs-frame" src="/PersonalSite/psydrugs/" title="PsyDrugs.org archived website" loading="eager"></iframe>
        <div class="browser-status"><span><i></i> DOCUMENT READY</span><span>ARCHIVED SOURCE / KrvyFT/archived-dosewiki</span></div>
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
    if(id==="psydrugs")setupArchiveBrowser(win);
    if(id==="music")setupSatiePlayer(win);
  }
  function setupArchiveBrowser(win){
    const frame=$("#psydrugs-frame",win);
    const address=$("#browser-address-text",win);
    const updateAddress=()=>{
      try{
        const path=frame.contentWindow.location.pathname;
        const base="/PersonalSite/psydrugs";
        const suffix=path.startsWith(base)?path.slice(base.length):path;
        address.textContent="https://psydrugs.org"+(suffix||"/")+frame.contentWindow.location.search+frame.contentWindow.location.hash;
      }catch{address.textContent="https://psydrugs.org/";}
    };
    frame?.addEventListener("load",updateAddress);
    $("#browser-back",win)?.addEventListener("click",()=>{try{frame.contentWindow.history.back();}catch{}});
    $("#browser-forward",win)?.addEventListener("click",()=>{try{frame.contentWindow.history.forward();}catch{}});
    $("#browser-reload",win)?.addEventListener("click",()=>{try{frame.contentWindow.location.reload();}catch{}});
  }

  function setupSatiePlayer(win){
    const tracks=[
      {title:"Gymnopédie No. 1",mood:"Lent et douloureux",src:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Kevin_MacLeod_-_Erik_Satie_Gymnopedie_No_1.ogg"},
      {title:"Gymnopédie No. 2",mood:"Lent et triste",src:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Kevin_MacLeod_-_Erik_Satie_Gymnopedie_No_2.ogg"},
      {title:"Gymnopédie No. 3",mood:"Lent et grave",src:"https://commons.wikimedia.org/wiki/Special:Redirect/file/Kevin_MacLeod_-_Erik_Satie_Gymnopedie_No_3.ogg"}
    ];
    const audio=$("#satie-audio",win),play=$("#satie-play",win),seek=$("#satie-seek",win);
    const title=$("#satie-track-title",win),mood=$("#satie-track-mood",win);
    const current=$("#satie-current",win),duration=$("#satie-duration",win);
    const playlist=$("#satie-playlist",win);let index=0,seeking=false,changeTimer=null;
    const clock=value=>{if(!Number.isFinite(value))return "0:00";const m=Math.floor(value/60),s=Math.floor(value%60);return m+":"+String(s).padStart(2,"0");};
    function load(next,autoplay=false){
      const nextIndex=(next+tracks.length)%tracks.length;
      const changing=nextIndex!==index;
      index=nextIndex;
      const deck=audio.closest(".satie-deck");
      audio.pause();
      if(changeTimer!==null)clearTimeout(changeTimer);
      if(changing){
        deck?.classList.add("is-changing");
        play.disabled=true;
      }
      const applyTrack=()=>{
        const track=tracks[index];
        audio.src=track.src;audio.load();title.textContent=track.title;mood.textContent=track.mood;
        [...playlist.children].forEach((item,i)=>{item.classList.toggle("active",i===index);item.setAttribute("aria-current",i===index?"true":"false");});
        play.textContent="PLAY";play.setAttribute("aria-label","Play");play.disabled=false;
        seek.value=0;current.textContent="0:00";duration.textContent="0:00";
        deck?.classList.remove("is-changing");
        changeTimer=null;
        if(autoplay)audio.play().catch(()=>notify("Audio could not be loaded. Try again."));
      };
      if(changing){changeTimer=setTimeout(applyTrack,280);return;}
      applyTrack();
    }
    play.addEventListener("click",()=>{if(audio.paused)audio.play().then(()=>{play.textContent="PAUSE";play.setAttribute("aria-label","Pause");}).catch(()=>notify("Audio could not be loaded. Try again."));else{audio.pause();play.textContent="PLAY";play.setAttribute("aria-label","Play");}});
    $("#satie-prev",win).addEventListener("click",()=>load(index-1,true));
    $("#satie-next",win).addEventListener("click",()=>load(index+1,true));
    playlist.addEventListener("click",e=>{const button=e.target.closest("button[data-track]");if(button)load(Number(button.dataset.track),true);});
    audio.addEventListener("play",()=>{play.textContent="PAUSE";play.setAttribute("aria-label","Pause");audio.closest(".satie-deck")?.classList.add("is-playing");});
    audio.addEventListener("pause",()=>{play.textContent="PLAY";play.setAttribute("aria-label","Play");audio.closest(".satie-deck")?.classList.remove("is-playing");});
    audio.addEventListener("ended",()=>load(index+1,true));
    audio.addEventListener("loadedmetadata",()=>{duration.textContent=clock(audio.duration);});
    audio.addEventListener("timeupdate",()=>{if(!seeking){current.textContent=clock(audio.currentTime);if(Number.isFinite(audio.duration)&&audio.duration>0)seek.value=Math.round(audio.currentTime/audio.duration*1000);}});
    seek.addEventListener("input",()=>{seeking=true;if(Number.isFinite(audio.duration))current.textContent=clock(Number(seek.value)/1000*audio.duration);});
    seek.addEventListener("change",()=>{if(Number.isFinite(audio.duration))audio.currentTime=Number(seek.value)/1000*audio.duration;seeking=false;});
    $("#satie-volume",win).addEventListener("input",e=>{audio.volume=Number(e.target.value);});
    audio.volume=.72;load(0,false);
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