/** Original procedural educational sculptures. No character/IP extraction, external API or credits. */
import * as T from "three";
import { GLTFExporter } from "three/addons/exporters/GLTFExporter.js";
import fs from "node:fs/promises";
import crypto from "node:crypto";
globalThis.FileReader = class {
  result = null;
  onloadend = null;
  readAsArrayBuffer(blob) {
    blob.arrayBuffer().then((a) => {
      this.result = a;
      this.onloadend?.();
    });
  }
  readAsDataURL(blob) {
    blob.arrayBuffer().then((a) => {
      this.result = `data:${blob.type};base64,${Buffer.from(a).toString("base64")}`;
      this.onloadend?.();
    });
  }
};
const material = (name, color, metalness = 0.1, roughness = 0.55) =>
  new T.MeshStandardMaterial({ name, color, metalness, roughness });
const ivory = material("Warm limestone", "#e8dec9", 0.04, 0.72),
  bronze = material("Aged bronze", "#b17e3b", 0.72, 0.32),
  gold = material("Brushed gold", "#d6ae57", 0.75, 0.28),
  navy = material("Cobalt enamel", "#254c73", 0.3, 0.26),
  coral = material("Oxide stone", "#b16455", 0.15, 0.68),
  green = material("Olive enamel", "#6c986d", 0.15, 0.48),
  paper = material("Archive paper", "#dcd4ba", 0, 0.9),
  ink = material("Ink leather", "#263942", 0.05, 0.67);
function mesh(
  g,
  mat,
  name,
  at = [0, 0, 0],
  scale = [1, 1, 1],
  rot = [0, 0, 0],
) {
  const m = new T.Mesh(g, mat);
  m.name = name;
  m.position.set(...at);
  m.scale.set(...scale);
  m.rotation.set(...rot);
  return m;
}
const add = (group, g, mat, name, at, scale, rot) => {
  const m = mesh(g, mat, name, at, scale, rot);
  group.add(m);
  return m;
};
const box = (g, mat, name, at, scale, rot) =>
  add(g, new T.BoxGeometry(1, 1, 1), mat, name, at, scale, rot);
const orb = (g, mat, name, at, scale, rot) =>
  add(g, new T.SphereGeometry(1, 24, 16), mat, name, at, scale, rot);
const cyl = (g, mat, name, at, scale, rot) =>
  add(g, new T.CylinderGeometry(1, 1, 1, 32), mat, name, at, scale, rot);
const torus = (g, mat, name, r, t, at, rot) =>
  add(g, new T.TorusGeometry(r, t, 8, 64), mat, name, at, [1, 1, 1], rot);
function pedestal(g) {
  cyl(g, ivory, "Circular limestone plinth", [0, -1.28, 0], [0.95, 0.16, 0.75]);
  cyl(g, bronze, "Bronze plinth reveal", [0, -1.38, 0], [1, 0.055, 0.78]);
}
const silver=material('Brushed silver','#c4cbd0',.86,.3);
const crease=material('Carved limestone shadow','#a59c89',.02,.83);
function bust() {
  const g = new T.Group();
  g.name = "Original Greek Philosopher Bust";
  pedestal(g);
  // A continuous taper joins cloth, collar and neck to the base of the cast.
  const shoulderProfile = [
    [.38,-1.23],[.66,-1.18],[.80,-1.05],[.82,-.94],[.7,-.85],
    [.47,-.72],[.30,-.62],[.22,-.48],[.23,-.30],
  ].map(([radius,y])=>new T.Vector2(radius,y));
  add(g,new T.LatheGeometry(shoulderProfile,56),ivory,"Himation",[0,0,0],[1,1,.67]);
  cyl(g, ivory, "Neck", [0,-.37,0], [.225,.56,.235]);
  const head=new T.SphereGeometry(1,64,48);
  const coords=head.attributes.position;
  for(let i=0;i<coords.count;i++){
    const x=coords.getX(i), y=coords.getY(i), z=coords.getZ(i);
    const eye=Math.exp(-(((Math.abs(x)-.39)/.24)**2)-(((y-.22)/.13)**2));
    const cheek=Math.exp(-(((Math.abs(x)-.49)/.35)**2)-(((y+.07)/.25)**2));
    const forward=Math.max(0,z);
    coords.setXYZ(i,x*(.47-.055*Math.max(0,-y)),.26+y*.64,z*.405+forward*(.075*cheek-.09*eye));
  }
  head.computeVertexNormals();add(g,head,ivory,"Carved face");
  for (const sign of [-1, 1]) {
    orb(g, ivory, "Ear", [sign * 0.46, 0.25, 0], [0.095, 0.16, 0.09]);
    orb(g,crease,"Ear concha",[sign*.487,.27,.063],[.044,.082,.022]);
    orb(
      g,
      crease,
      "Eye shadow",
      [sign * 0.18, 0.4, 0.335],
      [0.105, 0.038, 0.034],
    );
    orb(
      g,
      ivory,
      "Brow",
      [sign * 0.18, 0.47, 0.35],
      [0.15, 0.065, 0.055],
      [0, 0, sign * 0.12],
    );
  }
  orb(g, ivory, "Nose", [0, 0.22, 0.43], [0.105, 0.24, 0.13]);
  orb(g, ivory, "Upper lip", [0,.035,.418],[.165,.035,.055]);
  for(const side of [-1,1]) orb(g,ivory,"Carved moustache",[side*.105,.09,.445],[.16,.065,.075],[0,0,side*-.25]);
  orb(g, ivory, "Beard volume", [0, -0.16, 0.24], [0.4, 0.4, 0.28]);
  // Each tapered lock follows a curved ridge, with narrower terminals at scalp and beard.
  function lock(name, points, radius) {
    const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const steps=16,sides=7,geometry=new T.TubeGeometry(path,steps,radius,sides,false);
    const pos=geometry.attributes.position, v=new T.Vector3();
    for(let j=0;j<=steps;j++){
      const t=j/steps,center=path.getPointAt(t),weight=.12+.88*Math.pow(Math.sin(Math.PI*t),.48);
      for(let k=0;k<=sides;k++){
        const index=j*(sides+1)+k;
        v.fromBufferAttribute(pos,index).sub(center).multiplyScalar(weight).add(center);
        pos.setXYZ(index,v.x,v.y,v.z);
      }
    }
    geometry.computeVertexNormals();add(g,geometry,ivory,name);
  }
  for(let i=0;i<34;i++){
    const angle=i*2*Math.PI/34;
    const point=(a,r,y)=>[Math.sin(a)*r,y,Math.cos(a)*r*.85];
    const front=Math.max(0,Math.cos(angle));
    lock("Waved hair",[
      point(angle-.38,.13,.88),point(angle-.30,.34,.82),
      point(angle-.13,.47,.69),point(angle+.05,.48,.53),
      point(angle+.12,.46,.28+.25*front+.055*Math.sin(i*2))
    ],.075);
  }
  for(let i=0;i<25;i++){
    const a=(i/24-.5)*Math.PI*1.25,x=Math.sin(a),z=Math.cos(a);
    lock("Carved beard lock",[[x*.42,.12+.08*Math.abs(x),.16+z*.27],
      [x*.40+.024,-.05,.16+z*.33],[x*.33-.018,-.23,.15+z*.32],
      [x*.23,-.49+.17*Math.abs(x),.13+z*.23]],.066);
  }
  for(let i=0;i<6;i++){
    const y=-.81-i*.057;
    lock("Cloth fold",[[-.53,y+.14,.22],[-.25,y+.025,.36],[.05,y-.08,.40],[.38,y-.09,.32],[.65,y-.04,.15]],.042);
  }
  return g;
}
function coin() {
  const g = new T.Group();
  g.name = "Original Symbolic Euro Coin";
  cyl(
    g,
    gold,
    "Coin outer metal",
    [0, 0, 0],
    [1.15, 0.12, 1.15],
    [Math.PI / 2, 0, 0],
  );
  cyl(
    g,
    silver,
    "Coin central alloy",
    [0, 0, 0.075],
    [0.84, 0.035, 0.84],
    [Math.PI / 2, 0, 0],
  );
  torus(g, bronze, "Milled rim", 1.06, 0.035, [0, 0, 0.075]);
  for (let i = 0; i < 40; i++) {
    const a = (i / 40) * Math.PI * 2;
    box(
      g,
      bronze,
      "Coin rim milling",
      [Math.cos(a) * 1.1, Math.sin(a) * 1.1, 0],
      [0.02, 0.02, 0.13],
      [0, 0, a],
    );
  }
  const curve = new T.CatmullRomCurve3(
    Array.from({ length: 45 }, (_, i) => {
      const a = Math.PI * 0.24 + (i / 44) * Math.PI * 1.52;
      return new T.Vector3(Math.cos(a) * 0.43, Math.sin(a) * 0.62, 0.12);
    }),
  );
  add(
    g,
    new T.TubeGeometry(curve, 48, 0.065, 8, false),
    bronze,
    "Raised euro crescent",
  );
  for (const y of [-0.14, 0.14])
    box(g, bronze, "Euro crossbar", [-0.15, y, 0.12], [0.7, 0.065, 0.085]);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    add(g, new T.OctahedronGeometry(0.04), bronze, "Symbolic star", [
      Math.cos(a) * 0.95,
      Math.sin(a) * 0.95,
      0.1,
    ]);
  }
  return g;
}
function column() {
  const g = new T.Group();
  g.name = "Original Fractured Civic Column";
  box(g, ivory, "Foundation", [0, -1.27, 0], [1.65, 0.18, 1.1]);
  box(g, bronze, "Foundation reveal", [0, -1.38, 0], [1.78, 0.05, 1.2]);
  const pieces = [
    { p: [-0.13, -0.65, 0], r: [0, 0, 0], h: 0.92 },
    { p: [0.03, 0.24, 0.03], r: [0.03, 0, -0.13], h: 0.68 },
    { p: [0.19, 0.95, 0.02], r: [0, 0.05, -0.2], h: 0.42 },
  ];
  pieces.forEach((v, j) => {
    const chunk = new T.Group();
    chunk.position.set(...v.p);
    chunk.rotation.set(...v.r);
    cyl(
      chunk,
      j === 1 ? coral : ivory,
      "Broken column segment",
      [0, 0, 0],
      [0.43, v.h, 0.43],
    );
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      cyl(
        chunk,
        ivory,
        "Fluted stone rib",
        [Math.cos(a) * 0.41, 0, Math.sin(a) * 0.41],
        [0.037, v.h, 0.037],
      );
    }
    g.add(chunk);
  });
  box(
    g,
    ivory,
    "Displaced capital",
    [0.3, 1.22, 0.03],
    [1.1, 0.17, 0.8],
    [0, 0, -0.2],
  );
  for (let i = 0; i < 5; i++)
    add(
      g,
      new T.TetrahedronGeometry(0.11 + i * 0.018),
      coral,
      "Stone fragment",
      [-0.8 + i * 0.39, -1.1, 0.45],
      [1, 0.7, 1],
      [i, i * 0.7, i * 0.3],
    );
  return g;
}
function restored() {
  const g = new T.Group();
  g.name = "Original Restored Columns";
  box(g, ivory, "Shared foundation", [0, -1.2, 0], [2.4, 0.18, 1]);
  for (let j = 0; j < 3; j++) {
    const x = (j - 1) * 0.8;
    cyl(g, ivory, "Restored column shaft", [x, -0.15, 0], [0.21, 1.88, 0.21]);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      cyl(
        g,
        ivory,
        "Column fluting",
        [x + Math.cos(a) * 0.2, -0.15, Math.sin(a) * 0.2],
        [0.023, 1.88, 0.023],
      );
    }
    box(g, gold, "Capital reveal", [x, 0.8, 0], [0.48, 0.055, 0.44]);
    box(g, ivory, "Restored capital", [x, 0.91, 0], [0.56, 0.16, 0.5]);
  }
  box(g, ivory, "Restored architrave", [0, 1.07, 0], [2.35, 0.14, 0.5]);
  return g;
}
function parthenon() {
  const g = new T.Group();
  g.name = "Original Stylized Parthenon";
  for (let j = 0; j < 3; j++)
    box(
      g,
      ivory,
      "Temple stylobate",
      [0, -0.98 + j * 0.09, 0],
      [2.7 - j * 0.13, 0.09, 1.65 - j * 0.13],
    );
  for (let side of [-1, 1])
    for (let i = 0; i < 8; i++) {
      const x = -1.07 + i * (2.14/7);
      cyl(
        g,
        ivory,
        "Peristyle column",
        [x, -0.24, side * 0.55],
        [0.09, 1.2, 0.09],
      );
      for(let rib=0;rib<8;rib++){const a=rib/8*Math.PI*2;cyl(g,ivory,"Doric flute",[x+Math.cos(a)*.087,-.24,side*.55+Math.sin(a)*.087],[.012,1.18,.012]);}
      cyl(
        g,
        ivory,
        "Doric capital",
        [x, 0.37, side * 0.55],
        [0.13, 0.08, 0.13],
      );
    }
  for(const side of[-1,1])for(const z of[-.28,0,.28]){cyl(g,ivory,"Side peristyle column",[side*1.07,-.24,z],[.09,1.2,.09]);box(g,ivory,"Side capital",[side*1.07,.37,z],[.23,.08,.23]);}
  box(g, ivory, "Temple architrave", [0, 0.47, 0], [2.55, 0.15, 1.46]);
  const shape = new T.Shape();
  shape.moveTo(-1.31, 0);
  shape.lineTo(0, 0.44);
  shape.lineTo(1.31, 0);
  shape.closePath();
  add(
    g,
    new T.ExtrudeGeometry(shape, { depth: 1.5, bevelEnabled: false }),
    ivory,
    "Triangular pediment",
    [0, 0.55, -0.75],
  );
  for (let i = 0; i < 11; i++)
    box(
      g,
      bronze,
      "Frieze triglyph",
      [-1.15 + i * 0.23, 0.48, 0.74],
      [0.018, 0.12, 0.016],
    );
  return g;
}
function archive() {
  const g = new T.Group();
  g.name = "Original Economic Archive Folio";
  const tilt = new T.Group();
  tilt.rotation.set(0.12, -0.2, -0.08);
  box(tilt, ink, "Leather folio cover", [0, -0.05, 0], [1.65, 2.1, 0.13]);
  box(tilt, paper, "Paper stack", [0.035, 0.015, 0.1], [1.5, 1.94, 0.1]);
  box(tilt, bronze, "Spine", [-0.79, -0.05, 0.02], [0.08, 2.13, 0.19]);
  for (let i = 0; i < 10; i++)
    box(
      tilt,
      bronze,
      "Typeset record line",
      [i % 3 === 0 ? -0.1 : 0, 0.63 - i * 0.13, 0.158],
      [i % 3 === 0 ? 0.9 : 1.15, 0.014, 0.009],
    );
  box(tilt, navy, "Document header", [0, 0.87, 0.158], [1.16, 0.07, 0.01]);
  cyl(
    tilt,
    coral,
    "Wax archive seal",
    [0.44, -0.71, 0.19],
    [0.16, 0.05, 0.16],
    [Math.PI / 2, 0, 0],
  );
  box(tilt, gold, "Folio ribbon", [0.47, -0.96, 0.19], [0.1, 0.35, 0.012]);
  g.add(tilt);
  return g;
}
const assets = [
  ["philosopher-bust", bust, "A"],
  ["euro-coin", coin, "B"],
  ["fractured-column", column, "C"],
  ["restored-columns", restored, "D"],
  ["parthenon", parthenon, "H"],
  ["archive-folio", archive, "ARCHIVE"],
];
await fs.mkdir("public/assets/models", { recursive: true });
const manifest = {
  version: 1,
  generator: "scripts/generate-original-meshes.mjs",
  authorship:
    "Original locally authored procedural meshes, not Tripo-generated and not historical documentary evidence.",
  license: "CC0-1.0",
  cost: "No external services or credits used.",
  runtime:
    "glTF2.0 binary; physically based metallic-roughness materials; local assets only.",
  assets: [],
};
for (const [id, fn, mission] of assets) {
  const group = fn();
  group.updateMatrixWorld(true);
  let triangles = 0,
    meshes = 0;
  group.traverse((o) => {
    if (o.isMesh) {
      meshes++;
      triangles +=
        (o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3;
    }
  });
  const array = await new GLTFExporter().parseAsync(group, {
    binary: true,
    onlyVisible: true,
  });
  const bytes = Buffer.from(array);
  const file = `public/assets/models/${id}.glb`;
  await fs.writeFile(file, bytes);
  const bounds = new T.Box3().setFromObject(group);
  manifest.assets.push({
    id,
    mission,
    path: `assets/models/${id}.glb`,
    bytes: bytes.length,
    sha256: crypto.createHash("sha256").update(bytes).digest("hex"),
    meshes,
    triangles,
    bounds: { min: bounds.min.toArray(), max: bounds.max.toArray() },
    materials: "MeshStandardMaterial PBR, no external textures",
    fallback:
      "Existing original local2D art remains visible if WebGL is unavailable.",
  });
  group.traverse((o) => {
    o.geometry?.dispose();
  });
}
await fs.writeFile(
  "public/assets/models/manifest.json",
  JSON.stringify(manifest, null, 2),
);
console.log(
  manifest.assets.map((x) => ({
    id: x.id,
    bytes: x.bytes,
    triangles: x.triangles,
  })),
);
