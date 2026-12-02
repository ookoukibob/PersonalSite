(() => {
  "use strict";
  const $=(q,r=document)=>r.querySelector(q), $$=(q,r=document)=>[...r.querySelectorAll(q)];
  const catalog=[
    {id:"gpu",short:"GPU",name:"ASUS DUAL GeForce RTX 4070 SUPER",model:{en:"ASUS · DUAL-RTX4070S-O12G",zh:"华硕 · DUAL-RTX4070S-O12G"},category:"COMPUTING / GRAPHICS",description:{en:"The ASUS Dual GeForce RTX 4070 SUPER OC: a compact dual-fan card with a 2.56-slot cooler, protective backplate and 12 GB of GDDR6X memory.",zh:"华硕 DUAL GeForce RTX 4070 SUPER OC：双风扇紧凑型显卡，采用 2.56 槽散热器、金属背板与 12 GB GDDR6X 显存。"},specs:[["MODEL","DUAL-RTX4070S-O12G"],["DIMENSIONS","267 × 134 × 51 mm"],["COOLER","2 × Axial-tech fans"],["MEMORY","12 GB GDDR6X"],["POWER","16-pin · 2.56 slots"]]},
    {id:"trbx",short:"BASS 01",name:"TRBX304 · White",model:{en:"Yamaha · 4-string active electric bass",zh:"Yamaha · 四弦主动式电贝斯"},category:"INSTRUMENTS / BASS",description:{en:"A white Yamaha TRBX304 with its sculpted mahogany body, two ceramic M3 humbuckers, rosewood fingerboard and five-way Performance EQ system.",zh:"白色 Yamaha TRBX304，采用立体切削桃花芯木琴身、两组陶瓷 M3 双线圈拾音器、玫瑰木指板与五档 Performance EQ 系统。"},specs:[["MODEL","TRBX304 WH"],["BODY","Mahogany · gloss"],["PICKUPS","2 × Ceramic humbuckers"],["FRETS","24"],["SCALE","34 in / 863.6 mm"],["CONTROLS","Volume · balance · 2-band EQ · 5-way EQ"]]},
    {id:"pinkmist",short:"BASS 02",name:{en:"Jazz Bass · Pink Mist",zh:"Jazz Bass · 粉雾粉色"},model:{en:"Fender Made in Japan Hybrid II 2026 Collection",zh:"Fender 日本制造 Hybrid II 2026 限定系列"},category:"INSTRUMENTS / BASS",description:{en:"A 2026 limited-edition Made in Japan Hybrid II Jazz Bass in Pink Mist satin. Its alder body, eggshell pickguard, rosewood fingerboard and two Hybrid II single-coil pickups preserve the familiar Jazz Bass silhouette and layout.",zh:"Fender 日本制造 Hybrid II 2026 限定款 Jazz Bass，Pink Mist 缎面配色。桤木琴身、蛋壳白护板、玫瑰木指板与两组 Hybrid II 单线圈拾音器，保留了经典 Jazz Bass 的轮廓与布局。"},specs:[["MODEL","5662100394"],["COLLECTION","2026 Limited"],["FINISH","Pink Mist Satin"],["BODY","Alder"],["PICKUPS","2 × Single Coil"],["FINGERBOARD","Rosewood · 21 frets"],["SCALE","34 in / 864 mm"],["HARDWARE","Vintage-style · 4 saddle"]]},
    {id:"macbook",short:"MAC",name:"MacBook Air M4 · Silver",model:{en:"Apple · Silver",zh:"Apple · 银色"},category:"COMPUTING / LAPTOP",description:{en:"A travelling scriptorium from the modern age. Silent, light and impossibly composed, its M4 heart turns sketches into systems and passing thoughts into finished work. The silver shell has seen many journeys; the next page is still unwritten.",zh:"来自现代的便携书斋。静默、轻盈而从容，M4 核心能将草图化为系统，将一闪而过的念头变成完整作品。银色外壳已走过许多旅途，而下一页仍等待书写。"},specs:[["CHIP","Apple M4"],["FINISH","Silver"],["FORM","MacBook Air"],["GENERATION","M4"]]},
    {id:"stm32",short:"STM32",name:{en:"JLC Blue Pill · STM32F103",zh:"地阔星 · STM32F103"},model:{en:"嘉立创 · STM32F103C8T6 development board",zh:"嘉立创 · STM32F103C8T6 开发板"},category:"ELECTRONICS / MCU",description:{en:"A small blue altar to deliberate machines. At its centre rests the STM32F103C8T6, surrounded by rows of exposed pins like dormant runes. Apply power, write the incantation, and the board will answer in logic levels.",zh:"一座献给精密机器的蓝色小祭坛。STM32F103C8T6 静卧于中央，两侧引脚如沉睡的符文排列。接通电源，写下指令，这块电路板便会以逻辑电平回应。"},specs:[["MCU","STM32F103C8T6"],["BOARD","立创·地阔星"],["LOGIC","3.3 V"],["TYPE","Development board"]]},
    {id:"esp32",short:"ESP32",name:"ESP32-S3 N16R8",model:{en:"Espressif · DevKitC-1 original layout",zh:"Espressif · DevKitC-1 原版布局"},category:"ELECTRONICS / MCU",description:{en:"A compact signal beacon built for the unseen network. The ESP32-S3 listens, calculates and speaks across the air; sixteen megabytes of flash and eight of PSRAM keep its little world in motion. A fitting tool for restless inventors.",zh:"一座为无形网络而造的信号灯塔。ESP32-S3 倾听、运算，并向空气中发出讯息；16 MB Flash 与 8 MB PSRAM 维持着它的小小世界。它属于那些永不安分的发明者。"},specs:[["MODULE","ESP32-S3-WROOM-1"],["FLASH","16 MB"],["PSRAM","8 MB"],["LAYOUT","Original DevKitC-1"]]}
  ];
  const language=()=>document.documentElement.lang==="zh-CN"?"zh":"en";
  const local=value=>value&&typeof value==="object"?(value[language()]||value.en):value;
  const labels={zh:{category:{"COMPUTING / GRAPHICS":"计算机 / 图形处理","INSTRUMENTS / BASS":"乐器 / 贝斯","COMPUTING / LAPTOP":"计算机 / 笔记本","ELECTRONICS / MCU":"电子 / 微控制器"},spec:{"COOLER":"散热器","MEMORY":"显存","FORM":"规格","FINISH":"表面颜色","STRINGS":"弦数","MAKER":"制造商","COLLECTION":"系列","MODEL":"型号","CHIP":"芯片","GENERATION":"代际","BOARD":"开发板","LOGIC":"逻辑电压","TYPE":"类型","MODULE":"模组","FLASH":"闪存","PSRAM":"伪静态内存","LAYOUT":"布局","DIMENSIONS":"尺寸","POWER":"供电","BODY":"琴身","PICKUPS":"拾音器","FRETS":"品数","SCALE":"弦长","CONTROLS":"控制配置","FINGERBOARD":"指板","HARDWARE":"硬件"},value:{"ASUS DUAL · 2 fans":"ASUS DUAL · 双风扇","Dual-slot class":"双槽规格","White":"白色","Silver":"银色","Original DevKitC-1":"DevKitC-1 原版布局","Pink Mist Satin":"Pink Mist 缎面粉雾色","Alder":"桤木","2 × Single Coil":"两组单线圈","Rosewood · 21 frets":"玫瑰木 · 21 品","34 in / 864 mm":"34 英寸 / 864 mm","Vintage-style · 4 saddle":"复古式四鞍琴桥","267 × 134 × 51 mm":"267 × 134 × 51 毫米","2 × Axial-tech fans":"两组 Axial-tech 风扇","12 GB GDDR6X":"12 GB GDDR6X","16-pin · 2.56 slots":"16 针供电 · 2.56 槽","Mahogany · gloss":"桃花芯木 · 亮光漆","2 × Ceramic humbuckers":"两组陶瓷双线圈","24":"24 品","34 in / 863.6 mm":"34 英寸 / 863.6 毫米","Volume · balance · 2-band EQ · 5-way EQ":"音量 · 平衡 · 双段 EQ · 五档 EQ"}}};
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
    // ASUS DUAL-inspired compact card: a proper shroud, two recessed fans and a deep fin stack.
    const frame=new THREE.Shape();
    frame.moveTo(-1.34,-.39);frame.lineTo(1.30,-.39);frame.quadraticCurveTo(1.43,-.39,1.43,-.25);
    frame.lineTo(1.43,.25);frame.quadraticCurveTo(1.43,.39,1.29,.39);frame.lineTo(-1.30,.39);
    frame.quadraticCurveTo(-1.43,.39,-1.43,.25);frame.lineTo(-1.43,-.25);frame.quadraticCurveTo(-1.43,-.39,-1.34,-.39);
    const body=new THREE.Mesh(new THREE.ExtrudeGeometry(frame,{depth:.82,bevelEnabled:true,bevelSegments:5,steps:1,bevelSize:.055,bevelThickness:.045}),material(0x252b35,{metalness:.48,roughness:.38}));
    body.position.z=-.41;body.castShadow=true;body.receiveShadow=true;g.add(body);
    // Brushed backplate and a recessed front fascia.
    box(g,0,.02,-.425,2.58,.69,.035,0x303844,{metalness:.7,roughness:.42});
    box(g,0,-.355,.015,2.55,.075,.78,0x171c25);
    box(g,0,.365,.015,2.52,.055,.77,0x687381,{metalness:.7,roughness:.32});
    // Fine cooling fins visible along the lower edge.
    for(let i=0;i<27;i++)box(g,-1.17+i*.09,-.30,-.34,.026,.24,.08,0x89939f,{metalness:.72,roughness:.4});
    // Two fan assemblies with concentric rings and individually swept blades.
    for(const x of [-.66,.66]){
      const fan=new THREE.Group();fan.position.set(x,.015,.455);g.add(fan);
      cylinder(fan,0,0,0,.365,.045,0x111720,"z",48);
      const outer=new THREE.Mesh(new THREE.TorusGeometry(.355,.035,10,56),material(0xaab4c0,{metalness:.82,roughness:.25}));
      outer.position.z=.032;fan.add(outer);
      const inner=new THREE.Mesh(new THREE.TorusGeometry(.292,.012,6,48),material(0x566270,{metalness:.75,roughness:.3}));
      inner.position.z=.06;fan.add(inner);
      cylinder(fan,0,0,.04,.286,.022,0x202833,"z",48);
      for(let i=0;i<9;i++){
        const bladeShape=new THREE.Shape();
        bladeShape.moveTo(.075,-.035);
        bladeShape.bezierCurveTo(.14,-.11,.27,-.14,.315,-.055);
        bladeShape.bezierCurveTo(.275,.025,.18,.085,.09,.105);
        bladeShape.bezierCurveTo(.11,.045,.10,.005,.075,-.035);
        const blade=new THREE.Mesh(new THREE.ShapeGeometry(bladeShape),material(0x8995a4,{side:THREE.DoubleSide,metalness:.66,roughness:.34}));
        blade.position.z=.075;blade.rotation.z=i*Math.PI*2/9;fan.add(blade);
      }
      cylinder(fan,0,0,.095,.105,.055,0x303946,"z",32);
      cylinder(fan,0,0,.128,.052,.018,0xc4ced8,"z",32);
      const hubRing=new THREE.Mesh(new THREE.TorusGeometry(.075,.009,6,32),material(0xe0e6eb,{metalness:.85}));
      hubRing.position.z=.14;fan.add(hubRing);
    }
    // ASUS-style angular accents, PCI bracket and power connector.
    const stripe=box(g,0,.402,-.05,2.22,.018,.04,0x9da9b7,{metalness:.8});stripe.rotation.z=0;
    for(let i=0;i<5;i++)box(g,.84+i*.09,.407,-.07,.035,.018,.045,0x5ee7df);
    box(g,-1.49,0,-.02,.11,.62,.88,0xb8c0c9,{metalness:.82,roughness:.32});
    for(let i=0;i<8;i++)box(g,-1.50,-.23,-.32+i*.09,.035,.105,.045,0xd7b66d,{metalness:.8});
    box(g,.20,-.405,-.28,.58,.075,.17,0xd3b66f,{metalness:.8});
    // A subtle illuminated edge gives the silhouette separation from the dark viewer.
    box(g,0,-.415,.02,2.38,.018,.72,0x0e1219);
    g.rotation.y=-.13;g.rotation.x=.035;return g;
  }

  function makePinkMistJazzBass(parent){
    const g=new THREE.Group();parent.add(g);g.position.y=.38;
    const bodyColor=0xe8b9c9;
    const chrome=0xbfc7ce;
    const body=new THREE.Shape();
    // Fender Jazz Bass: long offset upper horn, shorter lower horn and the characteristic narrow waist.
    body.moveTo(-.19,.56);
    body.bezierCurveTo(-.31,.67,-.39,.79,-.51,.72);
    body.bezierCurveTo(-.64,.64,-.60,.43,-.51,.25);
    body.bezierCurveTo(-.45,.10,-.43,.00,-.49,-.18);
    body.bezierCurveTo(-.59,-.47,-.43,-.77,-.13,-.82);
    body.bezierCurveTo(.16,-.87,.48,-.72,.55,-.43);
    body.bezierCurveTo(.59,-.26,.48,-.08,.43,.06);
    body.bezierCurveTo(.40,.19,.48,.39,.57,.52);
    body.bezierCurveTo(.62,.65,.53,.75,.42,.72);
    body.bezierCurveTo(.31,.69,.27,.54,.18,.45);
    body.lineTo(.10,.39);
    body.bezierCurveTo(.04,.34,-.05,.34,-.12,.40);
    body.closePath();
    const bodyGeometry=new THREE.ExtrudeGeometry(body,{depth:.20,bevelEnabled:true,bevelSegments:5,steps:1,bevelSize:.035,bevelThickness:.025});
    // Pink Mist is a pale, softly clouded satin finish rather than a saturated flat pink.
    const positions=bodyGeometry.attributes.position;
    const colors=[];
    const pale=new THREE.Color(0xf2e8e9),mist=new THREE.Color(bodyColor);
    for(let i=0;i<positions.count;i++){
      const x=positions.getX(i),y=positions.getY(i);
      const radius=Math.sqrt((x/.64)*(x/.64)+((y+.04)/.86)*((y+.04)/.86));
      const amount=Math.max(0,Math.min(1,(.96-radius)/.38));
      const shade=pale.clone().lerp(mist,amount);
      colors.push(shade.r,shade.g,shade.b);
    }
    bodyGeometry.setAttribute("color",new THREE.Float32BufferAttribute(colors,3));
    const bodyMesh=new THREE.Mesh(bodyGeometry,material(0xffffff,{vertexColors:true,metalness:.02,roughness:.82}));
    bodyMesh.position.z=-.10;bodyMesh.castShadow=true;bodyMesh.receiveShadow=true;g.add(bodyMesh);

    // One-piece eggshell pickguard: the broad, asymmetric Jazz Bass outline is a key visual cue.
    const guard=new THREE.Shape();
    guard.moveTo(-.18,.43);
    guard.bezierCurveTo(-.31,.54,-.43,.54,-.47,.42);
    guard.bezierCurveTo(-.50,.29,-.37,.12,-.34,-.04);
    guard.bezierCurveTo(-.30,-.23,-.38,-.42,-.25,-.57);
    guard.bezierCurveTo(-.08,-.72,.20,-.66,.32,-.47);
    guard.bezierCurveTo(.39,-.34,.28,-.17,.27,-.02);
    guard.bezierCurveTo(.27,.15,.38,.36,.42,.48);
    guard.bezierCurveTo(.30,.53,.20,.43,.12,.35);
    guard.bezierCurveTo(.04,.29,-.05,.31,-.12,.38);
    guard.closePath();
    const pickguard=new THREE.Mesh(new THREE.ShapeGeometry(guard),material(0xf0e9dc,{roughness:.86,metalness:0}));
    pickguard.position.z=.112;g.add(pickguard);

    // Maple neck with rosewood fingerboard; 34-inch scale represented by the long neck/body ratio.
    const neckShape=new THREE.Shape();
    neckShape.moveTo(-.105,.38);neckShape.lineTo(.105,.38);neckShape.lineTo(.082,2.55);neckShape.lineTo(-.082,2.55);neckShape.closePath();
    const neck=new THREE.Mesh(new THREE.ExtrudeGeometry(neckShape,{depth:.105,bevelEnabled:false}),material(0xb88a61,{roughness:.62}));
    neck.position.z=-.005;g.add(neck);
    const boardShape=new THREE.Shape();
    boardShape.moveTo(-.085,.42);boardShape.lineTo(.085,.42);boardShape.lineTo(.071,2.48);boardShape.lineTo(-.071,2.48);boardShape.closePath();
    const board=new THREE.Mesh(new THREE.ShapeGeometry(boardShape),material(0x332b2b,{roughness:.78}));
    board.position.z=.105;g.add(board);

    // 21 narrow-tall frets with progressively compressed spacing.
    const nutY=2.49,scaleLength=1.88;
    for(let fret=1;fret<=21;fret++){
      const y=nutY-scaleLength*(1-Math.pow(2,-fret/12));
      const width=.16+(nutY-y)*.007;
      box(g,0,y,.119,width,.009,.012,0xc7cdd2,{metalness:.88,roughness:.22});
    }
    const markers=[3,5,7,9,12,15,17,19,21];
    for(const fret of markers){
      const y=nutY-scaleLength*(1-Math.pow(2,-fret/12));
      if(fret===12){
        cylinder(g,-.035,y,.119,.012,.008,0xe5e0d5,"z",16);
        cylinder(g,.035,y,.119,.012,.008,0xe5e0d5,"z",16);
      }else cylinder(g,0,y,.119,.014,.008,0xe5e0d5,"z",16);
    }

    // Two Hybrid II Custom Voiced single-coil Jazz Bass pickups (not humbuckers).
    for(const y of [-.03,-.27]){
      box(g,0,y,.145,.29,.075,.035,0x17191e,{metalness:.16,roughness:.48});
      for(let i=0;i<4;i++){
        cylinder(g,-.09+i*.06,y,.166,.010,.009,0xb7bec5,"z",12);
      }
    }

    // Vintage-style four-saddle bridge and visible saddle hardware.
    box(g,-.015,-.56,.135,.34,.075,.045,chrome,{metalness:.9,roughness:.24});
    for(let i=0;i<4;i++){
      const x=-.105+i*.06;
      box(g,x,-.535,.165,.035,.035,.045,0xe1e5e8,{metalness:.94,roughness:.2});
      box(g,x,-.585,.16,.018,.06,.018,0x8d969f,{metalness:.9});
    }

    // Eggshell control plate and three black Jazz Bass knobs, arranged on the lower horn.
    const plate=new THREE.Shape();
    plate.moveTo(.31,-.12);plate.quadraticCurveTo(.47,-.17,.48,-.31);
    plate.lineTo(.45,-.57);plate.quadraticCurveTo(.43,-.63,.36,-.61);
    plate.lineTo(.27,-.23);plate.closePath();
    const controlPlate=new THREE.Mesh(new THREE.ShapeGeometry(plate),material(0xb8c0c8,{metalness:.82,roughness:.3}));
    controlPlate.position.z=.12;g.add(controlPlate);
    for(const [x,y] of [[.385,-.20],[.365,-.34],[.345,-.48]]){
      cylinder(g,x,y,.165,.052,.035,0x17191d,"z",24);
      cylinder(g,x,y,.187,.012,.008,0x555b63,"z",16);
    }
    // Four strings run from the vintage bridge across both single-coils to the nut.
    const stringMaterial=material(0xe1e5e8,{metalness:.96,roughness:.18});
    for(let i=0;i<4;i++){
      const x=-.045+i*.03;
      const wire=new THREE.Mesh(new THREE.CylinderGeometry(.0035,.0035,3.10,8),stringMaterial);
      wire.position.set(x,.97,.132);g.add(wire);
    }

    // Bone nut and Fender-style 4-in-line headstock with all tuners on one edge.
    box(g,0,2.49,.105,.18,.035,.045,0xe8e1d5,{roughness:.5});
    const headShape=new THREE.Shape();
    headShape.moveTo(-.08,2.50);headShape.lineTo(.08,2.50);
    headShape.lineTo(.09,2.64);headShape.quadraticCurveTo(.16,2.73,.13,2.84);
    headShape.lineTo(.04,2.97);headShape.lineTo(-.10,2.97);
    headShape.quadraticCurveTo(-.16,2.85,-.12,2.72);headShape.closePath();
    const head=new THREE.Mesh(new THREE.ExtrudeGeometry(headShape,{depth:.105,bevelEnabled:true,bevelSegments:3,bevelSize:.018,bevelThickness:.012}),material(0xc99b70,{roughness:.6}));
    head.position.z=-.005;g.add(head);
    for(let i=0;i<4;i++){
      const y=2.60+i*.085;
      cylinder(g,.13,y,.035,.032,.04,chrome,"z",16);
      box(g,.19,y,.035,.12,.022,.028,chrome,{metalness:.92,roughness:.22});
    }
    // Neck plate and strap buttons are restrained details, not decorative inventions.
    box(g,0,.39,-.115,.22,.10,.025,chrome,{metalness:.82});
    cylinder(g,-.49,-.45,-.12,.035,.05,chrome,"z",12);
    cylinder(g,.49,.51,-.12,.035,.05,chrome,"z",12);
    return g;
  }

  function makeTRBX304(parent){
    const g=new THREE.Group();parent.add(g);g.position.y=.38;
    const bodyShape=new THREE.Shape();
    // Yamaha TRBX304's compact, sculpted double-cutaway silhouette.
    bodyShape.moveTo(-.19,.53);
    bodyShape.bezierCurveTo(-.34,.70,-.50,.77,-.58,.62);
    bodyShape.bezierCurveTo(-.66,.48,-.54,.25,-.48,.08);
    bodyShape.bezierCurveTo(-.42,-.10,-.50,-.28,-.58,-.46);
    bodyShape.bezierCurveTo(-.66,-.67,-.39,-.83,-.08,-.84);
    bodyShape.bezierCurveTo(.28,-.85,.56,-.69,.54,-.43);
    bodyShape.bezierCurveTo(.53,-.24,.43,-.08,.45,.09);
    bodyShape.bezierCurveTo(.48,.28,.65,.49,.57,.64);
    bodyShape.bezierCurveTo(.49,.79,.32,.70,.18,.54);
    bodyShape.bezierCurveTo(.10,.45,.04,.41,-.04,.42);
    bodyShape.closePath();
    const body=new THREE.Mesh(new THREE.ExtrudeGeometry(bodyShape,{depth:.22,bevelEnabled:true,bevelSegments:6,steps:1,bevelSize:.055,bevelThickness:.04}),material(0xf0f0ed,{metalness:.04,roughness:.24}));
    body.position.z=-.12;body.castShadow=true;body.receiveShadow=true;g.add(body);

    // Five-piece maple/mahogany neck and rosewood fingerboard.
    const neckShape=new THREE.Shape();
    neckShape.moveTo(-.105,.39);neckShape.lineTo(.105,.39);neckShape.lineTo(.082,2.58);neckShape.lineTo(-.082,2.58);neckShape.closePath();
    const neck=new THREE.Mesh(new THREE.ExtrudeGeometry(neckShape,{depth:.11,bevelEnabled:false}),material(0x9d7558,{roughness:.58}));
    neck.position.z=-.01;g.add(neck);
    const boardShape=new THREE.Shape();
    boardShape.moveTo(-.086,.42);boardShape.lineTo(.086,.42);boardShape.lineTo(.073,2.52);boardShape.lineTo(-.073,2.52);boardShape.closePath();
    const board=new THREE.Mesh(new THREE.ShapeGeometry(boardShape),material(0x302a29,{roughness:.78}));
    board.position.z=.105;g.add(board);

    // 24 frets and pearl position markers.
    const nutY=2.54,fretLength=1.90;
    for(let fret=1;fret<=24;fret++){
      const y=nutY-fretLength*(1-Math.pow(2,-fret/12));
      const w=.16+(nutY-y)*.007;
      box(g,0,y,.12,w,.009,.012,0xbcc4cb,{metalness:.88,roughness:.22});
    }
    for(const fret of [3,5,7,9,12,15,17,19,21,24]){
      const y=nutY-fretLength*(1-Math.pow(2,-fret/12));
      if(fret===12){cylinder(g,-.03,y,.12,.012,.008,0xd9dce0,"z",16);cylinder(g,.03,y,.12,.012,.008,0xd9dce0,"z",16);}
      else cylinder(g,0,y,.12,.013,.008,0xd9dce0,"z",16);
    }

    // Two Yamaha M3 ceramic double-coil pickups in black soapbar housings.
    for(const y of [-.02,-.27]){
      box(g,0,y,.15,.30,.105,.045,0x171a20,{metalness:.28,roughness:.42});
      for(let i=0;i<4;i++)cylinder(g,-.09+i*.06,y,.178,.013,.012,0x9da5ae,"z",12);
    }

    // High-mass die-cast bridge, four saddles and 19 mm string spacing.
    box(g,0,-.57,.14,.37,.075,.06,0x22262d,{metalness:.78,roughness:.3});
    for(let i=0;i<4;i++){
      const x=-.095+i*.063;
      box(g,x,-.54,.18,.045,.045,.04,0x7e8790,{metalness:.82});
      box(g,x,-.61,.17,.018,.07,.02,0xb5bdc5,{metalness:.9});
    }

    // Four rotary controls: master volume, pickup balancer and 2-band EQ.
    for(const [x,y] of [[.39,-.17],[.45,-.34],[.35,-.48],[.23,-.34]]){
      cylinder(g,x,y,.16,.052,.045,0x17191e,"z",24);
      cylinder(g,x,y,.188,.012,.008,0x8b929a,"z",16);
    }
    // Five-position Performance EQ selector.
    const switchBase=box(g,.13,-.56,.145,.12,.07,.035,0x20242b,{metalness:.5});
    switchBase.rotation.z=-.3;
    const lever=box(g,.13,-.56,.19,.018,.11,.018,0xc0c7ce,{metalness:.9});
    lever.rotation.z=-.65;

    // Four strings across pickups and nut.
    const strings=material(0xdde2e6,{metalness:.95,roughness:.18});
    for(let i=0;i<4;i++){
      const x=-.045+i*.03;
      const line=new THREE.Mesh(new THREE.CylinderGeometry(.0035,.0035,3.12,8),strings);
      line.position.set(x,.98,.135);g.add(line);
    }

    // TRBX paddle headstock and 2+2 covered die-cast tuners.
    box(g,0,2.54,.105,.18,.035,.045,0xe3e4e2);
    const headShape=new THREE.Shape();
    headShape.moveTo(-.08,2.54);headShape.lineTo(.08,2.54);
    headShape.lineTo(.14,2.70);headShape.lineTo(.17,2.89);
    headShape.quadraticCurveTo(.12,3.00,0,3.02);
    headShape.quadraticCurveTo(-.15,2.99,-.16,2.86);
    headShape.lineTo(-.12,2.69);headShape.closePath();
    const head=new THREE.Mesh(new THREE.ExtrudeGeometry(headShape,{depth:.11,bevelEnabled:true,bevelSegments:3,bevelSize:.02,bevelThickness:.015}),material(0xf0f0ed,{roughness:.25}));
    head.position.z=-.01;g.add(head);
    for(let i=0;i<4;i++){
      const side=i%2===0?-1:1,y=2.68+Math.floor(i/2)*.16,x=side*.15;
      cylinder(g,x,y,.035,.035,.045,0x8c959f,"z",16);
      box(g,x+side*.07,y,.035,.12,.024,.035,0x9da6af,{metalness:.88});
    }
    // Metal output-jack plate on the lower body edge.
    box(g,.46,-.63,.105,.12,.13,.025,0x858d96,{metalness:.82});
    cylinder(g,.46,-.63,.13,.035,.02,0x171b20,"z",16);
    return g;
  }

  function makeBass(parent,pink=false){
    if(pink){makePinkMistJazzBass(parent);return;}
    makeTRBX304(parent);
  }

  function makeGPU(parent){
    const g=new THREE.Group();parent.add(g);
    // Reference proportions: 267.01 × 133.94 × 51.13 mm, 2.56-slot card.
    const shroud=new THREE.Shape();
    shroud.moveTo(-1.30,-.57);shroud.lineTo(-1.30,.48);
    shroud.quadraticCurveTo(-1.30,.64,-1.14,.65);
    shroud.lineTo(-.16,.65);shroud.lineTo(0,.52);shroud.lineTo(.16,.65);
    shroud.lineTo(1.14,.65);shroud.quadraticCurveTo(1.30,.64,1.30,.48);
    shroud.lineTo(1.30,-.54);shroud.quadraticCurveTo(1.27,-.66,1.13,-.66);
    shroud.lineTo(-1.15,-.66);shroud.quadraticCurveTo(-1.30,-.66,-1.30,-.57);
    const shell=new THREE.Mesh(new THREE.ExtrudeGeometry(shroud,{depth:.50,bevelEnabled:true,bevelSegments:4,steps:1,bevelSize:.035,bevelThickness:.025}),material(0x242831,{metalness:.32,roughness:.48}));
    shell.position.z=-.25;shell.castShadow=true;shell.receiveShadow=true;g.add(shell);

    // Protective backplate: dark, nearly full-length plate with a clean geometric outline.
    box(g,0,0,-.285,2.48,1.20,.035,0x30343d,{metalness:.62,roughness:.46});
    box(g,-.90,.04,-.31,.48,.28,.018,0x242a34,{metalness:.5});
    box(g,.90,-.04,-.31,.48,.28,.018,0x242a34,{metalness:.5});

    // Two 100 mm Axial-tech fans. Keep blades dark; the silver centre caps are the visual anchor.
    for(const x of [-.64,.64]){
      const fan=new THREE.Group();fan.position.set(x,0,.275);g.add(fan);
      cylinder(fan,0,0,0,.505,.035,0x11141a,"z",64);
      const outer=new THREE.Mesh(new THREE.TorusGeometry(.485,.026,8,64),material(0x454b55,{metalness:.55,roughness:.42}));
      outer.position.z=.025;fan.add(outer);
      cylinder(fan,0,0,.027,.445,.018,0x1a1e26,"z",64);
      for(let i=0;i<11;i++){
        const bladeShape=new THREE.Shape();
        bladeShape.moveTo(.09,-.055);
        bladeShape.bezierCurveTo(.17,-.18,.34,-.25,.425,-.13);
        bladeShape.bezierCurveTo(.40,-.015,.27,.11,.13,.14);
        bladeShape.bezierCurveTo(.16,.045,.13,-.015,.09,-.055);
        const blade=new THREE.Mesh(new THREE.ShapeGeometry(bladeShape),material(0x343a44,{side:THREE.DoubleSide,metalness:.28,roughness:.58}));
        blade.position.z=.045;blade.rotation.z=i*Math.PI*2/11;fan.add(blade);
      }
      cylinder(fan,0,0,.065,.155,.055,0x8e969f,"z",48);
      cylinder(fan,0,0,.098,.112,.018,0xc6cbd0,"z",48);
      const hubCanvas=document.createElement("canvas");hubCanvas.width=256;hubCanvas.height=128;
      const hctx=hubCanvas.getContext("2d");hctx.fillStyle="#b9c0c8";hctx.fillRect(0,0,256,128);
      hctx.fillStyle="#20252d";hctx.font="bold 48px Arial";hctx.textAlign="center";hctx.textBaseline="middle";hctx.fillText("ASUS",128,64);
      const hubTexture=new THREE.CanvasTexture(hubCanvas);hubTexture.colorSpace=THREE.SRGBColorSpace;
      const logo=new THREE.Mesh(new THREE.CircleGeometry(.095,48),new THREE.MeshBasicMaterial({map:hubTexture}));
      logo.position.z=.11;fan.add(logo);
    }

    // Angular front shroud accents and restrained model markings.
    const trim=material(0x68717c,{metalness:.58,roughness:.4});
    const leftSlash=box(g,-1.08,.42,.265,.035,.31,.018,0x707984);leftSlash.rotation.z=-.52;
    const rightSlash=box(g,1.08,.42,.265,.035,.31,.018,0x707984);rightSlash.rotation.z=.52;
    box(g,0,.625,.265,.78,.025,.018,0x59616d,{metalness:.6});
    box(g,0,-.625,.265,1.65,.025,.018,0x4d5560,{metalness:.6});
    // PCI bracket and gold PCIe edge connector.
    box(g,-1.34,0,-.005,.09,1.25,.53,0xaeb6bf,{metalness:.88,roughness:.28});
    for(let i=0;i<9;i++)box(g,-1.345,-.42+i*.105,-.285,.025,.075,.035,0xd9b96d,{metalness:.88});
    // 16-pin power connector and top edge profile.
    box(g,.86,.685,-.02,.32,.09,.22,0x171b22);
    box(g,0,.685,-.01,1.78,.045,.20,0x20252d);
    // The model is intentionally restrained: no invented cyan lighting or exposed decorative fins.
    g.rotation.y=-.10;g.rotation.x=.025;return g;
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
    if(viewerRoot){viewerScene.remove(viewerRoot);viewerRoot.traverse(o=>{o.geometry?.dispose();if(o.material&&!Array.isArray(o.material)){o.material.map?.dispose();o.material.dispose();}});}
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
    // Murasame: long green hair, vivid red hair ornament and a red-and-white shrine maiden outfit.
    const px=2,py=2;ctx.save();ctx.translate(Math.round(x-18),Math.round(y-40));
    const R=(a,b,w,h,col)=>rect(ctx,a*px,b*py,w*px,h*py,col);
    const hair="#58b878",hairLight="#a3e6a9",hairMid="#388d62",hairDark="#205b49";
    const white="#f8f1e5",whiteShade="#c9c7bd",red="#b82e4d",redLight="#ed6274",skin="#f3c6ad",skinShade="#d99583",dark="#34283b",gold="#f0c86c";
    const lift=moving&&step%2?1:0;
    // Long green hair silhouette and flowing side locks.
    R(4,4,10,12,hairDark);R(3,6,3,10,hairMid);R(12,6,3,10,hairMid);
    R(4,3,10,10,hair);R(3,9,2,6,hair);R(13,9,2,6,hair);
    R(5,4,2,8,hairLight);R(10,4,2,7,hairLight);
    R(4,14,2,3,hairDark);R(13,14,2,3,hairDark);
    // Large vermilion ribbon, clearly visible above the fringe.
    R(3,1,4,2,red);R(2,2,3,2,redLight);R(6,2,3,2,red);R(5,1,2,2,gold);
    R(3,3,3,1,redLight);R(7,3,2,1,redLight);
    // Face, green fringe and warm red eyes.
    R(5,5,8,5,skin);R(5,5,8,2,hair);R(4,6,2,4,hairMid);R(12,6,2,4,hair);
    R(6,7,1,1,"#9d344e");R(10,7,1,1,"#9d344e");R(7,9,3,1,skinShade);
    // White sleeves with red cuffs and a red shrine-maiden hakama.
    R(2,10,4,4,white);R(12,10,4,4,white);R(1,12,4,2,red);R(13,12,4,2,red);
    R(5,10,8,3,white);R(5,12,8,1,gold);R(4,13,10,4,red);
    R(5,14,3,3,redLight);R(10,14,3,3,"#81233e");
    R(8,12,2,2,gold);
    // Shoes and subtle step animation.
    R(5,17-lift,3,2,dark);R(10,17-(moving?1-lift:0),3,2,dark);
    R(5,19-lift,3,1,red);R(10,19-(moving?1-lift:0),3,1,red);
    // Directional face/hair silhouette adjustments.
    if(dir==="up"){R(5,6,8,4,hairMid);R(6,9,6,2,hairDark);}
    else if(dir==="left"){R(4,7,3,3,hairMid);R(11,8,1,1,"#9d344e");}
    else if(dir==="right"){R(11,7,3,3,hairMid);R(6,8,1,1,"#9d344e");}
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
  function closeViewer(){cancelAnimationFrame(viewerFrame);viewerObserver?.disconnect();viewerObserver=null;if(viewerRoot){viewerRoot.traverse(o=>{o.geometry?.dispose();if(o.material&&!Array.isArray(o.material)){o.material.map?.dispose();o.material.dispose();}});}if(viewerRenderer){viewerRenderer.dispose();viewerRenderer.domElement.remove();viewerRenderer=null;}viewerScene=null;viewerCamera=null;viewerRoot=null;viewerDrag=null;}
  function closeDetail(){closeViewer();detail?.remove();detail=null;gameCanvas?.focus();}
  async function initViewer(index){
    try{
      THREE=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js");if(!detail?.isConnected)return;
      const host=$("#collection-detail-view",detail);viewerScene=new THREE.Scene();viewerScene.background=new THREE.Color(0x100d18);
      viewerCamera=new THREE.PerspectiveCamera(35,1,.1,60);const isBass=catalog[index].id==="trbx"||catalog[index].id==="pinkmist";viewerCamera.position.set(4.5,isBass?4.0:3.1,isBass?6.8:5.8);viewerCamera.lookAt(0,isBass?1.12:.1,0);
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