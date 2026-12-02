(() => {
  "use strict";
  const $=(q,r=document)=>r.querySelector(q), $$=(q,r=document)=>[...r.querySelectorAll(q)];
  const catalog=[
    {id:"gpu",short:"GPU",name:"DUAL GeForce RTX 4070 SUPER",model:"ASUS DUAL · NVIDIA Ada Lovelace",category:"COMPUTING / GRAPHICS",description:"A compact dual-fan graphics card. Its twin fans, angular shroud, heatsink body and PCI bracket are represented in a chunky voxel model.",specs:[["GPU","GeForce RTX 4070 SUPER"],["COOLER","ASUS DUAL · 2 fans"],["MEMORY","12 GB GDDR6X"],["FORM","Dual-slot class"]]},
    {id:"trbx",short:"BASS 01",name:"TRBX304 · White",model:"Yamaha · 4-string electric bass",category:"INSTRUMENTS / BASS",description:"A white TRBX-series bass with a sculpted double-cutaway body, twin humbuckers, long neck and compact control cluster.",specs:[["MODEL","TRBX304"],["FINISH","White"],["STRINGS","4"],["MAKER","Yamaha"]]},
    {id:"pinkmist",short:"BASS 02",name:"Fusion II · Pink Mist",model:"2026 Collection · 日芬融合二代",category:"INSTRUMENTS / BASS",description:"The 2026 Collection Pink Mist finish. The silhouette is represented in voxel form; small hardware details can be refined against product photographs later.",specs:[["COLLECTION","2026 Collection"],["FINISH","Pink Mist"],["STRINGS","4"],["MODEL","Fusion II"]]},
    {id:"macbook",short:"MAC",name:"MacBook Air M4 · Silver",model:"Apple · Silver",category:"COMPUTING / LAPTOP",description:"A silver, fanless notebook shown open, with a dark display, keyboard deck, trackpad and thin tapered chassis.",specs:[["CHIP","Apple M4"],["FINISH","Silver"],["FORM","MacBook Air"],["GENERATION","M4"]]},
    {id:"stm32",short:"STM32",name:"地阔星 · STM32F103",model:"嘉立创 · STM32F103C8T6 development board",category:"ELECTRONICS / MCU",description:"A compact blue development board based on STM32F103C8T6, with central MCU, dual pin rows and USB/power components. Board revision details remain approximate.",specs:[["MCU","STM32F103C8T6"],["BOARD","立创·地阔星"],["LOGIC","3.3 V"],["TYPE","Development board"]]},
    {id:"esp32",short:"ESP32",name:"ESP32-S3 N16R8",model:"Espressif · DevKitC-1 original layout",category:"ELECTRONICS / MCU",description:"The original ESP32-S3-DevKitC-1 layout, represented with its module, dual pin headers, USB connectors and antenna end.",specs:[["MODULE","ESP32-S3-WROOM-1"],["FLASH","16 MB"],["PSRAM","8 MB"],["LAYOUT","Original DevKitC-1"]]}
  ];
  let opened=null,gameCanvas=null,gameCtx=null,raf=0,lastTime=0,keys=new Set(),player={x:7,y:9.2,dir:"up",moving:false,step:0},nearby=-1,detail=null,visited=new Set();
  let THREE=null,viewerRenderer=null,viewerScene=null,viewerCamera=null,viewerRoot=null,viewerFrame=0,viewerDrag=null,viewerObserver=null;
  const stands=[{x:3,y:3},{x:10,y:3},{x:3,y:7},{x:10,y:7},{x:6,y:2},{x:7,y:8}];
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

  function buildModel(index){
    if(viewerRoot){viewerScene.remove(viewerRoot);viewerRoot.traverse(o=>{o.geometry?.dispose();if(o.material&&!Array.isArray(o.material))o.material.dispose();});}
    viewerRoot=new THREE.Group();viewerScene.add(viewerRoot);
    const id=catalog[index].id;
    if(id==="gpu")makeGPU(viewerRoot);else if(id==="trbx")makeBass(viewerRoot,false);else if(id==="pinkmist")makeBass(viewerRoot,true);else if(id==="macbook")makeMac(viewerRoot);else makeBoard(viewerRoot,id==="esp32");
    box(viewerRoot,0,-.48,0,2.95,.22,1.8,0x34233f);box(viewerRoot,0,-.35,0,2.78,.08,1.65,0x6c3d6b);
    for(const x of [-1.32,1.32])for(const z of [-.72,.72])voxel(viewerRoot,x,-.20,z,0x58e8df,.07);
  }
  function project(x,y){return {x:320+(x-y)*20,y:44+(x+y)*10};}
  function diamond(ctx,x,y,rx,ry,color,stroke){ctx.beginPath();ctx.moveTo(x,y-ry);ctx.lineTo(x+rx,y);ctx.lineTo(x,y+ry);ctx.lineTo(x-rx,y);ctx.closePath();ctx.fillStyle=color;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1;ctx.stroke();}}
  function rect(ctx,x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));}
  function drawFloor(ctx){
    rect(ctx,0,0,640,400,"#171321");
    // dark outer void and checkerboard gallery floor
    for(let y=0;y<10;y++)for(let x=0;x<14;x++){const p=project(x,y);diamond(ctx,p.x,p.y,20,10,(x+y)%2?"#45334f":"#392b47","#624365");}
    // Differentiated museum wings.
    for(let y=1;y<9;y++)for(let x=1;x<5;x++){const p=project(x,y);diamond(ctx,p.x,p.y,19,9,"#493248");}
    for(let y=1;y<9;y++)for(let x=9;x<13;x++){const p=project(x,y);diamond(ctx,p.x,p.y,19,9,"#303b50");}
    for(let y=3;y<8;y++)for(let x=5;x<9;x++){const p=project(x,y);diamond(ctx,p.x,p.y,19,9,"#3c3a50");}
    const sign=(x,y,label,color)=>{const p=project(x,y);rect(ctx,p.x-32,p.y-45,64,13,"#21172d");rect(ctx,p.x-32,p.y-45,64,2,color);ctx.font="7px monospace";ctx.textAlign="center";ctx.fillStyle="#f4e3f0";ctx.fillText(label,p.x,p.y-36);ctx.textAlign="left";};
    sign(3,1,"MUSIC WING","#e58ab7");sign(10,1,"TECH WING","#7ee6df");sign(7,4,"MAKER LAB","#b8a0e9");
    // perimeter walls with pixel trim
    for(let x=0;x<14;x++){const p=project(x,-.15);diamond(ctx,p.x,p.y-12,20,12,"#8b557f","#c17da8");rect(ctx,p.x-19,p.y-23,38,7,"#74476e");}
    for(let y=0;y<10;y++){const p=project(-.15,y);diamond(ctx,p.x,p.y-12,20,12,"#6e456d","#b16b9a");}
    // rear wall panels and stained-glass pixel windows
    rect(ctx,70,20,500,14,"#523454");rect(ctx,70,34,500,4,"#d17aaa");
    for(let i=0;i<8;i++){rect(ctx,88+i*62,24,30,5,i%2?"#5ce4dc":"#d67fae");}
    // entrance carpet
    const p=project(7,9);diamond(ctx,p.x,p.y,42,20,"#7d315f","#e18bb7");
    diamond(ctx,p.x,p.y-1,30,14,"#a64c79","#f0b0ce");
    // Architectural props are rendered in the world depth pass, not baked into the floor.
    // This lets the player pass behind pillars and benches naturally.
    ctx.font="8px monospace";ctx.fillStyle="#f6c5df";ctx.textAlign="center";ctx.fillText("ENTRANCE",320,386);ctx.textAlign="left";
  }
  function drawItemPixel(ctx,index,x,y){
    ctx.save();ctx.translate(x,y);
    if(index===0){rect(ctx,-13,-13,26,9,"#343b4a");rect(ctx,-11,-18,22,5,"#252a35");for(const dx of [-6,6]){ctx.fillStyle="#111722";ctx.beginPath();ctx.arc(dx,-8,5,0,Math.PI*2);ctx.fill();ctx.fillStyle="#8994a5";ctx.fillRect(dx-2,-10,4,4);}}
    else if(index===1||index===2){const c=index===1?"#f0eee8":"#e98fb5";rect(ctx,-3,-19,6,25,"#8f6a4d");rect(ctx,-9,-7,18,12,c);rect(ctx,-7,-13,14,7,c);rect(ctx,-4,-20,8,5,c);rect(ctx,-2,-17,4,18,"#272936");rect(ctx,-6,-5,12,2,"#34343b");}
    else if(index===3){rect(ctx,-13,-15,26,18,"#b9c2cb");rect(ctx,-12,-28,24,15,"#9ba7b5");rect(ctx,-10,-26,20,11,"#24354a");rect(ctx,-8,-2,16,2,"#7e8792");}
    else {rect(ctx,-7,-22,14,26,index===4?"#2a65a6":"#24604f");rect(ctx,-5,-18,10,12,"#202832");rect(ctx,-12,-19,4,22,"#c4b68f");rect(ctx,8,-19,4,22,"#c4b68f");rect(ctx,-3,-7,6,5,"#aab5bf");}
    ctx.restore();
  }
  function drawStand(ctx,index){
    const s=stands[index],p=project(s.x,s.y),active=nearby===index;
    if(active){ctx.globalAlpha=.35;diamond(ctx,p.x,p.y-10,31,17,"#58e8df");ctx.globalAlpha=1;}
    diamond(ctx,p.x,p.y+1,20,10,"#22192c","#11101a");
    rect(ctx,p.x-16,p.y-18,32,17,"#49314e");rect(ctx,p.x-18,p.y-21,36,5,active?"#58e8df":"#a85f91");
    drawItemPixel(ctx,index,p.x,p.y-24);
    rect(ctx,p.x-18,p.y-32,36,3,"#f1c7e1");
    // nameplate
    rect(ctx,p.x-16,p.y+9,32,6,"#241a2e");rect(ctx,p.x-12,p.y+11,24,2,visited.has(index)?"#58e8df":"#d88ab6");
    if(active){ctx.font="7px monospace";ctx.textAlign="center";ctx.fillStyle="#8ff4e9";ctx.fillText("!",p.x,p.y-38);ctx.textAlign="left";}
  }
  function drawMurasame(ctx,x,y,dir,step,moving=false){
    // A compact hand-authored pixel sprite: silver hair, dark ribbon, shrine maiden outfit.
    const px=2,py=2;ctx.save();ctx.translate(Math.round(x-16),Math.round(y-42));
    const R=(a,b,w,h,c)=>rect(ctx,a*px,b*py,w*px,h*py,c);
    const hair="#d9dce8",shade="#9298b4",light="#f6f2fa",red="#a82e4f",red2="#d34c68",white="#f4eee9",skin="#f2c9b9",dark="#282438";
    // long hair behind shoulders
    R(3,4,3,11,shade);R(4,3,8,12,hair);R(10,5,3,10,shade);R(5,13,2,4,light);R(10,13,2,4,light);
    // ribbon
    R(3,1,3,2,dark);R(1,2,3,2,red);R(6,1,2,2,dark);R(7,2,3,2,red);
    // face and fringe
    R(4,3,7,5,hair);R(5,5,6,4,skin);R(5,4,6,2,hair);R(9,5,2,2,shade);
    R(6,7,1,1,dark);R(9,7,1,1,dark);
    // white sleeves
    R(2,9,3,4,white);R(10,9,3,4,white);R(1,11,3,2,red2);R(11,11,3,2,red2);
    // red hakama and waist
    R(5,9,5,2,red2);R(4,11,7,5,red);R(5,12,2,4,red2);R(8,12,2,4,"#7d203e");
    // step animation and shoes
    const lift=moving&&step%2?1:0;R(4,16-lift,3,2,dark);R(9,16-(moving?1-lift:0),3,2,dark);
    // directional cue: hair ribbons / face visibility
    if(dir==="up"){R(5,5,5,3,shade);R(5,8,5,2,hair);}
    else if(dir==="left"){R(4,6,2,2,shade);R(10,7,1,1,dark);}
    else if(dir==="right"){R(10,6,2,2,shade);R(6,7,1,1,dark);}
    ctx.restore();
  }
  function drawHud(ctx){
    rect(ctx,8,8,208,31,"#17101fdc");rect(ctx,8,8,208,2,"#df8bb9");rect(ctx,8,37,208,2,"#6e477a");
    ctx.font="8px monospace";ctx.fillStyle="#8cf3e8";ctx.fillText("MURASAME // OBJECT ARCHIVE",16,21);ctx.fillStyle="#f2dced";ctx.fillText("WASD / ARROWS  MOVE   E  INSPECT",16,32);
    rect(ctx,516,8,116,25,"#17101fdc");ctx.fillStyle="#f1c9df";ctx.fillText("DISCOVERED  "+visited.size+" / "+catalog.length,524,24);
    const screenX=player.x-player.y;const wing=screenX<1?"MUSIC WING":screenX>5?"TECH WING":"MAKER LAB";rect(ctx,516,39,116,17,"#17101fdc");ctx.fillStyle="#8ff4e9";ctx.font="7px monospace";ctx.fillText(wing,524,50);
    if(nearby>=0){const item=catalog[nearby];rect(ctx,174,350,292,38,"#17101fee");rect(ctx,174,350,292,2,"#58e8df");ctx.fillStyle="#fff0f8";ctx.font="bold 10px monospace";ctx.textAlign="center";ctx.fillText("["+item.short+"]  "+item.name,320,366);ctx.fillStyle="#58e8df";ctx.font="9px monospace";ctx.fillText("PRESS  E  /  SPACE  TO INSPECT",320,380);ctx.textAlign="left";}
    else {ctx.fillStyle="#c8b0c8";ctx.font="8px monospace";ctx.fillText("WANDER AROUND · FIND THE SIX EXHIBITS",16,389);}
  }
  function drawMinimap(ctx){
    const x=535,y=275,w=92,h=66;rect(ctx,x,y,w,h,"#17101fe8");rect(ctx,x,y,w,2,"#d77cac");
    ctx.font="7px monospace";ctx.fillStyle="#cdb2c9";ctx.fillText("FLOOR PLAN",x+6,y+10);
    for(let i=0;i<stands.length;i++){const p=stands[i];rect(ctx,x+8+p.x*5,y+16+p.y*4,4,4,visited.has(i)?"#58e8df":"#d77cac");}
    rect(ctx,x+8+player.x*5-1,y+16+player.y*4-1,5,5,"#fff2a8");
    rect(ctx,x+7,y+59,4,2,"#58e8df");ctx.fillStyle="#bfa9bc";ctx.fillText("YOU",x+14,y+62);
  }
  const architecture=[
    {kind:"pillar",x:1,y:1},{kind:"pillar",x:12,y:1},{kind:"pillar",x:1,y:8},{kind:"pillar",x:12,y:8},
    {kind:"lamp",x:4,y:1},{kind:"lamp",x:9,y:1},{kind:"lamp",x:4,y:8},{kind:"lamp",x:9,y:8},
    {kind:"bench",x:1.8,y:5},{kind:"bench",x:11.8,y:5}
  ];
  function drawArchitecture(ctx,item,time){
    const p=project(item.x,item.y);
    if(item.kind==="pillar"){
      diamond(ctx,p.x,p.y,11,6,"#241a30","#100d18");
      rect(ctx,p.x-7,p.y-34,14,31,"#64466d");rect(ctx,p.x-5,p.y-32,4,27,"#88618b");
      rect(ctx,p.x-10,p.y-38,20,6,"#d48ab4");rect(ctx,p.x-8,p.y-40,16,2,"#f2c1dc");
      rect(ctx,p.x-6,p.y-5,12,4,"#a66d9a");
    }else if(item.kind==="lamp"){
      const pulse=.5+.5*Math.sin(time*.002+item.x);
      const glow=ctx.createRadialGradient(p.x,p.y-25,1,p.x,p.y-25,19+6*pulse);
      glow.addColorStop(0,"rgba(255,220,150,.30)");glow.addColorStop(1,"rgba(255,190,130,0)");
      ctx.fillStyle=glow;ctx.fillRect(p.x-28,p.y-54,56,56);
      rect(ctx,p.x-2,p.y-31,4,13,"#9e76aa");rect(ctx,p.x-6,p.y-20,12,4,"#ffdf91");
      rect(ctx,p.x-8,p.y-16,16,2,"#e8a9c9");
    }else{
      diamond(ctx,p.x,p.y,19,8,"#22192c");
      rect(ctx,p.x-15,p.y-10,30,5,"#68415f");rect(ctx,p.x-13,p.y-14,26,5,"#a66b8e");
      rect(ctx,p.x-12,p.y-5,3,6,"#4c3455");rect(ctx,p.x+9,p.y-5,3,6,"#4c3455");
    }
  }
  function drawAtmosphere(ctx,time){
    // Slow, deterministic dust motes: decorative only, with no per-frame allocations.
    for(let i=0;i<12;i++){
      const x=(i*83+Math.sin(time*.00035+i*2.1)*11+640)%640;
      const y=(i*47-(time*.009+i*13)%420+420)%400;
      ctx.globalAlpha=.18+.12*Math.sin(time*.001+i);
      rect(ctx,x,y,2,2,i%3===0?"#8ff4e9":"#f2b7d4");
    }
    ctx.globalAlpha=1;
  }
  function drawGame(time=0){
    if(!gameCtx)return;const c=gameCtx;c.imageSmoothingEnabled=false;
    drawFloor(c);
    // A single painter's pass gives the character, plinths and furniture consistent occlusion.
    const things=[
      ...stands.map((s,i)=>({sum:s.x+s.y,type:"stand",i})),
      ...architecture.map((p,i)=>({sum:p.x+p.y,type:"architecture",item:p,i})),
      {sum:player.x+player.y,type:"player"}
    ];
    things.sort((a,b)=>a.sum-b.sum);
    for(const t of things){
      if(t.type==="stand")drawStand(c,t.i);
      else if(t.type==="architecture")drawArchitecture(c,t.item,time);
      else{
        const p=project(player.x,player.y);
        diamond(c,p.x,p.y+1,10,5,"#17101b");
        drawMurasame(c,p.x,p.y,player.dir,player.step,player.moving);
      }
    }
    drawAtmosphere(c,time);
    drawHud(c);drawMinimap(c);
  }
  function nearestExhibit(){let best=-1,dist=1.05;stands.forEach((s,i)=>{const d=Math.hypot(player.x-s.x,player.y-s.y);if(d<dist){dist=d;best=i;}});return best;}
  const solidProps=[{x:1,y:1,r:.5},{x:12,y:1,r:.5},{x:1,y:8,r:.5},{x:12,y:8,r:.5},{x:1.8,y:5,r:.65},{x:11.8,y:5,r:.65}];
  function canMove(x,y){
    if(x<.55||y<.55||x>13.35||y>9.25)return false;
    if(stands.some(s=>Math.hypot(x-s.x,y-s.y)<.72))return false;
    return !solidProps.some(p=>Math.hypot(x-p.x,y-p.y)<p.r);
  }
  function tick(t){
    if(!opened?.isConnected)return;raf=requestAnimationFrame(tick);const dt=Math.min(.04,(t-lastTime)/1000||0);lastTime=t;
    let sx=0,sy=0;
    if(keys.has("ArrowLeft")||keys.has("a")){sx-=1;player.dir="left";}
    if(keys.has("ArrowRight")||keys.has("d")){sx+=1;player.dir="right";}
    if(keys.has("ArrowUp")||keys.has("w")){sy-=1;player.dir="up";}
    if(keys.has("ArrowDown")||keys.has("s")){sy+=1;player.dir="down";}
    if(sx||sy){
      const len=Math.hypot(sx,sy);sx/=len;sy/=len;
      const dx=(sx+sy)*.5*dt*4.2,dy=(sy-sx)*.5*dt*4.2;
      const nx=player.x+dx,ny=player.y+dy;
      if(canMove(nx,player.y))player.x=nx;
      if(canMove(player.x,ny))player.y=ny;
      player.moving=true;player.step=Math.floor(t/145)%2;
    }else player.moving=false;
    nearby=nearestExhibit();drawGame(t);
  }
  function closeViewer(){cancelAnimationFrame(viewerFrame);viewerObserver?.disconnect();viewerObserver=null;if(viewerRoot){viewerRoot.traverse(o=>{o.geometry?.dispose();if(o.material&&!Array.isArray(o.material))o.material.dispose();});}if(viewerRenderer){viewerRenderer.dispose();viewerRenderer.domElement.remove();viewerRenderer=null;}viewerScene=null;viewerCamera=null;viewerRoot=null;viewerDrag=null;}
  function closeDetail(){closeViewer();detail?.remove();detail=null;gameCanvas?.focus();}
  async function initViewer(index){
    try{
      THREE=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js");if(!detail?.isConnected)return;
      const host=$("#collection-detail-view",detail);viewerScene=new THREE.Scene();viewerScene.background=new THREE.Color(0x100d18);
      viewerCamera=new THREE.PerspectiveCamera(35,1,.1,60);viewerCamera.position.set(4.5,3.1,5.8);viewerCamera.lookAt(0,.1,0);
      viewerRenderer=new THREE.WebGLRenderer({antialias:false,alpha:false,powerPreference:"low-power"});viewerRenderer.setPixelRatio(1);viewerRenderer.shadowMap.enabled=true;viewerRenderer.outputColorSpace=THREE.SRGBColorSpace;host.append(viewerRenderer.domElement);
      viewerScene.add(new THREE.HemisphereLight(0xe8c9e8,0x1c1728,2));const key=new THREE.DirectionalLight(0xffc9e4,3);key.position.set(4,7,5);key.castShadow=true;viewerScene.add(key);const fill=new THREE.PointLight(0x58e8df,18,12);fill.position.set(-4,2,1);viewerScene.add(fill);
      buildModel(index);
      const resize=()=>{if(!viewerRenderer||!detail?.isConnected)return;const r=host.getBoundingClientRect();if(r.width<2||r.height<2)return;viewerRenderer.setSize(Math.floor(r.width),Math.floor(r.height),false);viewerCamera.aspect=r.width/r.height;viewerCamera.updateProjectionMatrix();};viewerObserver=new ResizeObserver(resize);viewerObserver.observe(host);resize();
      const canvas=viewerRenderer.domElement;canvas.style.width="100%";canvas.style.height="100%";canvas.addEventListener("pointerdown",e=>{viewerDrag={x:e.clientX,y:e.clientY,rot:viewerRoot.rotation.y};canvas.setPointerCapture(e.pointerId);});canvas.addEventListener("pointermove",e=>{if(viewerDrag){viewerRoot.rotation.y=viewerDrag.rot+(e.clientX-viewerDrag.x)*.009;viewerRoot.rotation.x=Math.max(-.35,Math.min(.35,(e.clientY-viewerDrag.y)*.004));}});canvas.addEventListener("pointerup",()=>viewerDrag=null);canvas.addEventListener("pointercancel",()=>viewerDrag=null);
      const loop=()=>{if(!viewerRenderer||!detail?.isConnected)return;viewerFrame=requestAnimationFrame(loop);if(viewerRoot&&!viewerDrag)viewerRoot.rotation.y+=.004;viewerRenderer.render(viewerScene,viewerCamera);};loop();
    }catch(e){const host=$("#collection-detail-view",detail);if(host)host.textContent="3D VIEW UNAVAILABLE · "+(e?.message||"WebGL unavailable");}
  }
  function showDetail(index){
    if(detail)closeDetail();visited.add(index);const item=catalog[index];detail=document.createElement("div");detail.className="collection-detail";detail.setAttribute("role","dialog");detail.setAttribute("aria-modal","true");detail.setAttribute("aria-label",item.name);
    detail.innerHTML='<div class="collection-detail-panel"><header class="collection-detail-head"><span>EXHIBIT / '+String(index+1).padStart(2,"0")+'</span><button type="button" class="collection-detail-close" aria-label="Close details">×</button></header><div class="collection-detail-content"><div class="collection-detail-view" id="collection-detail-view"><span>LOADING 3D OBJECT...</span></div><section class="collection-detail-info"><div class="collection-detail-category">'+item.category+'</div><h2></h2><div class="collection-detail-model"></div><p class="collection-detail-description"></p><div class="collection-detail-specs"></div><div class="collection-detail-tip">DRAG THE OBJECT TO ROTATE · ESC TO RETURN</div></section></div></div>';
    const panel=$(".collection-detail-panel",detail);$("h2",panel).textContent=item.name;$(".collection-detail-model",panel).textContent=item.model;$(".collection-detail-description",panel).textContent=item.description;
    const specs=$(".collection-detail-specs",panel);item.specs.forEach(([k,v])=>{const row=document.createElement("div");row.className="collection-detail-spec";const a=document.createElement("span"),b=document.createElement("b");a.textContent=k;b.textContent=v;row.append(a,b);specs.append(row);});
    opened.append(detail);
    const closeButton=$(".collection-detail-close",detail);
    closeButton.addEventListener("click",closeDetail);
    detail.addEventListener("click",e=>{if(e.target===detail)closeDetail();});
    detail.addEventListener("keydown",e=>{
      if(e.key==="Escape"){e.stopPropagation();closeDetail();}
      else if(e.key==="Tab"){e.preventDefault();closeButton.focus();}
    });
    closeButton.focus();
    initViewer(index);
  }
  function bindInput(){
    document.addEventListener("keydown",e=>{
      if(!opened?.isConnected)return;
      if(detail){if(e.key==="Escape"){e.preventDefault();closeDetail();}return;}
      const k=e.key.length===1?e.key.toLowerCase():e.key;
      if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","a","s","d"," "].includes(k)){e.preventDefault();if(k===" "&&nearby>=0)showDetail(nearby);else keys.add(k);}
      if(k==="e"||k==="Enter"){if(nearby>=0)showDetail(nearby);}
    });
    document.addEventListener("keyup",e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;keys.delete(k);});
    window.addEventListener("blur",()=>keys.clear());
  }
  function open(){
    if(opened){opened.classList.remove("is-hidden");return;}
    opened=document.createElement("section");opened.className="collection-window collection-rpg-window";opened.setAttribute("role","dialog");opened.setAttribute("aria-label","Murasame's Object Archive");
    opened.innerHTML='<header class="collection-titlebar"><i class="collection-led"></i><strong>MURASAME’S OBJECT ARCHIVE // EXHIBITION HALL</strong><span class="collection-build">RPG BUILD 04</span><button class="collection-close" type="button" aria-label="Close archive">×</button></header><div class="collection-rpg-stage"><canvas class="collection-game-canvas" width="640" height="400" tabindex="0" aria-label="Pixel RPG exhibition hall. Use WASD or arrow keys to move, E to inspect exhibits."></canvas><div class="collection-mobile-pad"><button data-move="up">▲</button><div><button data-move="left">◀</button><button data-move="down">▼</button><button data-move="right">▶</button></div><button class="collection-mobile-inspect" type="button" aria-label="Inspect nearby exhibit">E / INSPECT</button></div><div class="collection-rpg-caption">OBJECT ARCHIVE · EXPLORE THE HALL AND APPROACH A DISPLAY</div></div><footer class="collection-footer">6 EXHIBITS · WALK AROUND WITH WASD / ARROW KEYS · PRESS E TO INSPECT · ESC TO CLOSE</footer>';
    $("#window-layer")?.append(opened);gameCanvas=$(".collection-game-canvas",opened);gameCtx=gameCanvas.getContext("2d");gameCtx.imageSmoothingEnabled=false;
    $(".collection-close",opened).addEventListener("click",close);$(".collection-mobile-inspect",opened).addEventListener("click",()=>{if(nearby>=0)showDetail(nearby);});
    $(".collection-mobile-pad [data-move]",opened).forEach(btn=>{const key={up:"ArrowUp",down:"ArrowDown",left:"ArrowLeft",right:"ArrowRight"}[btn.dataset.move];btn.setAttribute("aria-label","Move "+btn.dataset.move);btn.addEventListener("pointerdown",e=>{e.preventDefault();keys.add(key);btn.setPointerCapture(e.pointerId);});const stop=()=>keys.delete(key);btn.addEventListener("pointerup",stop);btn.addEventListener("pointercancel",stop);btn.addEventListener("lostpointercapture",stop);});
    player={x:7,y:9.2,dir:"up",moving:false,step:0};nearby=-1;visited.clear();gameCanvas.focus();lastTime=0;raf=requestAnimationFrame(tick);
  }
  function close(){closeDetail();cancelAnimationFrame(raf);keys.clear();opened?.remove();opened=null;gameCanvas=null;gameCtx=null;nearby=-1;}
  function bindLaunchers(){document.querySelectorAll('[data-app="collection"]').forEach(el=>el.addEventListener("click",open));bindInput();}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",bindLaunchers,{once:true});else bindLaunchers();
})();