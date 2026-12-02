(() => {
  "use strict";
  const $ = (s, r=document) => r.querySelector(s);
  const catalog = [
    {id:"gpu",short:"GPU",name:"DUAL GeForce RTX 4070 SUPER",model:"ASUS DUAL · NVIDIA Ada Lovelace",category:"COMPUTING / GRAPHICS",description:"A compact dual-fan graphics card. The first fully modelled exhibit in this collection; the shroud, twin fans, heatsink body and PCI bracket are represented in a deliberately chunky voxel style.",specs:[["GPU","GeForce RTX 4070 SUPER"],["COOLER","ASUS DUAL · 2 fans"],["MEMORY","12 GB GDDR6X"],["FORM","Dual-slot class"]]},
    {id:"trbx",short:"BASS 01",name:"TRBX304 · White",model:"Yamaha · 4-string electric bass",category:"INSTRUMENTS / BASS",description:"A white TRBX-series bass with a sculpted double-cutaway body, twin humbuckers, long neck and compact control cluster.",specs:[["MODEL","TRBX304"],["FINISH","White"],["STRINGS","4"],["MAKER","Yamaha"]]},
    {id:"pinkmist",short:"BASS 02",name:"Fusion II · Pink Mist",model:"2026 Collection · 日芬融合二代",category:"INSTRUMENTS / BASS",description:"The 2026 Collection Pink Mist finish. The silhouette is represented in voxel form; small hardware details can be refined against product photographs later.",specs:[["COLLECTION","2026 Collection"],["FINISH","Pink Mist"],["STRINGS","4"],["MODEL","Fusion II"]]},
    {id:"macbook",short:"MAC",name:"MacBook Air M4 · Silver",model:"Apple · 13-inch class notebook",category:"COMPUTING / LAPTOP",description:"A silver, fanless notebook shown open, with a dark display, keyboard deck, trackpad and thin tapered chassis.",specs:[["CHIP","Apple M4"],["FINISH","Silver"],["FORM","MacBook Air"],["GENERATION","M4"]]},
    {id:"stm32",short:"STM32",name:"地阔星 · STM32F103",model:"嘉立创 · STM32F103C8T6 development board",category:"ELECTRONICS / MCU",description:"A compact blue development board based on STM32F103C8T6, with central MCU, dual pin rows and USB/power components. Board revision details remain approximate.",specs:[["MCU","STM32F103C8T6"],["BOARD","立创·地阔星"],["LOGIC","3.3 V"],["TYPE","Development board"]]},
    {id:"esp32",short:"ESP32",name:"ESP32-S3 N16R8",model:"Espressif · DevKitC-1 original layout",category:"ELECTRONICS / MCU",description:"The original ESP32-S3-DevKitC-1 layout, represented with its module, dual pin headers, USB connectors and antenna end. Not a generic ESP32 carrier board.",specs:[["MODULE","ESP32-S3-WROOM-1"],["FLASH","16 MB"],["PSRAM","8 MB"],["LAYOUT","Original DevKitC-1"]]}
  ];
  let THREE = null, opened = null, renderer = null, scene = null, camera = null, modelRoot = null, frame = 0, selected = 0, drag = null, resizeObserver = null;
  const palette = {ink:0x15121d,pink:0xe94d9d,cyan:0x58e8df,cream:0xf4e7d2,white:0xe8e8e5,black:0x171820,metal:0x7d8794,pcb:0x245c50,blue:0x2765a3};
  function material(color, extra={}) { return new THREE.MeshStandardMaterial({color,roughness:.82,metalness:0.12,...extra}); }
  function box(parent,x,y,z,w,h,d,color,extra={}) {
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material(color,extra));
    mesh.position.set(x,y,z); mesh.castShadow=true; mesh.receiveShadow=true; parent.add(mesh); return mesh;
  }
  function cylinder(parent,x,y,z,r,depth,color,axis="y",segments=16) {
    const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r,r,depth,segments),material(color,{metalness:.35}));
    mesh.position.set(x,y,z); if(axis==="z")mesh.rotation.x=Math.PI/2; if(axis==="x")mesh.rotation.z=Math.PI/2;
    mesh.castShadow=true;parent.add(mesh);return mesh;
  }
  function voxel(parent,x,y,z,color,size=.11){return box(parent,x,y,z,size,size,size,color);}
  function makeGPU(parent) {
    const g=new THREE.Group(); parent.add(g);
    // Main dual-slot shroud and exposed heatsink edge.
    box(g,0,0,0,2.55,.38,.94,0x252832);
    box(g,0,-.22,0,2.42,.10,.86,0x11141c);
    box(g,0,.205,0,2.42,.055,.84,0x414653);
    // Twin fans, front-facing toward camera (+Z).
    for (const x of [-.62,.62]) {
      cylinder(g,x,.015,.49,.365,.055,0x0c0e14,"z",24);
      cylinder(g,x,.015,.53,.295,.035,0x69717b,"z",24);
      cylinder(g,x,.015,.555,.105,.045,0x202631,"z",20);
      for(let i=0;i<8;i++){
        const a=i*Math.PI/4;
        const blade=box(g,x+Math.cos(a)*.205,.015+Math.sin(a)*.205,.579,.17,.055,.025,0x252d39);
        blade.rotation.z=a+.32;
      }
      cylinder(g,x,.015,.61,.055,.035,0xb8c2cc,"z",16);
    }
    // Top edge, PCI bracket and connector accents.
    box(g,0,.245,-.40,2.45,.06,.08,0x8c96a2);
    box(g,-1.31,-.03,0,.10,.47,.91,0x9299a2);
    for(let i=0;i<6;i++)box(g,-1.34,-.14,-.32+i*.12,.035,.11,.035,0xd2b16d);
    box(g,.05,-.25,-.39,.72,.055,.12,0xc4a45c);
    for(let i=0;i<5;i++)box(g,.65+i*.12,.25,-.43,.06,.035,.035,0x58e8df);
    // Pixel accents on the backplate.
    for(let i=0;i<8;i++)voxel(g,-1.02+i*.13,.25,.43,i%2?0x69717b:0x353b46,.075);
    g.rotation.y=-.18; g.rotation.x=.05; return g;
  }
  function makeBass(parent,pink=false){
    const g=new THREE.Group();parent.add(g);
    const bodyColor=pink?0xe98fb5:0xf0eee9, dark=pink?0x8e426c:0x34343b;
    // Blocky double-cutaway body silhouette.
    box(g,0,0,0,.88,.22,.56,bodyColor);
    box(g,-.31,.16,0,.48,.12,.56,bodyColor);box(g,.31,.16,0,.48,.12,.56,bodyColor);
    box(g,-.36,-.16,0,.42,.12,.56,bodyColor);box(g,.36,-.16,0,.42,.12,.56,bodyColor);
    box(g,0,-.31,0,.42,.18,.54,bodyColor);
    box(g,0,.02,.30,.45,.035,.06,dark);
    // Neck and fretboard.
    box(g,0,.76,0,.19,1.55,.16,0x9b704c);
    box(g,0,.76,.095,.16,1.52,.035,0x292b32);
    for(let i=0;i<13;i++)box(g,0,.12+i*.105,.119,.17,.018,.018,0xc4c8cc);
    box(g,0,1.57,0,.28,.12,.2,bodyColor);
    for(let i=0;i<4;i++){box(g,-.055+i*.037,.83,.145,.009,1.7,.009,0xd7d9db);}
    // Two pickups, bridge, knobs and tuning pegs.
    for(const y of [-.16,.06]){box(g,0,y,.34,.34,.095,.07,0x151820);for(let i=0;i<4;i++)voxel(g,-.12+i*.08,y,.38,0x8c929c,.035);}
    box(g,0,-.29,.32,.38,.055,.09,0xb7bec5);
    for(let i=0;i<3;i++)cylinder(g,.26+i*.08,-.25,.33,.035,.04,0xc4c8cc,"z",10);
    for(let i=0;i<4;i++){box(g,-.10+i*.065,1.58,.02,.06,.07,.12,0x9da5ae);box(g,-.19+i*.12,1.58,.02,.10,.035,.035,0xc5cbd0);}
    g.rotation.x=-.03;g.rotation.z=-.12;return g;
  }
  function makeMac(parent){
    const g=new THREE.Group();parent.add(g);
    box(g,0,0,0,1.8,.10,1.12,0xb7bdc5);
    box(g,0,.065,0,1.76,.025,1.08,0x777f8a);
    box(g,0,.09,.17,.65,.012,.43,0x252a34);
    // Keyboard keycaps as individual pixels.
    for(let r=0;r<4;r++)for(let c=0;c<13;c++)box(g,-.72+c*.12,.105,-.39+r*.105,.085,.018,.065,0x343944);
    box(g,0,.108,-.02,.42,.018,.28,0x929aa4);
    // Open display, hinge and bezel.
    const screen=new THREE.Group();g.add(screen);screen.position.set(0,.08,-.51);screen.rotation.x=-.20;
    box(screen,0,.56,0,1.8,1.12,.075,0xb5bbc4);
    box(screen,0,.56,.044,1.72,1.04,.018,0x111620);
    box(screen,0,.56,.057,1.54,.88,.008,0x25394b);
    voxel(screen,0,.56,.07,0x58e8df,.12);return g;
  }
  function makeBoard(parent,esp=false){
    const g=new THREE.Group();parent.add(g);const boardColor=esp?0x1f5c4e:0x2463a6;
    box(g,0,0,0,1.08,.075,2.12,boardColor);
    // Through-hole header rails.
    for(const x of [-.43,.43]){
      box(g,x,.085,0,.12,.10,1.95,0x20262c);
      for(let i=0;i<18;i++)voxel(g,x,.15,-.88+i*.103,0xd4c4a0,.045);
    }
    if(esp){
      box(g,0,.13,.18,.72,.15,.96,0x30343c);box(g,0,.23,.18,.65,.035,.85,0x171b24);
      box(g,0,.32,.18,.34,.035,.42,0x9aa6ad);
      box(g,0,.12,-.76,.35,.16,.25,0x171a20);
      box(g,0,.12,-.96,.46,.13,.13,0x9ba4ae);
      box(g,0,.12,.94,.40,.15,.20,0x171a20);
      // Antenna end / module shield.
      box(g,0,.18,-.12,.82,.10,.56,0xbac2c8);
      for(let i=0;i<5;i++)voxel(g,-.30+i*.15,.24,-.12,0x68727d,.07);
    }else{
      box(g,0,.14,0,.48,.14,.58,0x151a22);box(g,0,.22,0,.34,.035,.42,0x4d5662);
      box(g,0,.13,.78,.35,.14,.28,0x171a20);box(g,0,.13,-.82,.42,.13,.22,0x171a20);
      box(g,-.23,.13,-.35,.18,.13,.18,0xaaaeb5);box(g,.25,.13,.36,.18,.13,.18,0xaaaeb5);
    }
    for(let i=0;i<10;i++)voxel(g,-.35+(i%5)*.17,.09,-.68+Math.floor(i/5)*1.35,i%2?0xd1b36c:0x222b31,.06);
    return g;
  }
  function addVoxelRoom(){
    const floor= new THREE.Mesh(new THREE.PlaneGeometry(200,200),material(0x21172b));floor.rotation.x=-Math.PI/2;floor.position.y=-.72;floor.receiveShadow=true;scene.add(floor);
    const grid=new THREE.GridHelper(30,60,0x9b4c83,0x4a315d);grid.position.y=-.70;scene.add(grid);
    for(let i=-5;i<=5;i++){
      box(scene,i*1.7,-.35,-3.4,.04,.7,.04,i%2?0x643d70:0x315d69);
      box(scene,i*1.7,-.69,-3.4,.38,.06,.38,0x3b2349);
    }
    // floating square particles
    for(let i=0;i<34;i++){const s=.025+(i%3)*.018;box(scene,((i*17)%23-11)*.32,.2+(i%7)*.22,-2.2-(i%5)*.35,s,s,s,i%3?0x75416f:0x3b9993);}
  }
  function buildModel(index){
    if(modelRoot){scene.remove(modelRoot);modelRoot.traverse(o=>{o.geometry?.dispose();if(o.material&&!Array.isArray(o.material))o.material.dispose();});}
    modelRoot=new THREE.Group();scene.add(modelRoot);
    const id=catalog[index].id;
    if(id==="gpu")makeGPU(modelRoot);
    else if(id==="trbx")makeBass(modelRoot,false);
    else if(id==="pinkmist")makeBass(modelRoot,true);
    else if(id==="macbook")makeMac(modelRoot);
    else if(id==="stm32")makeBoard(modelRoot,false);
    else makeBoard(modelRoot,true);
    // Display plinth.
    box(modelRoot,0,-.48,0,2.95,.22,1.8,0x34233f);
    box(modelRoot,0,-.35,0,2.78,.08,1.65,0x6c3d6b);
    for(const x of [-1.32,1.32])for(const z of [-.72,.72])voxel(modelRoot,x,-.20,z,0x58e8df,.07);
    modelRoot.position.y=.0;
  }
  function resize(){
    if(!renderer||!opened)return;
    const rect=opened.querySelector(".collection-stage-wrap").getBoundingClientRect();
    if(rect.width<2||rect.height<2)return;
    const scale=Math.min(1,window.devicePixelRatio||1);
    renderer.setSize(Math.max(1,Math.floor(rect.width*.72)),Math.max(1,Math.floor(rect.height*.72)),false);
    renderer.domElement.style.width="100%";renderer.domElement.style.height="100%";
    camera.aspect=rect.width/rect.height;camera.updateProjectionMatrix();
  }
  function renderInfo(){
    const item=catalog[selected];
    $("#collection-name",opened).textContent=item.name;
    $("#collection-model",opened).textContent=item.model;
    $("#collection-kicker",opened).textContent=item.category;
    $("#collection-count",opened).textContent=String(selected+1).padStart(2,"0")+" / "+String(catalog.length).padStart(2,"0");
    $("#collection-description",opened).textContent=item.description;
    $("#collection-specs",opened).replaceChildren(...item.specs.map(([k,v])=>{const row=document.createElement("div");row.className="collection-spec";const a=document.createElement("span"),b=document.createElement("b");a.textContent=k;b.textContent=v;row.append(a,b);return row;}));
    $$(".collection-select button",opened).forEach((b,i)=>b.setAttribute("aria-pressed",String(i===selected)));
    buildModel(selected);
  }
  function select(n){selected=(n+catalog.length)%catalog.length;renderInfo();}
  function animate(){
    if(!renderer||!opened?.isConnected)return;
    frame=requestAnimationFrame(animate);
    if(modelRoot&&!drag)modelRoot.rotation.y+=.003;
    renderer.render(scene,camera);
  }
  async function init3D(){
    THREE=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js");
    if(!opened?.isConnected)return;
    scene=new THREE.Scene();scene.background=new THREE.Color(0x100d18);scene.fog=new THREE.Fog(0x100d18,9,19);
    camera=new THREE.PerspectiveCamera(34,1,.1,80);camera.position.set(4.8,3.5,6.5);camera.lookAt(0,.15,0);
    renderer=new THREE.WebGLRenderer({antialias:false,alpha:false,powerPreference:"low-power"});
    renderer.setPixelRatio(1);renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
    renderer.outputColorSpace=THREE.SRGBColorSpace;
    const wrap=opened.querySelector(".collection-stage-wrap");wrap.querySelector(".collection-fallback")?.remove();
    wrap.append(renderer.domElement);renderer.domElement.className="collection-stage";
    scene.add(new THREE.HemisphereLight(0xe8c9e8,0x1c1728,2.0));
    const key=new THREE.DirectionalLight(0xffc9e4,3.2);key.position.set(4,7,5);key.castShadow=true;scene.add(key);
    const fill=new THREE.PointLight(0x58e8df,22,12);fill.position.set(-4,2,1);scene.add(fill);
    addVoxelRoom();renderInfo();
    resizeObserver=new ResizeObserver(resize);resizeObserver.observe(wrap);resize();
    const canvas=renderer.domElement;
    canvas.addEventListener("pointerdown",e=>{drag={x:e.clientX,y:e.clientY,rot:modelRoot.rotation.y};canvas.setPointerCapture(e.pointerId);});
    canvas.addEventListener("pointermove",e=>{if(!drag)return;modelRoot.rotation.y=drag.rot+(e.clientX-drag.x)*.009;modelRoot.rotation.x=Math.max(-.35,Math.min(.35,(e.clientY-drag.y)*.004));});
    const stop=()=>drag=null;canvas.addEventListener("pointerup",stop);canvas.addEventListener("pointercancel",stop);
    canvas.addEventListener("wheel",e=>{e.preventDefault();camera.position.multiplyScalar(e.deltaY>0?1.08:.93);camera.position.clampLength(4.5,12);},{passive:false});
    animate();
  }
  function cleanup(){
    cancelAnimationFrame(frame);resizeObserver?.disconnect();resizeObserver=null;
    if(renderer){renderer.dispose();renderer.domElement.remove();renderer=null;}
    scene=null;camera=null;modelRoot=null;drag=null;
  }
  function close(){cleanup();opened?.remove();opened=null;}
  function open(){
    if(opened){opened.classList.remove("is-hidden");return;}
    opened=document.createElement("section");opened.className="collection-window";
    opened.setAttribute("role","dialog");opened.setAttribute("aria-label","Pixel Object Archive");
    opened.innerHTML='<header class="collection-titlebar"><i class="collection-led"></i><strong>OBJECT_ARCHIVE.EXE // PIXEL GALLERY</strong><span class="collection-kicker-small">BUILD 01</span><button class="collection-close" type="button" aria-label="Close archive">×</button></header><div class="collection-body"><div class="collection-stage-wrap"><div class="collection-stage-label">PERSONAL OBJECT ARCHIVE / 3D VIEW</div><div class="collection-fallback">LOADING VOXEL EXHIBITION...<br>WEBGL INITIALIZATION</div><div class="collection-stage-hint">DRAG TO ROTATE · SCROLL TO ZOOM</div></div><aside class="collection-side"><div class="collection-kicker" id="collection-kicker"></div><div class="collection-count" id="collection-count"></div><h1 class="collection-name" id="collection-name"></h1><div class="collection-model" id="collection-model"></div><p class="collection-description" id="collection-description"></p><div class="collection-specs" id="collection-specs"></div><div class="collection-controls"><button type="button" id="collection-prev">← PREV</button><button type="button" id="collection-next">NEXT →</button></div><div class="collection-select">'+catalog.map((x,i)=>'<button type="button" data-index="'+i+'" aria-label="'+x.name+'" aria-pressed="false">'+String(i+1).padStart(2,"0")+'</button>').join("")+'</div></aside></div><footer class="collection-footer">6 PHYSICAL OBJECTS · PROCEDURAL VOXEL MODELS · PERSONAL COLLECTION</footer>';
    $("#window-layer")?.append(opened);
    opened.querySelector(".collection-close").addEventListener("click",close);
    opened.querySelector("#collection-prev").addEventListener("click",()=>select(selected-1));
    opened.querySelector("#collection-next").addEventListener("click",()=>select(selected+1));
    opened.querySelectorAll(".collection-select button").forEach(b=>b.addEventListener("click",()=>select(Number(b.dataset.index))));
    opened.addEventListener("keydown",e=>{if(e.key==="Escape")close();if(e.key==="ArrowLeft")select(selected-1);if(e.key==="ArrowRight")select(selected+1);});
    selected=0;
    init3D().catch(err=>{const fallback=opened?.querySelector(".collection-fallback");if(fallback)fallback.textContent="3D VIEW UNAVAILABLE · "+(err?.message||"WebGL or module loading failed")+". The archive still needs a WebGL-capable browser and access to the Three.js CDN.";});
  }
  function bindLaunchers(){
    document.querySelectorAll('[data-app="collection"]').forEach(el=>el.addEventListener("click",open));
    document.addEventListener("keydown",e=>{if(e.key==="Escape"&&opened)close();});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bindLaunchers,{once:true});else bindLaunchers();
})();