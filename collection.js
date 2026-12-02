(() => {
  "use strict";
  const $=(q,r=document)=>r.querySelector(q), $$=(q,r=document)=>[...r.querySelectorAll(q)];
  const catalog=[
    {id:"gpu",short:"GPU",name:"DUAL GeForce RTX 4070 SUPER",model:{en:"ASUS DUAL · NVIDIA Ada Lovelace",zh:"华硕 DUAL · NVIDIA Ada Lovelace"},category:"COMPUTING / GRAPHICS",description:{en:"A shard of the Silicon Age, forged for worlds that exist only in light. Twin axial fans guard its dark alloy heart; beneath the armour, twelve gigabytes of GDDR6X carry the weight of rendered realms. A prized engine for any maker's workshop.",zh:"硅之时代留下的造物，专为光影构筑的异世界而生。双风扇如守门者般护卫着深色合金核心，十二 GB GDDR6X 显存则承载着无数被渲染出的世界。对于任何造物者而言，这都是一件值得珍藏的动力核心。"},specs:[["GPU","GeForce RTX 4070 SUPER"],["COOLER","ASUS DUAL · 2 fans"],["MEMORY","12 GB GDDR6X"],["FORM","Dual-slot class"]]},
    {id:"trbx",short:"BASS 01",name:"TRBX304 · White",model:{en:"Yamaha · 4-string electric bass",zh:"Yamaha · 四弦电贝斯"},category:"INSTRUMENTS / BASS",description:{en:"A companion for the low end of the world. Its pale body bears the scars of countless imagined rehearsals; four strings descend from a long, steady neck, ready to turn silence into a pulse. The twin pickups are its twin voices: one for weight, one for bite.",zh:"一件为世界低频而生的同行者。洁白的琴身仿佛承载着无数次尚未发生的排练；四根琴弦沿着修长而稳定的琴颈延伸，随时准备将寂静化作脉搏。双拾音器是它的两种声音：一者厚重，一者锋利。"},specs:[["MODEL","TRBX304"],["FINISH","White"],["STRINGS","4"],["MAKER","Yamaha"]]},
    {id:"pinkmist",short:"BASS 02",name:"Fusion II · Pink Mist",model:{en:"2026 Collection · 日芬融合二代",zh:"2026 Collection · 日芬融合二代"},category:"INSTRUMENTS / BASS",description:{en:"A limited relic from the 2026 Collection, finished in Pink Mist. Softer in colour, never in spirit: its four strings are a quiet invitation to make something strange, warm and entirely your own. The archive records it as a one-of-a-kind instrument.",zh:"来自 2026 Collection 的特别藏品，以 Pink Mist 粉雾色泽封存。颜色温柔，性格却不必温顺：四根琴弦邀请持有者创造一些奇异、温暖、只属于自己的声音。档案将其记为独一无二的乐器。"},specs:[["COLLECTION","2026 Collection"],["FINISH","Pink Mist"],["STRINGS","4"],["MODEL","Fusion II"]]},
    {id:"macbook",short:"MAC",name:"MacBook Air M4 · Silver",model:{en:"Apple · Silver",zh:"Apple · 银色"},category:"COMPUTING / LAPTOP",description:{en:"A travelling scriptorium from the modern age. Silent, light and impossibly composed, its M4 heart turns sketches into systems and passing thoughts into finished work. The silver shell has seen many journeys; the next page is still unwritten.",zh:"来自现代的便携书斋。静默、轻盈而从容，M4 核心能将草图化为系统，将一闪而过的念头变成完整作品。银色外壳已走过许多旅途，而下一页仍等待书写。"},specs:[["CHIP","Apple M4"],["FINISH","Silver"],["FORM","MacBook Air"],["GENERATION","M4"]]},
    {id:"stm32",short:"STM32",name:{en:"JLC Blue Pill · STM32F103",zh:"地阔星 · STM32F103"},model:{en:"嘉立创 · STM32F103C8T6 development board",zh:"嘉立创 · STM32F103C8T6 开发板"},category:"ELECTRONICS / MCU",description:{en:"A small blue altar to deliberate machines. At its centre rests the STM32F103C8T6, surrounded by rows of exposed pins like dormant runes. Apply power, write the incantation, and the board will answer in logic levels.",zh:"一座献给精密机器的蓝色小祭坛。STM32F103C8T6 静卧于中央，两侧引脚如沉睡的符文排列。接通电源，写下指令，这块电路板便会以逻辑电平回应。"},specs:[["MCU","STM32F103C8T6"],["BOARD","立创·地阔星"],["LOGIC","3.3 V"],["TYPE","Development board"]]},
    {id:"esp32",short:"ESP32",name:"ESP32-S3 N16R8",model:{en:"Espressif · DevKitC-1 original layout",zh:"Espressif · DevKitC-1 原版布局"},category:"ELECTRONICS / MCU",description:{en:"A compact signal beacon built for the unseen network. The ESP32-S3 listens, calculates and speaks across the air; sixteen megabytes of flash and eight of PSRAM keep its little world in motion. A fitting tool for restless inventors.",zh:"一座为无形网络而造的信号灯塔。ESP32-S3 倾听、运算，并向空气中发出讯息；16 MB Flash 与 8 MB PSRAM 维持着它的小小世界。它属于那些永不安分的发明者。"},specs:[["MODULE","ESP32-S3-WROOM-1"],["FLASH","16 MB"],["PSRAM","8 MB"],["LAYOUT","Original DevKitC-1"]]}
  ];
  const language=()=>document.documentElement.lang==="zh-CN"?"zh":"en";
  const local=value=>value&&typeof value==="object"?(value[language()]||value.en):value;
  const labels={zh:{category:{"COMPUTING / GRAPHICS":"计算机 / 图形处理","INSTRUMENTS / BASS":"乐器 / 贝斯","COMPUTING / LAPTOP":"计算机 / 笔记本","ELECTRONICS / MCU":"电子 / 微控制器"},spec:{"COOLER":"散热器","MEMORY":"显存","FORM":"规格","FINISH":"表面颜色","STRINGS":"弦数","MAKER":"制造商","COLLECTION":"系列","MODEL":"型号","CHIP":"芯片","GENERATION":"代际","BOARD":"开发板","LOGIC":"逻辑电压","TYPE":"类型","MODULE":"模组","FLASH":"闪存","PSRAM":"伪静态内存","LAYOUT":"布局"},value:{"ASUS DUAL · 2 fans":"ASUS DUAL · 双风扇","Dual-slot class":"双槽规格","White":"白色","Silver":"银色","Original DevKitC-1":"DevKitC-1 原版布局"}}};
  const t=(en,zh)=>language()==="zh"?zh:en;
  let opened=null,gameStage=null,gameCanvas=null,gameCtx=null,raf=0,lastTime=0,keys=new Set(),player={x:7,y:9.2,dir:"up",moving:false,step:0},nearby=-1,detail=null,visited=new Set();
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
    const g=new THREE.Group();parent.add(g);
    // A cleaner, sculpted dual-fan cooler with a bevelled outer shroud.
    const outline=new THREE.Shape();
    outline.moveTo(-1.30,-.36);outline.lineTo(1.30,-.36);outline.quadraticCurveTo(1.43,-.36,1.43,-.22);
    outline.lineTo(1.43,.28);outline.quadraticCurveTo(1.43,.40,1.29,.40);outline.lineTo(-1.29,.40);
    outline.quadraticCurveTo(-1.43,.40,-1.43,.26);outline.lineTo(-1.43,-.22);outline.quadraticCurveTo(-1.43,-.36,-1.30,-.36);
    const shell=new THREE.Mesh(new THREE.ExtrudeGeometry(outline,{depth:.82,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.055,bevelThickness:.045}),material(0x303743,{metalness:.42,roughness:.48}));
    shell.position.z=-.41;shell.castShadow=true;shell.receiveShadow=true;g.add(shell);
    box(g,0,-.34,0,2.55,.10,.76,0x171c26);
    box(g,0,.34,-.02,2.56,.075,.72,0x596474,{metalness:.55,roughness:.38});
    // Twin fan wells: concentric metal rings, recessed hubs and swept blades.
    for(const x of [-.66,.66]){
      cylinder(g,x,.02,.445,.405,.045,0x111720,"z",40);
      const ring=new THREE.Mesh(new THREE.TorusGeometry(.365,.035,8,40),material(0x8c98a7,{metalness:.72,roughness:.3}));
      ring.position.set(x,.02,.475);g.add(ring);
      cylinder(g,x,.02,.485,.315,.025,0x252d39,"z",40);
      for(let i=0;i<9;i++){
        const a=i*Math.PI*2/9;
        const bladeShape=new THREE.Shape();bladeShape.moveTo(0,0);bladeShape.quadraticCurveTo(.12,.10,.31,.035);bladeShape.quadraticCurveTo(.28,-.10,.06,-.13);bladeShape.closePath();
        const blade=new THREE.Mesh(new THREE.ShapeGeometry(bladeShape),material(0x687687,{side:THREE.DoubleSide,metalness:.55,roughness:.38}));
        blade.position.set(x,.02,.505);blade.rotation.z=a;g.add(blade);
      }
      cylinder(g,x,.02,.535,.095,.055,0x1b222d,"z",24);
      cylinder(g,x,.02,.568,.043,.025,0xc5d1dc,"z",24);
    }
    // Bracket, PCIe contacts, power socket and understated cyan status detail.
    box(g,-1.48,0,-.02,.09,.60,.88,0xa8b2bd,{metalness:.8});
    for(let i=0;i<7;i++)box(g,-1.50,-.20,-.31+i*.105,.035,.12,.045,0xd5b36c);
    box(g,.20,-.405,-.28,.62,.07,.18,0xd1b16d);
    box(g,0,.405,-.36,2.38,.035,.07,0x9da8b5);
    for(let i=0;i<5;i++)voxel(g,.73+i*.12,.405,-.39,0x58e8df,.045);
    g.rotation.y=-.16;g.rotation.x=.045;return g;
  }
  function makeBass(parent,pink=false){
    const g=new THREE.Group();parent.add(g);
    const bodyColor=pink?0xe99abd:0xf2f0eb,edge=pink?0x9a5276:0x77716d,dark=pink?0x743c5b:0x272a32;
    // One continuous, bevelled double-cutaway body instead of stacked cubes.
    const body=new THREE.Shape();
    body.moveTo(-.37,.28);body.bezierCurveTo(-.53,.53,-.38,.72,-.16,.67);
    body.lineTo(-.10,.48);body.bezierCurveTo(-.04,.43,.04,.43,.10,.48);
    body.lineTo(.16,.67);body.bezierCurveTo(.38,.72,.53,.53,.37,.28);
    body.bezierCurveTo(.34,.10,.48,-.10,.42,-.30);body.bezierCurveTo(.37,-.55,.16,-.65,0,-.57);
    body.bezierCurveTo(-.16,-.65,-.37,-.55,-.42,-.30);body.bezierCurveTo(-.48,-.10,-.34,.10,-.37,.28);
    const bodyMesh=new THREE.Mesh(new THREE.ExtrudeGeometry(body,{depth:.20,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:.045,bevelThickness:.035}),material(bodyColor,{metalness:.12,roughness:.34}));
    bodyMesh.position.z=-.10;bodyMesh.castShadow=true;bodyMesh.receiveShadow=true;g.add(bodyMesh);
    // Subtle binding around the body and a shaped pickguard.
    const guard=new THREE.Shape();guard.moveTo(-.20,.28);guard.quadraticCurveTo(0,.40,.22,.22);guard.lineTo(.25,-.24);guard.quadraticCurveTo(0,-.42,-.25,-.22);guard.closePath();
    const guardMesh=new THREE.Mesh(new THREE.ShapeGeometry(guard),material(pink?0xf5c4d7:0xd8d9d7,{side:THREE.DoubleSide,roughness:.55}));
    guardMesh.position.z=.145;g.add(guardMesh);
    // Neck and dark fretboard, with four visible strings and metal frets.
    box(g,0,.83,-.005,.16,1.82,.13,0x9b704c,{roughness:.58});
    box(g,0,.83,.075,.145,1.80,.025,0x282a32);
    for(let i=0;i<17;i++){const y=.02+i*.097;box(g,0,y,.094,.148,.012,.012,0xc3c9d1,{metalness:.75});}
    for(let i=0;i<4;i++){const x=-.045+i*.03;const wire=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,1.92,6),material(0xe1e5e8,{metalness:.85}));wire.position.set(x,.63,.12);g.add(wire);}
    // Two humbuckers, bridge, knobs and four-in-line tuners.
    for(const y of [-.17,.08]){
      box(g,0,y,.17,.31,.085,.045,0x181b22);
      for(let i=0;i<4;i++)cylinder(g,-.105+i*.07,y,.202,.018,.012,0x929ba7,"z",10);
    }
    box(g,0,-.34,.17,.34,.045,.055,0xb8c1cb,{metalness:.78});
    for(let i=0;i<3;i++)cylinder(g,.23+i*.065,-.25,.18,.032,.028,0xcbd0d6,"z",12);
    box(g,0,1.77,0,.22,.14,.19,bodyColor);
    for(let i=0;i<4;i++){
      const x=-.09+i*.06;
      box(g,x,1.82,.02,.035,.10,.10,0x9ca7b2,{metalness:.7});
      box(g,x+(i%2?-.09:.09),1.82,.02,.10,.025,.035,0xcbd1d7,{metalness:.8});
    }
    g.rotation.x=-.035;g.rotation.z=-.10;return g;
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
    const zh=language()==="zh";sign(3,1,zh?"音乐展区":"MUSIC WING","#e58ab7");sign(10,1,zh?"科技展区":"TECH WING","#7ee6df");sign(7,4,zh?"创客工坊":"MAKER LAB","#b8a0e9");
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
    ctx.font="8px monospace";ctx.fillStyle="#f6c5df";ctx.textAlign="center";ctx.fillText(language()==="zh"?"入口":"ENTRANCE",320,386);ctx.textAlign="left";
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
    const zh=language()==="zh";
    ctx.font="8px monospace";ctx.fillStyle="#8cf3e8";ctx.fillText(zh?"村雨 // 物品档案馆":"MURASAME // OBJECT ARCHIVE",16,21);ctx.fillStyle="#f2dced";ctx.fillText(zh?"WASD / 方向键 移动   E 查看":"WASD / ARROWS  MOVE   E  INSPECT",16,32);
    rect(ctx,516,8,116,25,"#17101fdc");ctx.fillStyle="#f1c9df";ctx.fillText((zh?"已发现  ":"DISCOVERED  ")+visited.size+" / "+catalog.length,524,24);
    const screenX=player.x-player.y;const wing=screenX<1?(zh?"音乐展区":"MUSIC WING"):screenX>5?(zh?"科技展区":"TECH WING"):(zh?"创客工坊":"MAKER LAB");rect(ctx,516,39,116,17,"#17101fdc");ctx.fillStyle="#8ff4e9";ctx.font="7px monospace";ctx.fillText(wing,524,50);
    if(nearby>=0){const item=catalog[nearby];rect(ctx,174,350,292,38,"#17101fee");rect(ctx,174,350,292,2,"#58e8df");ctx.fillStyle="#fff0f8";ctx.font="bold 10px monospace";ctx.textAlign="center";ctx.fillText("["+item.short+"]  "+local(item.name),320,366);ctx.fillStyle="#58e8df";ctx.font="9px monospace";ctx.fillText(zh?"按 E / 空格键 检视":"PRESS  E  /  SPACE  TO INSPECT",320,380);ctx.textAlign="left";}
    else {ctx.fillStyle="#c8b0c8";ctx.font="8px monospace";ctx.fillText(zh?"在展厅中漫步，寻找六件藏品":"WANDER AROUND · FIND THE SIX EXHIBITS",16,389);}
  }
  function drawMinimap(ctx){
    const x=535,y=275,w=92,h=66;rect(ctx,x,y,w,h,"#17101fe8");rect(ctx,x,y,w,2,"#d77cac");
    ctx.font="7px monospace";ctx.fillStyle="#cdb2c9";ctx.fillText(language()==="zh"?"展厅地图":"FLOOR PLAN",x+6,y+10);
    for(let i=0;i<stands.length;i++){const p=stands[i];rect(ctx,x+8+p.x*5,y+16+p.y*4,4,4,visited.has(i)?"#58e8df":"#d77cac");}
    rect(ctx,x+8+player.x*5-1,y+16+player.y*4-1,5,5,"#fff2a8");
    rect(ctx,x+7,y+59,4,2,"#58e8df");ctx.fillStyle="#bfa9bc";ctx.fillText(language()==="zh"?"你":"YOU",x+14,y+62);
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
    }catch(e){const host=$("#collection-detail-view",detail);if(host)host.textContent=t("3D VIEW UNAVAILABLE","3D 模型不可用（WebGL 不可用）");}
  }
  function showDetail(index){
    if(detail)closeDetail();visited.add(index);const item=catalog[index];detail=document.createElement("div");detail.className="collection-detail";detail.setAttribute("role","dialog");detail.setAttribute("aria-modal","true");detail.setAttribute("aria-label",local(item.name));
    const zh=language()==="zh";
    detail.innerHTML='<div class="collection-detail-panel"><header class="collection-detail-head"><span>'+(zh?"展品档案 / ":"EXHIBIT / ")+String(index+1).padStart(2,"0")+'</span><button type="button" class="collection-detail-close" aria-label="'+(zh?"关闭详情":"Close details")+'">×</button></header><div class="collection-detail-content"><div class="collection-detail-view" id="collection-detail-view"><span>'+(zh?"正在唤醒 3D 藏品…":"AWAKENING 3D RELIC...")+'</span></div><section class="collection-detail-info"><div class="collection-detail-category">'+(zh?({"COMPUTING / GRAPHICS":"计算机 / 图形处理","INSTRUMENTS / BASS":"乐器 / 贝斯","COMPUTING / LAPTOP":"计算机 / 笔记本","ELECTRONICS / MCU":"电子 / 微控制器"}[item.category]||item.category):item.category)+'</div><h2></h2><div class="collection-detail-model"></div><p class="collection-detail-description"></p><div class="collection-detail-specs"></div><div class="collection-detail-tip">'+(zh?"拖动藏品以旋转 · 按 ESC 返回展厅":"DRAG TO ROTATE · ESC TO RETURN TO THE HALL")+'</div></section></div></div>';
    const panel=$(".collection-detail-panel",detail);$("h2",panel).textContent=local(item.name);$(".collection-detail-model",panel).textContent=local(item.model);$(".collection-detail-description",panel).textContent=local(item.description);
    const specs=$(".collection-detail-specs",panel);item.specs.forEach(([k,v])=>{const row=document.createElement("div");row.className="collection-detail-spec";const a=document.createElement("span"),b=document.createElement("b");a.textContent=zh?(labels.zh.spec[k]||k):k;b.textContent=zh?(labels.zh.value[v]||v):v;row.append(a,b);specs.append(row);});
    gameStage.append(detail);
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
      if(!opened?.isConnected||opened.classList.contains("minimized")||!opened.contains(document.activeElement))return;
      if(detail){if(e.key==="Escape"){e.preventDefault();closeDetail();}return;}
      const k=e.key.length===1?e.key.toLowerCase():e.key;
      if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","a","s","d"," "].includes(k)){e.preventDefault();if(k===" "&&nearby>=0)showDetail(nearby);else keys.add(k);}
      if(k==="e"||k==="Enter"){if(nearby>=0)showDetail(nearby);}
    });
    document.addEventListener("keyup",e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;keys.delete(k);});
    window.addEventListener("blur",()=>keys.clear());
  }
  function mount(win){
    if(opened)unmount(opened);
    opened=win;
    gameStage=$(".collection-rpg-stage",win);
    gameCanvas=$(".collection-game-canvas",win);
    if(!gameStage||!gameCanvas)return;
    gameCtx=gameCanvas.getContext("2d");
    if(!gameCtx){gameStage.textContent=t("CANVAS NOT AVAILABLE","画布不可用");return;}
    gameCtx.imageSmoothingEnabled=false;
    const inspectButton=$(".collection-mobile-inspect",win);if(inspectButton){inspectButton.textContent=t("E / INSPECT","E / 检视");inspectButton.setAttribute("aria-label",t("Inspect nearby exhibit","检视附近的展品"));inspectButton.addEventListener("click",()=>{if(nearby>=0)showDetail(nearby);});}
    $$(".collection-mobile-pad [data-move]",win).forEach(btn=>{
      const key={up:"ArrowUp",down:"ArrowDown",left:"ArrowLeft",right:"ArrowRight"}[btn.dataset.move];
      const direction={up:["Move up","向上移动"],down:["Move down","向下移动"],left:["Move left","向左移动"],right:["Move right","向右移动"]}[btn.dataset.move];btn.setAttribute("aria-label",t(direction[0],direction[1]));
      btn.addEventListener("pointerdown",e=>{e.preventDefault();keys.add(key);btn.setPointerCapture(e.pointerId);});
      const stop=()=>keys.delete(key);
      btn.addEventListener("pointerup",stop);btn.addEventListener("pointercancel",stop);btn.addEventListener("lostpointercapture",stop);
    });
    gameCanvas.addEventListener("pointerdown",()=>gameCanvas.focus());
    player={x:7,y:9.2,dir:"up",moving:false,step:0};nearby=-1;visited.clear();
    gameCanvas.focus();lastTime=0;raf=requestAnimationFrame(tick);
  }
  function unmount(win){
    if(opened&&win&&opened!==win)return;
    closeDetail();cancelAnimationFrame(raf);keys.clear();
    opened=null;gameStage=null;gameCanvas=null;gameCtx=null;nearby=-1;
  }
  window.mountCollectionGame=mount;
  window.unmountCollectionGame=unmount;
  bindInput();

})();