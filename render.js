const $ = (s) => document.querySelector(s), PI = Math.PI, TAU = 2 * PI, { sin, cos, sqrt, abs, atan2, min, max, hypot, floor } = Math, V = T.Vector3, C = T.Color;
const clamp = (v, a = 0, b = 1) => max(a, min(v, b)), mix = (a, b, t2) => a + (b - a) * t2, damp = (a, b, k, dt) => mix(a, b, 1 - Math.exp(-k * dt)), angle = (a) => atan2(sin(a), cos(a));
let seed = 13275;
const rand = () => (seed = Math.imul(seed, 1664525) + 1013904223 >>> 0) / 4294967296, pick = (a) => a[floor(rand() * a.length)];
const key = "istanbul.dokuzcan.3";
function stored(k) {
  try {
    return JSON.parse(localStorage.getItem(k));
  } catch {
    return null;
  }
}
const opt = Object.assign({ volume: 0.65, music: 0.37, quality: matchMedia("(pointer:coarse)").matches ? 0 : 1, look: 1, hints: true }, stored(key + "opt"));
let scene = new T.Scene(), cam = new T.PerspectiveCamera(59, 1, 0.034, 390), renderer, sun, hemi, ground, sea, mirror, sky, reflectCam, night = 0, clockTime = 18.5, t = 0, ready = false, mode = "title", frame = 0;
const tex = {}, uni = { time: { value: 0 }, dark: { value: 0 }, sky: { value: null }, refl: { value: null }, quality: { value: 1 } };
function canvasTex(w, h, draw, srgb = true) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const q = new T.CanvasTexture(c);
  if (srgb) q.colorSpace = T.SRGBColorSpace;
  return q;
}
function radial(stops) {
  return canvasTex(128, 128, (c) => {
    let g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (let [r, col] of stops) g.addColorStop(r, col);
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
}
function mesh(g, m, p = scene, x = 0, y = 0, z = 0) {
  let o = new T.Mesh(g, m);
  p.add(o);
  o.position.set(x, y, z);
  return o;
}
function group(parent = scene, x = 0, y = 0, z = 0) {
  let o = new T.Group();
  o.position.set(x, y, z);
  parent.add(o);
  return o;
}
function lam(color, props) {
  return new T.MeshLambertMaterial({ color, ...props });
}
function basic(color, props) {
  return new T.MeshBasicMaterial({ color, ...props });
}
const geom = { cube: new T.BoxGeometry(), sphere: new T.SphereGeometry(1, 16, 12), quad: new T.PlaneGeometry(), tube: new T.CylinderGeometry(1, 1, 1, 12) };
function part(parent, g, m, x, y, z, w = 1, h = 1, d = 1) {
  let o = mesh(g, m, parent, x, y, z);
  o.scale.set(w, h, d);
  o.castShadow = o.receiveShadow = true;
  return o;
}
const orb = (p, m, ...v) => part(p, geom.sphere, m, ...v);
// Combine rigid repeated parts before rendering moving vehicles.
function packParts(group2) {
  const sets = /* @__PURE__ */ new Map();
  for (let o of group2.children) {
    if (!o.isMesh || o.material.transparent) continue;
    let id = o.geometry.id + "-" + o.material.id;
    if (!sets.has(id)) sets.set(id, []);
    sets.get(id).push(o);
  }
  for (let items of sets.values()) {
    if (items.length < 3) continue;
    let first = items[0], batch = new T.InstancedMesh(first.geometry, first.material, items.length);
    batch.castShadow = first.castShadow;
    batch.receiveShadow = first.receiveShadow;
    items.forEach((o, i) => {
      o.updateMatrix();
      batch.setMatrixAt(i, o.matrix);
      group2.remove(o);
    });
    group2.add(batch);
  }
}
function resize() {
  if (!renderer) return;
  cam.aspect = innerWidth / innerHeight;
  cam.updateProjectionMatrix();
  let scale = min(devicePixelRatio, 1.65, Math.sqrt([78e4, 205e4, 41e5][opt.quality] / (innerWidth * innerHeight)));
  renderer.setPixelRatio(scale);
  renderer.setSize(innerWidth, innerHeight, false);
  mirror.setSize(floor(innerWidth * scale * 0.5), floor(innerHeight * scale * 0.5));
  uni.quality.value = opt.quality;
  if (sun && sun.shadow.mapSize.x !== (opt.quality ? 2048 : 1024)) {
    sun.shadow.mapSize.setScalar(opt.quality ? 2048 : 1024);
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
  }
}
window.addEventListener("resize", resize);
async function initRender() {
  renderer = new T.WebGLRenderer({ canvas: $("#world"), antialias: true, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: true });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  mirror = new T.WebGLRenderTarget(800, 450, { type: T.UnsignedByteType });
  reflectCam = cam.clone();
  uni.refl.value = mirror.texture;
  resize();
  let loader = new T.TextureLoader();
  await Promise.all(["sky", "houses", "shops", "road", "roof", "extra", "vine"].map(async (id) => {
    let m = tex[id] = await loader.loadAsync(ASSETS[id]);
    m.colorSpace = T.SRGBColorSpace;
    m.anisotropy = min(8, renderer.capabilities.getMaxAnisotropy());
  }));
  uni.sky.value = tex.sky;
  scene.fog = new T.FogExp2(16766892, 0.013);
  sun = new T.DirectionalLight(16766368, 3);
  hemi = new T.HemisphereLight(14477311, 16760725, 1.65);
  scene.add(sun, sun.target, hemi);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -28, right: 28, top: 28, bottom: -28, near: 1, far: 130 });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.mapSize.setScalar(opt.quality ? 2048 : 1024);
  sun.shadow.bias = -22e-5;
  sun.shadow.normalBias = 0.019;
  sky = mesh(new T.SphereGeometry(300, 48, 32), new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: uni,
    vertexShader: `
 varying vec3 dir;
 void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `
 varying vec3 dir;uniform sampler2D sky;uniform float dark;
 void main(){
 vec3 d=normalize(dir);float a=atan(d.x,-d.z);
 float u=.5+a/2.65;float v=asin(d.y)*1.22+.034+(cameraPosition.y>0.?cameraPosition.y*(cameraPosition.z< -110.?.0087:.0047):0.);
 if(u>1.)u=1.-(u-1.)*.39;
 if(u<0.)u=-u*.39;
 vec3 c=texture2D(sky,vec2(u,clamp(v,.005,.995))).rgb;
 c=mix(c,vec3(.87,.5,.33)*(1.-clamp(v,0.,1.))+vec3(.12,.25,.46)*clamp(v,0.,1.),smoothstep(2.4,3.14,abs(a))); c=mix(c,vec3(.13,.28,.54),smoothstep(.86,1.7,v));
 float star=step(.9985,fract(sin(dot(floor(vec2(a,v)*490.),vec2(45.35,56.23)))*42852.76));
 float moon=1.-smoothstep(.022,.024,length(vec2((u-.668)*2.65,(v-.264)*.82)));
 vec3 blue=vec3(.007,.014,.042)+c*vec3(.033,.079,.24);
 blue+=vec3(.78,.875,1.)*(star*.45*smoothstep(.35,.85,v)+moon*.94);
 c=mix(c,blue,dark);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`
  }));
  sky.renderOrder = -10;
  tex.road.wrapS = tex.road.wrapT = T.RepeatWrapping;
  const bump = canvasTex(1024, 1024, (c, w, h) => {
    c.drawImage(tex.road.image, 0, 0, w, h);
    let im = c.getImageData(0, 0, w, h), b = im.data, f = new Float32Array(w * h);
    for (let i = 0; i < f.length; i++) f[i] = clamp((b[4 * i + 1] - 22) / 100);
    function sample(i) {
      return f[i & f.length - 1];
    }
    for (let i = 0; i < f.length; i++) {
      let a = 0, y = 0;
      for (let j = -2; j <= 2; j++) {
        a += sample(i - 3 + j * w) - sample(i + 3 + j * w);
        y += sample(i + j + w * 3) - sample(i + j - w * 3);
      }
      b[4 * i] = 128 + a * 19;
      b[4 * i + 1] = 128 + y * 19;
      b[4 * i + 2] = 245;
    }
    c.putImageData(im, 0, 0);
  }, false);
  bump.wrapS = bump.wrapT = T.RepeatWrapping;
  bump.anisotropy = 4;
  let mat = new T.MeshStandardMaterial({ map: tex.road, normalMap: bump, normalScale: new T.Vector2(0.68, 0.68), roughness: 0.58, color: 12171196 });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uni);
    s.vertexShader = "varying vec3 world;\n" + s.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nworld=(modelMatrix*vec4(position,1.)).xyz;");
    s.fragmentShader = "varying vec3 world;uniform sampler2D refl;uniform float quality;uniform mat4 projectionMatrix;\n" + s.fragmentShader.replace("#include <opaque_fragment>", `
 vec3 eye=normalize(cameraPosition-world);
 vec3 nw=inverseTransformDirection(normal,viewMatrix);
 vec2 uv=world.xz;
 float wet=smoothstep(-.92,1.6,sin(uv.x*1.7+sin(uv.y*3.))+.66*sin(uv.y*2.1+uv.x)+.6*sin(uv.x*4.+uv.y*1.7));
 vec4 clip=projectionMatrix*vec4(-vViewPosition,1.);
 vec2 screen=clip.xy/clip.w*vec2(-.5,.5)+.5;
 vec3 light=quality<.5?vec3(.42,.365,.32):texture2D(refl,screen+nw.xz*.067).rgb;
 float amount=(.04+.44*pow(1.-max(eye.y,0.),3.))*(.24+wet);
 outgoingLight=mix(outgoingLight,light,amount);
 #include <opaque_fragment>`);
  };
  let street = new T.PlaneGeometry(180, 128);
  let uv = street.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 52, uv.getY(i) * 37);
  ground = mesh(street, mat, scene, 0, 0, 28);
  ground.rotation.x = -PI / 2;
  ground.receiveShadow = true;
  sea = mesh(new T.PlaneGeometry(580, 570), new T.ShaderMaterial({
    uniforms: uni,
    vertexShader: `
 varying vec3 pos;varying vec4 clip;
 void main(){pos=(modelMatrix*vec4(position,1.)).xyz;clip=projectionMatrix*viewMatrix*vec4(pos,1.);gl_Position=clip;}`,
    fragmentShader: `
 varying vec3 pos;varying vec4 clip;uniform sampler2D refl;uniform float time,dark,quality;
 void main(){
 vec2 p=pos.xz;float s=time;
 float f=sin(p.y*5.+sin(p.x*1.9+s)+s*1.4)*.55+sin(p.y*11.-s*2.4+p.x*2.)*.25+sin(s*3.+p.y*22.+sin(p.x*5.-s))*.17+sin(p.y*43.+p.x*6.+s*4.)*.1;
 vec2 uv=clip.xy/clip.w*vec2(-.5,.5)+.5;
 vec3 view=normalize(pos-cameraPosition);
 vec3 c=texture2D(refl,clamp(uv+vec2(.014*sin(p.x+s+f),f*.075+.035),.001,.999)).rgb;
 if(quality<.5)c=vec3(.68,.43,.3)*(1.-.84*dark);
 float glint=pow(max(0.,1.-abs(view.x-.431+f*.1)),17.)*smoothstep(.05,.78,f);
 vec3 water=vec3(.009,.085,.116)*(.73+f*.38)*(1.-.79*dark);
 c=mix(water,c,.37-.22*abs(view.y)+f*.12)+glint*vec3(2.,1.1,.47)*(1.-dark);
 c=mix(c,vec3(.42,.32,.3)*(1.-.87*dark),smoothstep(82.,240.,distance(pos,cameraPosition))*.78);gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`
  }), scene, 0, -0.68, -58.5);
  sea.rotation.x = -PI / 2;
  tex.shadow = radial([[0, "#070205eb"], [0.56, "#0e040598"], [1, "#14050700"]]);
  tex.glow = radial([[0, "#fffbeaff"], [0.085, "#fff1b8bb"], [0.28, "#ffae4a47"], [0.65, "#f7702316"], [1, "#e15d1800"]]);
}
let weather = 0;
function lighting() {
  night = clamp((clockTime - 18.8) / 1.9) * clamp((30 - clockTime) / 1.8);
  uni.dark.value = night;
  uni.time.value = t;
  sun.position.set(player.x + 24, 34, player.z - 49);
  sun.target.position.set(player.x, 0, player.z);
  sun.color.setHex(16765850).lerp(new C(10206463), night);
  sun.intensity = 3.75 - 3.19 * night;
  hemi.color.setHex(14214399).lerp(new C(8164810), night);
  hemi.intensity = 1.58 - 0.58 * night;
  hemi.groundColor.setHex(16764843).lerp(new C(6575218), night);
  scene.fog.color.setHex(11635060).lerp(new C(2437458), night);
  scene.fog.density = (crossing || state.island ? 61e-4 : 76e-4) + weather * 6e-3;
}
function render() {
  frame++;
  lighting();
  if (opt.quality > 0) {
    let rc = reflectCam;
    rc.position.copy(cam.position);
    rc.position.y *= -1;
    rc.fov = cam.fov;
    rc.aspect = cam.aspect;
    rc.updateProjectionMatrix();
    rc.up.set(0, -1, 0);
    let a = cam.getWorldDirection(new V());
    a.y *= -1;
    rc.lookAt(a.add(rc.position));
    if (isleGround) isleGround.visible = false;
    ground.visible = sea.visible = false;
    sky.position.copy(rc.position);
    renderer.shadowMap.autoUpdate = false;
    renderer.setRenderTarget(mirror);
    renderer.render(scene, rc);
    renderer.setRenderTarget(null);
    if (isleGround) isleGround.visible = true;
    ground.visible = sea.visible = true;
    renderer.shadowMap.autoUpdate = true;
  }
  sky.position.copy(cam.position);
  renderer.render(scene, cam);
}
