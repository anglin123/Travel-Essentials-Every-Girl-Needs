// Three.js Premium Cinematic 3D Travel Essentials Scene

let scene, camera, renderer;
let suitcaseGroup;
let suitcaseBase, suitcaseLid;
let floatingAccessories = [];
let starParticles;
let mouseX = 0, mouseY = 0;
let targetX = 0, targetY = 0;

const windowHalfX = window.innerWidth / 2;
const windowHalfY = window.innerHeight / 2;

// HSL tailormade colors for materials
const colors = {
  roseGold: 0xB76E79,
  darkLeather: 0x4A3533,
  cream: 0xFAF5F0,
  blush: 0xF7D6C8,
  lavender: 0x92839F,
  slate: 0x2C3E50,
  glassLens: 0x222222,
  goldMetal: 0xD4AF37
};

function init3D() {
  const canvas = document.getElementById('three-canvas');
  if (!canvas) return;

  // Scene Setup
  scene = new THREE.Scene();
  // Deep warm fog for blending with dark/light themes
  scene.fog = new THREE.FogExp2(colors.cream, 0.015);

  // Camera Setup
  camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 1, 1000);
  camera.position.set(0, 3, 30);

  // Renderer Setup
  renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  // Lights
  const ambientLight = new THREE.AmbientLight(0xFFFFFF, 0.8);
  scene.add(ambientLight);

  const mainLight = new THREE.DirectionalLight(0xFFFFFF, 1.8);
  mainLight.position.set(20, 40, 20);
  mainLight.castShadow = true;
  mainLight.shadow.mapSize.width = 1024;
  mainLight.shadow.mapSize.height = 1024;
  scene.add(mainLight);

  const pinkPointLight = new THREE.PointLight(colors.roseGold, 2.5, 50);
  pinkPointLight.position.set(-15, 10, 10);
  scene.add(pinkPointLight);

  const lavenderLight = new THREE.DirectionalLight(colors.lavender, 1.2);
  lavenderLight.position.set(-20, -10, 15);
  scene.add(lavenderLight);

  // Create Elements
  createSuitcase();
  createAccessories();
  createParticles();

  // Event Listeners
  document.addEventListener('mousemove', onMouseMove, false);
  window.addEventListener('resize', onWindowResize, false);

  // Sync background fog color with theme if needed
  updateFogColor();

  // Start Loop
  animate();
}

function updateFogColor() {
  const theme = document.documentElement.getAttribute('data-theme');
  if (theme === 'dark') {
    scene.fog.color.setHex(0x120E0D); // dark cocoa
  } else {
    scene.fog.color.setHex(0xFAF5F0); // warm cream
  }
}

// Observe HTML theme changes to update WebGL background/fog
const themeObserver = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
      updateFogColor();
    }
  });
});
themeObserver.observe(document.documentElement, { attributes: true });


// Procedurally Build a Stylish Suitcase
function createSuitcase() {
  suitcaseGroup = new THREE.Group();
  scene.add(suitcaseGroup);

  // Hinge point for suitcase is in the center-back edge
  // base dimensions: w=8, h=6, d=1.8
  const w = 8, h = 6, d = 1.6;

  // Base shell
  const baseGeo = new THREE.BoxGeometry(w, h, d);
  const shellMat = new THREE.MeshStandardMaterial({
    color: colors.blush,
    roughness: 0.5,
    metalness: 0.1
  });
  
  const baseMesh = new THREE.Mesh(baseGeo, shellMat);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  
  // Outer base container group
  suitcaseBase = new THREE.Group();
  suitcaseBase.add(baseMesh);

  // Corner guards (metallic rose-gold)
  const guardGeo = new THREE.SphereGeometry(0.5, 16, 16);
  const guardMat = new THREE.MeshStandardMaterial({
    color: colors.roseGold,
    metalness: 0.9,
    roughness: 0.15
  });

  const offsets = [
    [-w/2, -h/2, -d/2], [w/2, -h/2, -d/2],
    [-w/2, h/2, -d/2], [w/2, h/2, -d/2],
    [-w/2, -h/2, d/2], [w/2, -h/2, d/2],
    [-w/2, h/2, d/2], [w/2, h/2, d/2]
  ];

  offsets.forEach(pos => {
    const guard = new THREE.Mesh(guardGeo, guardMat);
    guard.position.set(pos[0], pos[1], pos[2]);
    suitcaseBase.add(guard);
  });

  // Leather Straps (Dark leather bands running vertically)
  const strapGeo = new THREE.BoxGeometry(0.5, h + 0.1, d + 0.1);
  const strapMat = new THREE.MeshStandardMaterial({
    color: colors.darkLeather,
    roughness: 0.8
  });
  
  const strapL = new THREE.Mesh(strapGeo, strapMat);
  strapL.position.set(-w/3, 0, 0);
  const strapR = new THREE.Mesh(strapGeo, strapMat);
  strapR.position.set(w/3, 0, 0);
  
  suitcaseBase.add(strapL);
  suitcaseBase.add(strapR);

  // Handle (leather strap loop on top)
  const handleGeo = new THREE.TorusGeometry(1, 0.2, 8, 24, Math.PI);
  const handle = new THREE.Mesh(handleGeo, strapMat);
  handle.rotation.z = -Math.PI / 2;
  handle.position.set(0, h/2 + 0.2, 0);
  suitcaseBase.add(handle);

  suitcaseGroup.add(suitcaseBase);

  // LID Shell (Opens around upper hinge)
  suitcaseLid = new THREE.Group();
  
  // Offset the lid group pivot to the hinge (bottom back edge of lid: x=0, y=0, z=-d)
  const lidMesh = new THREE.Mesh(baseGeo, shellMat);
  lidMesh.position.set(0, h/2, d/2); // shifted relative to pivot
  lidMesh.castShadow = true;
  suitcaseLid.add(lidMesh);

  // Lid corner guards
  offsets.forEach(pos => {
    const guard = new THREE.Mesh(guardGeo, guardMat);
    guard.position.set(pos[0], pos[1] + h/2, pos[2] + d/2);
    suitcaseLid.add(guard);
  });

  // Lid leather straps
  const lidStrapL = new THREE.Mesh(strapGeo, strapMat);
  lidStrapL.position.set(-w/3, h/2, d/2);
  const lidStrapR = new THREE.Mesh(strapGeo, strapMat);
  lidStrapR.position.set(w/3, h/2, d/2);
  suitcaseLid.add(lidStrapL);
  suitcaseLid.add(lidStrapR);

  // Positioning suitcaseLid hinge pivot at the top of base shell (y = h/2, z = -d/2)
  suitcaseLid.position.set(0, h/2, -d/2);
  
  // Animate opening rotation (x-axis rotation)
  // 0 is closed, Math.PI * 0.75 is fully open
  suitcaseLid.rotation.x = 0; 

  suitcaseGroup.add(suitcaseLid);

  // Set initial position of suitcase
  suitcaseGroup.position.set(0, -1, 0);
  suitcaseGroup.rotation.set(0.2, -0.6, -0.1);
}

// Procedurally Create Travel Accessories
function createAccessories() {
  // We construct simple, stylized 3D meshes representing:
  // 1. Passport (Blue cover booklet)
  // 2. Sunglasses (Rose gold frames, dark lenses)
  // 3. Camera (Grey body, cylindrical lens)
  // 4. Notebook (Lavender book)
  // 5. Water Bottle (Teal / rose gold cap cylinder)
  
  const accGroup = new THREE.Group();
  scene.add(accGroup);

  // 1. Passport
  const passport = new THREE.Group();
  const coverGeo = new THREE.BoxGeometry(1.6, 2.2, 0.1);
  const coverMat = new THREE.MeshStandardMaterial({ color: 0x1A365D, roughness: 0.6 }); // Deep Blue
  const cover = new THREE.Mesh(coverGeo, coverMat);
  passport.add(cover);
  
  // gold emblem print
  const goldGeo = new THREE.BoxGeometry(0.8, 0.8, 0.12);
  const goldMat = new THREE.MeshStandardMaterial({ color: colors.goldMetal, metalness: 0.9, roughness: 0.1 });
  const emblem = new THREE.Mesh(goldGeo, goldMat);
  emblem.position.set(0, 0, 0.02);
  passport.add(emblem);
  
  passport.position.set(-2, 2, -1);
  scene.add(passport);
  floatingAccessories.push({
    mesh: passport,
    targetPos: new THREE.Vector3(-4.5, 3.5, 4),
    baseRotSpeed: new THREE.Vector3(0.01, 0.008, 0.005),
    floatPhase: Math.random() * Math.PI * 2,
    floatSpeed: 0.8,
    floatAmp: 0.4
  });

  // 2. Sunglasses
  const sunglasses = new THREE.Group();
  // Ring lens frames
  const lensRingGeo = new THREE.TorusGeometry(0.5, 0.08, 8, 24);
  const frameMat = new THREE.MeshStandardMaterial({ color: colors.roseGold, metalness: 0.95, roughness: 0.1 });
  const lensMat = new THREE.MeshPhysicalMaterial({
    color: colors.glassLens,
    roughness: 0.1,
    transmission: 0.6,
    thickness: 0.1,
    transparent: true
  });
  
  const lensGeo = new THREE.CylinderGeometry(0.5, 0.5, 0.05, 16);
  lensGeo.rotation.x = Math.PI / 2;

  const frameL = new THREE.Mesh(lensRingGeo, frameMat);
  frameL.position.set(-0.6, 0, 0);
  const lensL = new THREE.Mesh(lensGeo, lensMat);
  lensL.position.set(-0.6, 0, 0);
  sunglasses.add(frameL);
  sunglasses.add(lensL);

  const frameR = new THREE.Mesh(lensRingGeo, frameMat);
  frameR.position.set(0.6, 0, 0);
  const lensR = new THREE.Mesh(lensGeo, lensMat);
  lensR.position.set(0.6, 0, 0);
  sunglasses.add(frameR);
  sunglasses.add(lensR);

  // bridge
  const bridgeGeo = new THREE.BoxGeometry(0.4, 0.08, 0.08);
  const bridge = new THREE.Mesh(bridgeGeo, frameMat);
  bridge.position.set(0, 0.2, 0);
  sunglasses.add(bridge);

  sunglasses.position.set(2, 1, 0);
  scene.add(sunglasses);
  floatingAccessories.push({
    mesh: sunglasses,
    targetPos: new THREE.Vector3(4.5, 2.5, 5),
    baseRotSpeed: new THREE.Vector3(0.006, 0.012, 0.009),
    floatPhase: Math.random() * Math.PI * 2,
    floatSpeed: 1.1,
    floatAmp: 0.3
  });

  // 3. Vintage Camera
  const cameraObj = new THREE.Group();
  const bodyGeo = new THREE.BoxGeometry(2.2, 1.4, 1.0);
  const bodyMat = new THREE.MeshStandardMaterial({ color: colors.slate, roughness: 0.7 });
  const camBody = new THREE.Mesh(bodyGeo, bodyMat);
  cameraObj.add(camBody);

  const metalPlatesGeo = new THREE.BoxGeometry(2.25, 0.3, 1.05);
  const metalPlatesMat = new THREE.MeshStandardMaterial({ color: colors.roseGold, metalness: 0.8, roughness: 0.2 });
  const topPlate = new THREE.Mesh(metalPlatesGeo, metalPlatesMat);
  topPlate.position.set(0, 0.6, 0);
  cameraObj.add(topPlate);

  const lensCylGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.6, 24);
  lensCylGeo.rotation.x = Math.PI / 2;
  const lensCylMat = new THREE.MeshStandardMaterial({ color: 0x111111, metalness: 0.8, roughness: 0.3 });
  const lensCyl = new THREE.Mesh(lensCylGeo, lensCylMat);
  lensCyl.position.set(0, 0, 0.6);
  cameraObj.add(lensCyl);

  // small button
  const btnGeo = new THREE.CylinderGeometry(0.12, 0.12, 0.2, 8);
  const btn = new THREE.Mesh(btnGeo, metalPlatesMat);
  btn.position.set(-0.6, 0.8, 0.1);
  cameraObj.add(btn);

  cameraObj.position.set(-1, 0, 2);
  scene.add(cameraObj);
  floatingAccessories.push({
    mesh: cameraObj,
    targetPos: new THREE.Vector3(-4.0, -1.5, 4.5),
    baseRotSpeed: new THREE.Vector3(0.008, 0.005, 0.01),
    floatPhase: Math.random() * Math.PI * 2,
    floatSpeed: 0.6,
    floatAmp: 0.5
  });

  // 4. Notebook
  const notebook = new THREE.Group();
  const coverGeoNB = new THREE.BoxGeometry(1.8, 2.4, 0.15);
  const coverMatNB = new THREE.MeshStandardMaterial({ color: colors.lavender, roughness: 0.8 });
  const coverNB = new THREE.Mesh(coverGeoNB, coverMatNB);
  notebook.add(coverNB);

  // Rose Gold strap
  const strapGeoNB = new THREE.BoxGeometry(0.18, 2.42, 0.17);
  const strapMatNB = new THREE.MeshStandardMaterial({ color: colors.roseGold, metalness: 0.3 });
  const strapNB = new THREE.Mesh(strapGeoNB, strapMatNB);
  strapNB.position.set(0.5, 0, 0);
  notebook.add(strapNB);

  notebook.position.set(1, 2, -2);
  scene.add(notebook);
  floatingAccessories.push({
    mesh: notebook,
    targetPos: new THREE.Vector3(4.0, -2.5, 3.5),
    baseRotSpeed: new THREE.Vector3(0.012, 0.007, 0.007),
    floatPhase: Math.random() * Math.PI * 2,
    floatSpeed: 0.75,
    floatAmp: 0.45
  });

  // 5. Water Bottle
  const bottle = new THREE.Group();
  const bottleGeo = new THREE.CylinderGeometry(0.6, 0.6, 2.8, 16);
  const bottleMat = new THREE.MeshStandardMaterial({ color: 0xE3D9F8, roughness: 0.4 }); // Pale lavender
  const botBody = new THREE.Mesh(bottleGeo, bottleMat);
  bottle.add(botBody);

  const capGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.4, 16);
  const capMat = new THREE.MeshStandardMaterial({ color: colors.roseGold, metalness: 0.8, roughness: 0.1 });
  const cap = new THREE.Mesh(capGeo, capMat);
  cap.position.set(0, 1.5, 0);
  bottle.add(cap);

  bottle.position.set(0, 1.5, 1);
  scene.add(bottle);
  floatingAccessories.push({
    mesh: bottle,
    targetPos: new THREE.Vector3(0, 4.2, 3),
    baseRotSpeed: new THREE.Vector3(0.005, 0.01, 0.012),
    floatPhase: Math.random() * Math.PI * 2,
    floatSpeed: 0.9,
    floatAmp: 0.35
  });

  // Hide accessories inside closed suitcase initially (before scroll)
  floatingAccessories.forEach(acc => {
    acc.mesh.scale.set(0.01, 0.01, 0.01);
  });
}

// Background rose-gold dust particles
function createParticles() {
  const particleCount = 150;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 50;     // X
    positions[i + 1] = (Math.random() - 0.5) * 40; // Y
    positions[i + 2] = (Math.random() - 0.5) * 30; // Z
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: colors.roseGold,
    size: 0.15,
    transparent: true,
    opacity: 0.7
  });

  starParticles = new THREE.Points(geometry, material);
  scene.add(starParticles);
}

function onMouseMove(event) {
  mouseX = (event.clientX - windowHalfX) / 150;
  mouseY = (event.clientY - windowHalfY) / 150;
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

// Main render and animation loop
function animate() {
  requestAnimationFrame(animate);

  const time = Date.now() * 0.001;

  // 1. Mouse Parallax
  targetX = mouseX * 0.5;
  targetY = mouseY * 0.4;

  camera.position.x += (targetX - camera.position.x) * 0.05;
  camera.position.y += ((3 - targetY) - camera.position.y) * 0.05;
  
  // 2. Scroll Animations integration via window scroll
  const scrollY = window.scrollY || window.pageYOffset;
  const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollRatio = scrollHeight > 0 ? scrollY / scrollHeight : 0;
  const firstSectionRatio = Math.min(scrollY / window.innerHeight, 1.0); // 0 to 1 for first screen

  // A. Lid Opening (opens in first screen scroll)
  if (suitcaseLid) {
    // Suitcase lid opens up to 135 degrees (2.35 rad)
    suitcaseLid.rotation.x = firstSectionRatio * 2.1;
  }

  // B. Suitcase slowly drifts & rotates as page scrolls
  if (suitcaseGroup) {
    // Drifts downward, scales down slightly, and rotates
    suitcaseGroup.position.y = -1 - (scrollRatio * 15);
    suitcaseGroup.position.x = -scrollRatio * 8;
    suitcaseGroup.rotation.y = -0.6 + (scrollRatio * 3.5);
    suitcaseGroup.rotation.x = 0.2 + (scrollRatio * 1.5);
  }

  // C. Accessories Fly out of suitcase
  floatingAccessories.forEach((acc, index) => {
    // In closed state (ratio=0), scale is 0.01 and pos is inside suitcase.
    // In opened state (ratio=1), scale is 1 and they float around target positions.
    const flyProgress = firstSectionRatio;
    
    // Scale up
    const targetScale = THREE.MathUtils.lerp(0.01, 1.0, flyProgress);
    acc.mesh.scale.set(targetScale, targetScale, targetScale);

    // Position interpolation (Suitcase center to float orbit)
    const suitPos = new THREE.Vector3(0, -1, 0);
    const floatTarget = acc.targetPos.clone();
    
    // Add micro-floating oscillations to targetPos
    floatTarget.y += Math.sin(time * acc.floatSpeed + acc.floatPhase) * acc.floatAmp;
    floatTarget.x += Math.cos(time * 0.5 * acc.floatSpeed + acc.floatPhase) * (acc.floatAmp * 0.5);

    const activePos = new THREE.Vector3().lerpVectors(suitPos, floatTarget, flyProgress);
    acc.mesh.position.copy(activePos);

    // Rotate accessories
    acc.mesh.rotation.x += acc.baseRotSpeed.x;
    acc.mesh.rotation.y += acc.baseRotSpeed.y;
    acc.mesh.rotation.z += acc.baseRotSpeed.z;
  });

  // 3. Spin particle dust
  if (starParticles) {
    starParticles.rotation.y = time * 0.02;
    starParticles.rotation.x = time * 0.01;
  }

  renderer.render(scene, camera);
}

// Initialize on DOM load
window.addEventListener('DOMContentLoaded', () => {
  init3D();
});
