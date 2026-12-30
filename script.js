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
  const translations = {
    "NEEDY / DESKTOP SYSTEM":"NEEDY / 桌面系统","PERSONAL WEBSPACE // 2009-2026":"个人网络空间 // 2009-2026",
    "CONNECTION ESTABLISHED / USER DETECTED":"连接已建立 / 检测到用户","GOOD ":"晚安，","EVENING":"夜晚","INTERNET ANGEL.":"互联网天使。",
    "Choose your identity to enter the desktop.":"选择身份以进入桌面。","ONLINE // LOCAL USER":"在线 // 本地用户",
    "DON’T FORGET TO SAVE YOUR SANITY.":"别忘了保存你的理智。","© OOKOUKIBOB / NO FUTURE IS LOADING":"© OOKOUKIBOB / 未来仍未加载",
    "PERSONAL WEBSPACE":"个人网络空间","PERSONAL WEBSPACE ":"个人网络空间 ","EST. 2009":"始于 2009","GOOD":"晚安，","ALL SYSTEMS UNFINISHED":"所有系统尚未完成",
    "PROJECTS":"项目","RESEARCH":"研究","NOTES":"笔记","MUSIC":"音乐","ABOUT":"关于","BLOG":"博客","TERMINAL":"终端","PROJECTS.EXE":"项目.EXE","RESEARCH.EXE":"研究.EXE","NOTES.TXT — TEXT EDITOR":"笔记.TXT — 文本编辑器","MUSIC.PLAYER":"音乐播放器","ABOUT.EXE":"关于.EXE","BLOG.EXE":"博客.EXE","TERMINAL — COMMAND LINE":"终端 — 命令行","Projects":"项目","Research":"研究","Notes.txt":"笔记.txt","Music":"音乐","About":"关于","Blog":"博客","Terminal":"终端","GitHub":"GitHub","Whispr":"Whispr","X":"X","Browser":"浏览器",
    "DESKTOP STATUS":"桌面状态","LIVE":"实时","LOADING DATE":"正在读取日期","NOW EXPLORING":"当前探索","SOFTWARE / SCIENCE":"软件 / 科学","ACTIVITY MONITOR":"活动监视器","SESSION":"会话时长","NETWORK":"网络","ONLINE":"在线","OFFLINE":"离线","JS HEAP":"JS 堆内存","UNAVAILABLE":"不可用","PAGE ACTIVE":"页面活跃","PAGE BACKGROUND":"后台运行","BROWSER METRICS":"浏览器指标",
    "OPEN TABS IN BRAIN":"脑内打开的标签页","curiosity.exe is still running":"curiosity.exe 仍在运行",
    "PROJECT SPOTLIGHT":"项目聚焦","OPEN PROJECT ↗":"查看项目 ↗","DOUBLE-CLICK TO OPEN":"双击打开","WELCOME TO MY LITTLE CORNER OF THE INTERNET":"欢迎来到我的互联网小角落",
    "PINNED APPLICATIONS":"固定应用","PERSONAL DESKTOP":"个人桌面","SESSION: GUEST":"会话：访客","↻ RESTART":"↻ 重启","Open terminal":"打开终端","Refresh desktop":"刷新桌面","About this desktop":"关于此桌面",
    "START":"开始","Switch interface language":"切换界面语言","Switch language":"切换语言",
    "PREV":"上一首","PLAY":"播放","PAUSE":"暂停","NEXT":"下一首","VOLUME":"音量","NOW PLAYING":"正在播放",
    "01 / PROJECT DIRECTORY":"01 / 项目目录","Things I made.":"我做过的东西。","A collection of tools, experiments and software projects. Select a repository to inspect the public source.":"这里收集了工具、实验和软件项目。选择仓库以查看公开源代码。",
    "OPEN REPOSITORY ↗":"打开仓库 ↗","OPEN ARCHIVED UPSTREAM ↗":"打开已归档上游仓库 ↗","OPEN PERSONAL FORK ↗":"打开个人 Fork ↗","KNOWLEDGE BASE / ARCHIVED UPSTREAM":"知识库 / 上游已归档","PUBLIC REPOSITORIES ONLY · PRIVATE WORK IS NOT LINKED":"仅列出公开仓库 · 不展示私人项目",
    "IMAGE / VIDEO TOOLING":"图像 / 视频工具","KNOWLEDGE + HARM REDUCTION":"知识库 + 减害",
    "A local-first Python desktop app and CLI that turns images and videos into colored ASCII art, with adjustable previews and export to ANSI, text, PNG and GIF.":"一款本地优先的 Python 桌面应用与命令行工具，可将图像和视频转换为彩色 ASCII 艺术，并支持可调预览以及 ANSI、文本、PNG 和 GIF 导出。",
    "A community knowledge base about psychoactive substances, safer-use information and evidence-informed harm reduction, with substance guides, interaction resources and recovery information.":"一个关于精神活性物质、安全使用信息与循证减害的社区知识库，涵盖物质指南、相互作用资料与康复信息。",
    "02 / RESEARCH SOFTWARE":"02 / 研究软件","A computational neuropharmacology platform for exploring relationships between molecules and CNS-related targets.":"一个用于探索分子与中枢神经系统相关靶点关系的计算神经药理学平台。",
    "FEATURED PROJECT / PRIVATE REPOSITORY":"重点项目 / 私有仓库","Evidence before confidence.":"证据先于置信度。","Designed to keep model predictions, measured experimental data and hypothesised mechanisms explicitly separate, with provenance attached to reported values.":"明确区分模型预测、实验测量数据与假设机制，并为报告值保留数据来源。",
    "CNS TARGETS":"中枢神经系统靶点","MEASUREMENTS":"测量记录","COMPOUNDS":"化合物","TARGETS MODELLED":"已建模靶点",
    "Research principles":"研究原则","Prediction ≠ measurement":"预测 ≠ 测量","Predicted activity and experimental records are represented as different evidence types.":"预测活性与实验记录作为不同证据类型呈现。",
    "Score ≠ probability":"分数 ≠ 概率","Scores are not presented as probabilities unless calibrated for that interpretation.":"除非经过相应校准，否则不会将分数解释为概率。",
    "Absence ≠ inactivity":"缺失 ≠ 无活性","Missing evidence is not treated as proof that a compound is inactive.":"不会将缺乏证据视为化合物无活性的证明。",
    "Reproducibility":"可复现性","Reports are designed to retain dataset hashes, model versions and split manifests.":"报告会保留数据集哈希、模型版本与数据划分清单。",
    "External validation remains pending. This is research software, not a clinical decision-support tool, diagnosis system or efficacy-prediction service. The repository is private and is intentionally not linked here.":"外部验证尚未完成。这是研究软件，不是临床决策支持、诊断或疗效预测工具。仓库为私有，因此不会在此提供链接。",
    "03 / SCRATCHPAD":"03 / 备忘录","A small public notebook index. No private drafts or personal data live here.":"公开笔记索引。这里不存放私人草稿或个人数据。",
    "How this desktop works":"桌面使用说明","Double-click desktop icons, use the Start menu, or type":"双击桌面图标、使用开始菜单，或在终端输入",
    "Current interests":"当前兴趣","Software architecture · computational pharmacology · rhythm · philosophy.":"软件架构 · 计算药理学 · 节奏 · 哲学。",
    "Keep making things":"继续创造","Build, test, document, repeat.":"构建、测试、记录、重复。","STATIC PUBLIC NOTES · EDITABLE NOTE STORAGE NOT ENABLED":"静态公开笔记 · 尚未启用可编辑存储",
    "04 / AUDIO LIBRARY":"04 / 音频库","Three piano pieces":"三首钢琴曲","PREV":"上一首","VOLUME":"音量",
    "05 / README":"05 / 自述","Curiosity first. Make it tangible.":"好奇心优先，让想法成为现实。","This desktop is a living index of projects, experiments and interests. A place to collect work, document what is being explored and leave room for whatever comes next.":"这个桌面是项目、实验与兴趣的动态索引，用来收集作品、记录正在探索的方向，也为下一步留出空间。",
    "Interest inventory":"兴趣清单","Computer science & engineering":"计算机科学与工程","Software architecture, programming languages and embedded systems.":"软件架构、编程语言与嵌入式系统。",
    "Pharmacology & life science":"药理学与生命科学","Neuropharmacology, molecular interactions and computational biology.":"神经药理学、分子相互作用与计算生物学。",
    "Music & rhythm":"音乐与节奏","Woodwinds, drums, bass, unusual meters and sound.":"木管乐器、鼓、贝斯、非常规拍号与声音。",
    "Philosophy & ideas":"哲学与思想","Mind, knowledge, causality and how we make sense of the world.":"心智、知识、因果关系，以及我们如何理解世界。",
    "06 / TRANSMISSIONS":"06 / 讯息","Blog archive":"博客归档","Nothing published. Yet.":"尚未发布内容。","This corner is reserved for notes, write-ups and occasional transmissions.":"这里将用于发布笔记、文章与不定期的想法。","NO POSTS IN THE ARCHIVE":"归档中暂无文章",
    "07 / SYSTEM CONSOLE":"07 / 系统控制台","A tiny shell for navigating this personal desktop.":"用于浏览个人桌面的小型命令行。","Type ":"输入 "," to see available commands.":" 查看可用命令。",
    "Minimize":"最小化","Maximize":"最大化","Close":"关闭","Open terminal":"打开终端","Minimize / restore ":"最小化 / 恢复 ",
    "Audio could not be loaded. Try again.":"音频加载失败，请重试。","Desktop session restarted.":"桌面会话已重启。","Desktop refreshed.":"桌面已刷新。",
    "NOW PLAYING":"正在播放","DOCUMENT READY":"文档已就绪","ARCHIVED SITE MIRROR":"归档站点镜像","LOCAL ARCHIVE":"本地归档","Open archive in a new tab":"在新标签页打开归档",
    "Back":"后退","Forward":"前进","Reload":"重新加载","Previous project":"上一个项目","Next project":"下一个项目",
    "COLLECTION.EXE":"收藏展厅",
    "Pixel RPG exhibition hall. Use WASD or arrow keys to move, E to inspect exhibits.":"像素风 RPG 展厅。使用 WASD 或方向键移动，按 E 检视展品。",
    "Inspect nearby exhibit":"检视附近的展品",
    "E / INSPECT":"E / 检视",
    "OBJECT ARCHIVE · EXPLORE THE HALL AND APPROACH A DISPLAY":"物品档案馆 · 漫步展厅并靠近展台",
    "6 EXHIBITS · WASD / ARROWS TO MOVE · E / SPACE TO INSPECT · ESC TO CLOSE DETAILS":"6 件藏品 · WASD / 方向键移动 · E / 空格检视 · ESC 关闭详情",
    "OOKOUKIBOB // COLLECTION":"OOKOUKIBOB // 收藏展厅"
  };
  const originalText = new WeakMap();
  function localizeTree(root=document){
    if(currentLanguage==="en")return;
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let node;
    while((node=walker.nextNode())){
      if(!originalText.has(node))originalText.set(node,node.nodeValue);
      const raw=originalText.get(node),trimmed=raw.trim();
      if(translations[trimmed])node.nodeValue=raw.replace(trimmed,translations[trimmed]);
    }
    $$("[title],[aria-label]",root).forEach(el=>{
      for(const attr of ["title","aria-label"]){
        const value=el.getAttribute(attr);
        if(value&&translations[value])el.setAttribute(attr,translations[value]);
      }
    });
  }
  let currentLanguage=localStorage.getItem("ookouki-language")==="zh"?"zh":"en";
  function setLanguage(language){
    currentLanguage=language==="zh"?"zh":"en";
    localStorage.setItem("ookouki-language",currentLanguage);
    document.documentElement.lang=currentLanguage==="zh"?"zh-CN":"en";
    const toggle=$("#language-toggle");
    if(toggle){toggle.textContent=currentLanguage==="zh"?"中":"ENG";toggle.title=currentLanguage==="zh"?"Switch to English":"Switch to Chinese";toggle.setAttribute("aria-label",toggle.title);}
    location.reload();
    return;
  }
  $("#language-toggle")?.addEventListener("click",()=>setLanguage(currentLanguage==="en"?"zh":"en"));
  if(currentLanguage==="zh"){
    document.documentElement.lang="zh-CN";
    const toggle=$("#language-toggle");
    if(toggle){toggle.textContent="中";toggle.title="Switch to English";toggle.setAttribute("aria-label",toggle.title);}
    localizeTree(document.body);
  }

  let activeWindow = null;
  let toastTimer;

  const projectData = [
    {name:"Doctor Simulator",type:"UPSTREAM GAME / CORE CONTRIBUTOR",desc:"A browser-based hospital shift simulation with 16 specialties, 1,832 simulated cases, day and night shifts, and a detailed clinical workflow. I contribute to the upstream project’s architecture and core gameplay systems.",tags:["UPSTREAM PROJECT","GAME SYSTEMS","JAVASCRIPT"],url:"https://github.com/tianxiao123456/doctor-simulator",linkLabel:"OPEN UPSTREAM PROJECT ↗",demo:"https://doctor-simulator.tianxiao0502.workers.dev/"},
    {name:"General Score",type:"MUSIC NOTATION / EDITOR",desc:"An early-stage interactive score editor built around a canonical musical model, with projections into staff notation, numbered notation and tablature.",tags:["TYPESCRIPT","MUSIC REPRESENTATION","EDITOR"],url:"https://github.com/ookoukibob/General_Score"},
    {name:"TextDeck",type:"DESKTOP + EMBEDDED",desc:"A flexible text-input toolkit that connects Windows, virtual keyboards and ESP32-S3 hardware for adaptable typing workflows.",tags:["WINDOWS","EMBEDDED","C++"],url:"https://github.com/ookoukibob/TextDeck"},
    {name:"Neuropharmacology Sandbox",type:"SCIENTIFIC SOFTWARE",desc:"An open computational workspace for exploring pharmacology data, tracing calculations and keeping results connected to their sources.",tags:["PHARMACOLOGY","DATA","WEB"],url:"https://github.com/ookoukibob/Neuropharmacology-Sandbox"},
    {name:"Polyrhythmic Metronome",type:"MUSIC + WEB AUDIO",desc:"A rhythm playground for unusual time signatures, layered patterns and custom accents—an offline metronome for exploring beyond the usual beat.",tags:["JAVASCRIPT","WEB AUDIO","ELECTRON"],url:"https://github.com/ookoukibob/polyrhythmic-metronome"},
    {name:"Contribution Grid GIF",type:"CREATIVE TOOLING",desc:"Turn a video into a looping mosaic inspired by GitHub contribution graphs, one animated square at a time.",tags:["PYTHON","IMAGE PROCESSING"],url:"https://github.com/ookoukibob/Contribution-Grid-GIF"},
    {name:"ASCII_Image",type:"IMAGE / VIDEO TOOLING",desc:"A local-first Python desktop app and CLI that turns images and videos into colored ASCII art, with adjustable previews and export to ANSI, text, PNG and GIF.",tags:["PYTHON","TKINTER","IMAGE PROCESSING"],url:"https://github.com/ookoukibob/ASCII_Image"},
    {name:"DoseWiki / psydrugs.org",type:"KNOWLEDGE BASE / ARCHIVED UPSTREAM",desc:"An archived upstream knowledge project about psychoactive substances, safer-use information and evidence-informed harm reduction. The associated website remains available at psydrugs.org.",tags:["DOSEWIKI","HARM REDUCTION","ARCHIVED"],url:"https://github.com/Antaresvy/archived-dosewiki",linkLabel:"OPEN ARCHIVED UPSTREAM ↗",fork:"https://github.com/ookoukibob/psydrugs.org",forkLabel:"OPEN PERSONAL FORK ↗",demo:"https://psydrugs.org/"}
  ];
  const apps = {
    projects:{title:"PROJECTS.EXE",icon:"▰",width:760,height:600,html:() => "<p class='app-kicker'>01 / PROJECT DIRECTORY</p><h1>Things I made<span class='accent'>.</span></h1><p class='lead'>A collection of tools, experiments and software projects. Select a repository to inspect the public source.</p><div class='app-grid'>"+projectData.map((p,i)=>"<article class='app-card'><div class='meta'>0"+(i+1)+" / "+p.type+"</div><h2>"+p.name+"</h2><p>"+p.desc+"</p><div class='chips'>"+p.tags.map(t=>"<span>"+t+"</span>").join("")+"</div><p><a href='"+p.url+"' target='_blank' rel='noreferrer'>"+(p.linkLabel||"OPEN REPOSITORY ↗")+"</a>"+(p.fork?" · <a href='"+p.fork+"' target='_blank' rel='noreferrer'>"+(p.forkLabel||"OPEN PERSONAL FORK ↗")+"</a>":"")+(p.demo?" · <a href='"+p.demo+"' target='_blank' rel='noreferrer'>OPEN WEBSITE ↗</a>":"")+"</p></article>").join("")+"</div><div class='app-footer'>PUBLIC REPOSITORIES ONLY · PRIVATE WORK IS NOT LINKED</div>"},
    research:{title:"RESEARCH.EXE",icon:"⚗",width:780,height:650,html:() => '<p class="app-kicker">02 / RESEARCH SOFTWARE</p><h1>NeuropharmacologyNext</h1><p class="lead">An experimental platform for exploring CNS pharmacology evidence: molecular identity, target information, measured pharmacological observations, provenance and computational analysis in one structured workflow.</p><section class="feature-card"><div class="meta">ACTIVE RESEARCH PROJECT / PUBLIC PREVIEW SNAPSHOT</div><h2>Evidence before confidence.</h2><p>NPN keeps three fundamentally different things separate: computational predictions, measured experimental records and hypothesised mechanistic relationships. Every reported value should retain its provenance; missing evidence is not treated as inactivity, and a score is not a probability unless calibrated.</p><div class="chips"><span>PYTHON</span><span>REACT</span><span>FASTAPI</span><span>RDKIT</span><span>CHEMINFORMATICS</span><span>DATA PROVENANCE</span></div><div class="research-links"><a href="https://github.com/ookoukibob/NPN_Public" target="_blank" rel="noreferrer">OPEN PUBLIC PREVIEW ↗</a><span>CURATED SNAPSHOT · NOT THE PRIMARY DEVELOPMENT REPOSITORY</span></div></section><h2>Research principles</h2><div class="app-grid"><div class="app-card"><h3>Prediction ≠ measurement</h3><p>Model outputs and experimental observations remain distinct evidence types.</p></div><div class="app-card"><h3>Score ≠ probability</h3><p>A score is not described as a probability without an appropriate calibration.</p></div><div class="app-card"><h3>Absence ≠ inactivity</h3><p>Missing or unreported evidence is not proof that a compound is inactive.</p></div><div class="app-card"><h3>Provenance matters</h3><p>Source records, dataset versions and model identities should remain traceable.</p></div></div><p class="fine-print">NPN is under active development. The linked public repository is a curated, stage-specific preview and may be incomplete or behind the private development repository. External validation remains an open limitation. This is research software, not a clinical decision-support tool, diagnosis system or treatment recommendation service.</p>'},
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
    terminal:{title:"TERMINAL — COMMAND LINE",icon:">_",width:620,height:430,html:() => '<p class="app-kicker">07 / SYSTEM CONSOLE</p><div class="terminal-body"><div class="terminal-history" id="terminal-history">OokoukiBob [Version 2026.12]\nA tiny shell for navigating this personal desktop.\nType <b>help</b> to see available commands.\n\n</div><form class="terminal-input-row" id="terminal-form"><label for="terminal-input">&gt;</label><input id="terminal-input" autocomplete="off" spellcheck="false" aria-label="Terminal command"><button type="submit">RUN</button></form></div>'},
    collection:{title:"COLLECTION.EXE",icon:"▦",width:1100,height:860,html:() => '<div class="collection-game-app"><div class="collection-rpg-stage"><canvas class="collection-game-canvas" width="640" height="400" tabindex="0" aria-label="Pixel RPG exhibition hall. Use WASD or arrow keys to move, E to inspect exhibits."></canvas><div class="collection-mobile-pad"><button data-move="up" type="button">▲</button><div><button data-move="left" type="button">◀</button><button data-move="down" type="button">▼</button><button data-move="right" type="button">▶</button></div><button class="collection-mobile-inspect" type="button" aria-label="Inspect nearby exhibit">E / INSPECT</button></div><div class="collection-rpg-caption">OBJECT ARCHIVE · EXPLORE THE HALL AND APPROACH A DISPLAY</div></div><div class="collection-footer">6 EXHIBITS · WASD / ARROWS TO MOVE · E / SPACE TO INSPECT · ESC TO CLOSE DETAILS</div></div>'}
  };

  function notify(message){
    const zhMessages={"Audio could not be loaded. Try again.":"音频加载失败，请重试。","Desktop session restarted.":"桌面会话已重启。","Desktop refreshed.":"桌面已刷新。"};
    toast.textContent=currentLanguage==="zh"?(zhMessages[message]||message):message;toast.classList.add("show");clearTimeout(toastTimer);
    toastTimer=setTimeout(()=>toast.classList.remove("show"),2200);
  }
  function focusWindow(win){
    if(!win||!win.isConnected)return;
    zIndex+=1;win.style.zIndex=zIndex;activeWindow=win;
    $$(".app-window").forEach(w=>w.classList.toggle("focused",w===win));
    $$(".task-app").forEach(b=>b.classList.toggle("active",b.dataset.window===win.dataset.window));
  }
  function makeDraggable(win,bar){
    if(touchLike)return;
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
    bar.addEventListener("dblclick",e=>{if(e.target.closest(".window-control"))return;toggleMaximize(win);});
  }
  function toggleMaximize(win){
    win.classList.toggle("maximized");
    if(!win.classList.contains("maximized")){win.style.left="50%";win.style.top="50%";win.style.transform="translate(-50%,-50%)";}
    focusWindow(win);
  }
  function closeWindow(win){
    if(!win)return;
    const id=win.dataset.window;window.unmountCollectionGame?.(win);win.remove();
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
    localizeTree(win);
    const task=document.createElement("button");task.className="task-app";task.dataset.window=id;task.innerHTML='<i>'+app.icon+'</i><span>'+app.title.replace(".EXE","").replace(" — COMMAND LINE","")+'</span>';task.title="Minimize / restore "+app.title;taskApps.append(task);
    localizeTree(task);
    task.addEventListener("click",()=>{if(win.classList.contains("minimized")){win.classList.remove("minimized");focusWindow(win);}else if(activeWindow===win){minimizeWindow(win);}else focusWindow(win);});
    win.querySelectorAll(".window-control").forEach(button=>button.addEventListener("click",event=>event.stopPropagation()));
    $(".close",win).addEventListener("click",()=>closeWindow(win));
    $(".minimize",win).addEventListener("click",()=>minimizeWindow(win));
    $(".maximize",win).addEventListener("click",()=>toggleMaximize(win));
    win.addEventListener("pointerdown",()=>focusWindow(win));
    makeDraggable(win,$(".app-titlebar",win));focusWindow(win);
    if(id==="terminal")setupTerminal(win);
    if(id==="psydrugs")setupArchiveBrowser(win);
    if(id==="music")setupSatiePlayer(win);
    if(id==="collection")window.mountCollectionGame?.(win);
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
    $("#spotlight-type").textContent=currentLanguage==="zh"?({"DESKTOP + EMBEDDED":"桌面端 + 嵌入式","SCIENTIFIC SOFTWARE":"科学软件","MUSIC + WEB AUDIO":"音乐 + Web Audio","CREATIVE TOOLING":"创意工具","KNOWLEDGE + HARM REDUCTION":"知识库 + 减害","UPSTREAM GAME / CORE CONTRIBUTOR":"上游游戏项目 / 核心贡献者","MUSIC NOTATION / EDITOR":"乐谱编辑器 / 音乐表示","IMAGE / VIDEO TOOLING":"图像 / 视频工具","KNOWLEDGE + HARM REDUCTION":"知识库 + 减害"}[p.type]||p.type):p.type;
    $("#spotlight-title").textContent=p.name;
    $("#spotlight-desc").textContent=currentLanguage==="zh"?({"A flexible text-input toolkit that connects Windows, virtual keyboards and ESP32-S3 hardware for adaptable typing workflows.":"连接 Windows、虚拟键盘与 ESP32-S3 硬件的灵活文本输入工具，让不同输入方式协同工作。","An open computational workspace for exploring pharmacology data, tracing calculations and keeping results connected to their sources.":"用于探索药理学数据、追溯计算过程并保留结果来源的开放计算工作台。","A rhythm playground for unusual time signatures, layered patterns and custom accents—an offline metronome for exploring beyond the usual beat.":"一座节奏实验场：尝试非常规拍号、多层节奏与自定义重音，摆脱熟悉的节拍框架。","Turn a video into a looping mosaic inspired by GitHub contribution graphs, one animated square at a time.":"将视频变成灵感源自 GitHub 贡献图的循环动画，让每一格方块都动起来。","An archived community knowledge project about psychoactive substances, safer-use information and evidence-informed harm reduction.":"一份关于精神活性物质、安全信息与循证减害的社区知识档案。","A browser-based hospital shift simulation with 16 specialties, 1,832 simulated cases, day and night shifts, and a detailed clinical workflow. I contribute to the upstream project’s architecture and core gameplay systems.":"一款浏览器医院值班模拟游戏，包含 16 个科室、1,832 个模拟病例、白班与夜班及完整游戏流程。我参与上游项目的架构与核心玩法系统开发。","An early-stage interactive score editor built around a canonical musical model, with projections into staff notation, numbered notation and tablature.":"一个早期交互式乐谱编辑器，以统一音乐模型为核心，并投影为五线谱、简谱与指法谱。","A local-first Python desktop app and CLI that turns images and videos into colored ASCII art, with adjustable previews and export to ANSI, text, PNG and GIF.":"一款本地优先的 Python 桌面应用与命令行工具，可将图像和视频转换为彩色 ASCII 艺术，并支持可调预览以及 ANSI、文本、PNG 和 GIF 导出。","A community knowledge base about psychoactive substances, safer-use information and evidence-informed harm reduction, with substance guides, interaction resources and recovery information.":"一个关于精神活性物质、安全使用信息与循证减害的社区知识库，涵盖物质指南、相互作用资料与康复信息。","An archived upstream knowledge project about psychoactive substances, safer-use information and evidence-informed harm reduction. The associated website remains available at psydrugs.org.":"一个关于精神活性物质、安全使用信息与循证减害的上游知识项目，目前已归档；关联网站 psydrugs.org 仍可访问。"}[p.desc]||p.desc):p.desc;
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
    const date=new Intl.DateTimeFormat(currentLanguage==="zh"?"zh-CN":"en-US",{weekday:"short",month:"short",day:"numeric"}).format(now).toUpperCase();
    $("#clock").textContent=time;$("#tray-clock").textContent=time;$("#widget-clock").textContent=time;$("#widget-date").textContent=date;
  }
  updateClock();setInterval(updateClock,1000);

  // Browser-visible activity only; browsers do not expose host CPU or total system RAM.
  const activityStartedAt=Date.now();
  const activitySession=$("#activity-session");
  const activityNetwork=$("#activity-network");
  const activityMemoryValue=$("#activity-memory-value");
  const activityMemoryBar=$("#activity-memory-bar");
  const activityState=$("#activity-state");
  const activityStateDot=$("#activity-state-dot");
  function updateActivity(){
    const elapsed=Math.max(0,Math.floor((Date.now()-activityStartedAt)/1000));
    const hours=String(Math.floor(elapsed/3600)).padStart(2,"0");
    const minutes=String(Math.floor((elapsed%3600)/60)).padStart(2,"0");
    const seconds=String(elapsed%60).padStart(2,"0");
    if(activitySession)activitySession.textContent=hours+":"+minutes+":"+seconds;
    if(activityNetwork)activityNetwork.textContent=navigator.onLine?(currentLanguage==="zh"?"在线":"ONLINE"):(currentLanguage==="zh"?"离线":"OFFLINE");
    const memory=performance&&performance.memory;
    if(activityMemoryValue){
      if(memory&&Number.isFinite(memory.usedJSHeapSize)&&Number.isFinite(memory.jsHeapSizeLimit)){
        const used=memory.usedJSHeapSize/1048576,limit=memory.jsHeapSizeLimit/1048576;
        activityMemoryValue.textContent=used.toFixed(1)+" / "+Math.round(limit)+" MB";
        if(activityMemoryBar)activityMemoryBar.style.width=Math.min(100,Math.max(0,used/limit*100))+"%";
      }else{
        activityMemoryValue.textContent=currentLanguage==="zh"?"不可用":"UNAVAILABLE";
        if(activityMemoryBar)activityMemoryBar.style.width="0%";
      }
    }
    const active=document.visibilityState==="visible";
    if(activityState)activityState.textContent=active?(currentLanguage==="zh"?"页面活跃":"PAGE ACTIVE"):(currentLanguage==="zh"?"后台运行":"PAGE BACKGROUND");
    if(activityStateDot)activityStateDot.classList.toggle("is-idle",!active);
  }
  window.addEventListener("online",updateActivity);
  window.addEventListener("offline",updateActivity);
  document.addEventListener("visibilitychange",updateActivity);
  updateActivity();setInterval(updateActivity,1000);
  const desktopCat=$("#desktop-cat");
  desktopCat?.addEventListener("click",()=>{
    const peeking=desktopCat.classList.toggle("is-peeking");
    desktopCat.setAttribute("aria-pressed",String(peeking));
    desktopCat.setAttribute("aria-label",peeking?"Let the cat hide":"Let the cat peek out");
    desktopCat.title=peeking?"Click to let the cat hide":"Click to let the cat peek out";
  });
  const statuses=["SOFTWARE / SCIENCE","MUSIC / RHYTHM","STRANGE QUESTIONS","MAKING SMALL TOOLS"];
  const zhStatuses=["软件 / 科学","音乐 / 节奏","奇怪的问题","制作小工具"];
  let statusIndex=0;setInterval(()=>{$("#status-rotation").textContent=(currentLanguage==="zh"?zhStatuses:statuses)[++statusIndex%statuses.length];},4800);
})();