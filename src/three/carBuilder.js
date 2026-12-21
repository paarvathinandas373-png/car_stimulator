import * as THREE from 'three';
import { createCarbonTexture, createLiveryTexture } from './liveryCanvas.js';

let cachedCarbonTex = null;
function getCarbonTexture() {
  if (!cachedCarbonTex) cachedCarbonTex = createCarbonTexture();
  return cachedCarbonTex;
}

/**
 * Generates a side-profile THREE.Shape for the given car archetype and dimensions,
 * then extrudes it along the width axis and centers it, with top-down planar UVs
 * so liveries/stripes map cleanly along the car's centerline.
 */
function createBodyMesh(model, bodyMaterial, carbonMaterial, useCarbonTop) {
  const { dims, archetype } = model;
  const L = dims.length;
  const W = dims.width;
  const H = dims.height - dims.clearance;
  const halfL = L / 2;

  // Profile points in (z = length, y = height above ground clearance)
  // Front of car is +Z, Rear is -Z
  const pts = getArchetypeProfile(archetype, halfL, H);

  const shape = new THREE.Shape();
  shape.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) {
    shape.lineTo(pts[i][0], pts[i][1]);
  }
  shape.closePath();

  const extrudeSettings = {
    depth: W * 0.92,
    bevelEnabled: true,
    bevelThickness: archetype === 'cyber-truck' ? 0.02 : 0.07,
    bevelSize: archetype === 'cyber-truck' ? 0.02 : 0.06,
    bevelSegments: archetype === 'cyber-truck' ? 1 : 4,
    curveSegments: 16,
  };

  const geom = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  // ExtrudeGeometry extrudes along +Z, with shape in X-Y.
  // Rotate so shape X (length) becomes Z, shape Y (height) stays Y, extrude Z (width) becomes X.
  geom.rotateY(Math.PI / 2);
  geom.translate(-(W * 0.92) / 2, 0, 0);

  // Recompute top-down planar UVs so U = across width (0..1), V = along length (0..1)
  const pos = geom.attributes.position;
  const uv = geom.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const u = (x / W) + 0.5;
    const v = (z / L) + 0.5;
    uv.setXY(i, THREE.MathUtils.clamp(u, 0, 1), THREE.MathUtils.clamp(v, 0, 1));
  }
  uv.needsUpdate = true;

  const bodyMesh = new THREE.Mesh(geom, bodyMaterial);
  bodyMesh.castShadow = true;
  bodyMesh.receiveShadow = true;

  const group = new THREE.Group();
  group.add(bodyMesh);

  // Optional exposed carbon hood & roof overlay
  if (useCarbonTop && archetype !== 'box-suv' && archetype !== 'cyber-truck') {
    const hoodGeom = new THREE.BoxGeometry(W * 0.62, 0.025, L * 0.28);
    const hood = new THREE.Mesh(hoodGeom, carbonMaterial);
    hood.position.set(0, H * 0.56, L * 0.25);
    hood.rotation.x = 0.10;
    hood.castShadow = true;
    group.add(hood);

    const roofGeom = new THREE.BoxGeometry(W * 0.64, 0.025, L * 0.24);
    const roof = new THREE.Mesh(roofGeom, carbonMaterial);
    roof.position.set(0, H * 0.98, -L * 0.04);
    roof.castShadow = true;
    group.add(roof);
  }

  return group;
}

function getArchetypeProfile(archetype, halfL, H) {
  switch (archetype) {
    case 'porsche-coupe':
      return [
        [halfL * 0.98, 0.12],
        [halfL * 1.00, 0.28],
        [halfL * 0.85, 0.44],
        [halfL * 0.42, 0.56],
        [halfL * 0.12, H * 0.96],
        [-halfL * 0.18, H * 1.00],
        [-halfL * 0.68, H * 0.66],
        [-halfL * 0.96, 0.52],
        [-halfL * 0.98, 0.14],
      ];
    case 'mid-supercar':
      return [
        [halfL * 1.00, 0.08],
        [halfL * 0.98, 0.26],
        [halfL * 0.62, 0.44],
        [halfL * 0.24, 0.56],
        [halfL * 0.04, H * 0.97],
        [-halfL * 0.26, H * 0.98],
        [-halfL * 0.78, 0.58],
        [-halfL * 0.98, 0.48],
        [-halfL * 0.98, 0.12],
      ];
    case 'wedge-supercar':
      return [
        [halfL * 1.02, 0.07],
        [halfL * 0.96, 0.22],
        [halfL * 0.48, 0.46],
        [halfL * 0.05, H * 0.98],
        [-halfL * 0.28, H * 0.96],
        [-halfL * 0.90, 0.56],
        [-halfL * 1.00, 0.42],
        [-halfL * 0.97, 0.12],
      ];
    case 'muscle-coupe':
      return [
        [halfL * 0.98, 0.12],
        [halfL * 1.00, 0.42],
        [halfL * 0.86, 0.54],
        [halfL * 0.24, 0.62],
        [halfL * 0.02, H * 0.98],
        [-halfL * 0.34, H * 0.97],
        [-halfL * 0.68, 0.66],
        [-halfL * 0.96, 0.62],
        [-halfL * 0.98, 0.16],
      ];
    case 'sport-sedan':
      return [
        [halfL * 0.98, 0.12],
        [halfL * 1.00, 0.36],
        [halfL * 0.82, 0.52],
        [halfL * 0.36, 0.60],
        [halfL * 0.10, H * 0.98],
        [-halfL * 0.42, H * 0.97],
        [-halfL * 0.78, 0.64],
        [-halfL * 0.98, 0.56],
        [-halfL * 0.98, 0.14],
      ];
    case 'box-suv':
      return [
        [halfL * 0.96, 0.14],
        [halfL * 0.98, 0.52],
        [halfL * 0.88, 0.60],
        [halfL * 0.35, 0.64],
        [halfL * 0.16, H * 0.98],
        [-halfL * 0.86, H * 0.98],
        [-halfL * 0.96, 0.60],
        [-halfL * 0.96, 0.16],
      ];
    case 'cyber-truck':
      return [
        [halfL * 0.98, 0.16],
        [halfL * 1.00, 0.48],
        [halfL * 0.08, H * 1.00],
        [-halfL * 0.96, 0.64],
        [-halfL * 0.98, 0.20],
      ];
    case 'gt-coupe':
    default:
      return [
        [halfL * 0.98, 0.11],
        [halfL * 1.00, 0.34],
        [halfL * 0.80, 0.48],
        [halfL * 0.28, 0.58],
        [halfL * 0.04, H * 0.97],
        [-halfL * 0.32, H * 0.96],
        [-halfL * 0.72, 0.62],
        [-halfL * 0.98, 0.52],
        [-halfL * 0.98, 0.14],
      ];
  }
}

/**
 * Builds the cabin glass greenhouse and visible interior (seats, dash, steering wheel).
 */
function createCabinAndInterior(model, glassMaterial, interiorMaterial, trimDarkMat) {
  const group = new THREE.Group();
  const { dims, archetype } = model;
  const L = dims.length;
  const W = dims.width;
  const H = dims.height - dims.clearance;

  const isSUV = archetype === 'box-suv';
  const isCyber = archetype === 'cyber-truck';

  // Windshield & cabin glass shell
  const cabinW = W * 0.76;
  const cabinL = isSUV ? L * 0.52 : L * 0.38;
  const cabinH = isSUV ? H * 0.36 : H * 0.34;

  const glassGeom = new THREE.BoxGeometry(cabinW, cabinH, cabinL);
  const glassMesh = new THREE.Mesh(glassGeom, glassMaterial);
  const cabinY = isSUV ? H * 0.78 : H * 0.74;
  const cabinZ = isSUV ? -L * 0.14 : -L * 0.06;
  glassMesh.position.set(0, cabinY, cabinZ);
  if (!isSUV && !isCyber) {
    glassMesh.scale.set(0.94, 1, 1);
  }
  group.add(glassMesh);

  // Sloped windshield pane
  const wsGeom = new THREE.BoxGeometry(cabinW * 0.96, 0.02, L * 0.24);
  const wsMesh = new THREE.Mesh(wsGeom, glassMaterial);
  wsMesh.position.set(0, cabinY + 0.02, cabinZ + cabinL * 0.45);
  wsMesh.rotation.x = isCyber ? 0.42 : 0.62;
  group.add(wsMesh);

  // Interior bucket seats (left & right)
  const seatBackGeom = new THREE.BoxGeometry(0.42, 0.55, 0.12);
  const seatBaseGeom = new THREE.BoxGeometry(0.44, 0.12, 0.44);
  [-0.32, 0.32].forEach((sx) => {
    const back = new THREE.Mesh(seatBackGeom, interiorMaterial);
    back.position.set(sx, cabinY - 0.08, cabinZ - 0.12);
    back.rotation.x = -0.22;
    group.add(back);

    const base = new THREE.Mesh(seatBaseGeom, interiorMaterial);
    base.position.set(sx, cabinY - 0.28, cabinZ + 0.05);
    group.add(base);
  });

  // Dashboard & steering wheel
  const dashGeom = new THREE.BoxGeometry(cabinW * 0.88, 0.20, 0.32);
  const dash = new THREE.Mesh(dashGeom, interiorMaterial);
  dash.position.set(0, cabinY - 0.16, cabinZ + cabinL * 0.36);
  group.add(dash);

  const wheelRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.14, 0.022, 10, 24),
    trimDarkMat
  );
  wheelRing.position.set(0.32, cabinY - 0.04, cabinZ + cabinL * 0.22);
  wheelRing.rotation.x = -0.35;
  group.add(wheelRing);

  return group;
}

/**
 * Builds a single detailed 3D wheel (tire, rim style, rotor, brake caliper).
 */
function createWheel(config, isLeft) {
  const { wheelStyle, wheelFinishHex, wheelScale, caliperHex } = config;
  const group = new THREE.Group();

  const outerRadius = 0.34 * wheelScale;
  const tireWidth = 0.26;
  const rimRadius = outerRadius * 0.72;

  const tireMat = new THREE.MeshStandardMaterial({
    color: '#17181b',
    roughness: 0.82,
    metalness: 0.05,
  });

  const rimMat = new THREE.MeshStandardMaterial({
    color: wheelFinishHex,
    roughness: 0.22,
    metalness: 0.88,
  });

  // Tire tread cylinder
  const tireGeom = new THREE.CylinderGeometry(outerRadius, outerRadius, tireWidth, 32);
  tireGeom.rotateZ(Math.PI / 2);
  const tire = new THREE.Mesh(tireGeom, tireMat);
  tire.castShadow = true;
  group.add(tire);

  // Outer rim barrel
  const barrelGeom = new THREE.CylinderGeometry(rimRadius, rimRadius, tireWidth * 0.92, 28, 1, true);
  barrelGeom.rotateZ(Math.PI / 2);
  const barrel = new THREE.Mesh(barrelGeom, rimMat);
  group.add(barrel);

  // Brake disc (rotor)
  const rotorGeom = new THREE.CylinderGeometry(rimRadius * 0.76, rimRadius * 0.76, 0.03, 24);
  rotorGeom.rotateZ(Math.PI / 2);
  const rotorMat = new THREE.MeshStandardMaterial({
    color: '#7a8088',
    roughness: 0.35,
    metalness: 0.85,
  });
  const rotor = new THREE.Mesh(rotorGeom, rotorMat);
  group.add(rotor);

  // Brake caliper
  const caliperMat = new THREE.MeshStandardMaterial({
    color: caliperHex,
    roughness: 0.25,
    metalness: 0.5,
  });
  const caliper = new THREE.Mesh(
    new THREE.BoxGeometry(0.07, rimRadius * 0.48, rimRadius * 0.32),
    caliperMat
  );
  const faceSign = isLeft ? 1 : -1;
  caliper.position.set(faceSign * 0.02, rimRadius * 0.32, -rimRadius * 0.36);
  group.add(caliper);

  // Hub & spokes on outer face
  const faceX = faceSign * (tireWidth * 0.42);
  const hub = new THREE.Mesh(
    new THREE.CylinderGeometry(rimRadius * 0.22, rimRadius * 0.22, 0.04, 16),
    rimMat
  );
  hub.rotation.z = Math.PI / 2;
  hub.position.x = faceX;
  group.add(hub);

  if (wheelStyle === 'turbofan') {
    const disc = new THREE.Mesh(
      new THREE.CylinderGeometry(rimRadius * 0.94, rimRadius * 0.94, 0.025, 28),
      rimMat
    );
    disc.rotation.z = Math.PI / 2;
    disc.position.x = faceX;
    group.add(disc);
  } else {
    const spokeCount =
      wheelStyle === '5-spoke' ? 5 :
      wheelStyle === '6-spoke' ? 6 :
      wheelStyle === 'multi-mesh' ? 10 : 7;
    const spokeWidth =
      wheelStyle === 'multi-mesh' ? 0.022 :
      wheelStyle === '6-spoke' ? 0.042 : 0.036;

    for (let i = 0; i < spokeCount; i++) {
      const angle = (i / spokeCount) * Math.PI * 2;
      const spoke = new THREE.Mesh(
        new THREE.BoxGeometry(0.028, rimRadius * 0.88, spokeWidth),
        rimMat
      );
      spoke.position.set(
        faceX,
        Math.cos(angle) * (rimRadius * 0.44),
        Math.sin(angle) * (rimRadius * 0.44)
      );
      spoke.rotation.x = angle;
      group.add(spoke);
    }

    if (wheelStyle === 'center-lock') {
      const lockNut = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.045, 0.055, 6),
        new THREE.MeshStandardMaterial({ color: '#d40000', metalness: 0.8, roughness: 0.25 })
      );
      lockNut.rotation.z = Math.PI / 2;
      lockNut.position.x = faceX + faceSign * 0.01;
      group.add(lockNut);
    }
  }

  return group;
}

/**
 * Builds headlights, taillights, grille, side mirrors, exhausts, and aero kit.
 */
function createDetailsAndAero(model, config, carbonMaterial, trimDarkMat) {
  const group = new THREE.Group();
  const { dims, archetype } = model;
  const L = dims.length;
  const W = dims.width;
  const H = dims.height - dims.clearance;
  const halfL = L / 2;

  // Headlights
  const hlColor = config.headlightColor;
  const hlMat = new THREE.MeshStandardMaterial({
    color: hlColor,
    emissive: hlColor,
    emissiveIntensity: config.headlightsOn ? 3.2 : 0.15,
    roughness: 0.1,
  });

  if (archetype === 'cyber-truck') {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(W * 0.88, 0.045, 0.05), hlMat);
    bar.position.set(0, 0.42, halfL * 0.99);
    group.add(bar);
  } else {
    const hlW = archetype === 'porsche-coupe' ? 0.22 : 0.34;
    const hlH = archetype === 'porsche-coupe' ? 0.12 : 0.07;
    [-W * 0.33, W * 0.33].forEach((hx) => {
      const hl = new THREE.Mesh(new THREE.BoxGeometry(hlW, hlH, 0.08), hlMat);
      hl.position.set(hx, 0.33, halfL * 0.93);
      group.add(hl);
    });
  }

  // Taillights (full-width lightbar or dual clusters)
  const tlMat = new THREE.MeshStandardMaterial({
    color: '#ff1a1a',
    emissive: '#ff1212',
    emissiveIntensity: config.headlightsOn ? 2.6 : 0.4,
    roughness: 0.15,
  });
  if (archetype === 'porsche-coupe' || archetype === 'sport-sedan' || archetype === 'cyber-truck') {
    const tlBar = new THREE.Mesh(new THREE.BoxGeometry(W * 0.84, 0.045, 0.05), tlMat);
    tlBar.position.set(0, 0.44, -halfL * 0.98);
    group.add(tlBar);
  } else {
    [-W * 0.33, W * 0.33].forEach((tx) => {
      const tl = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.07, 0.06), tlMat);
      tl.position.set(tx, 0.42, -halfL * 0.98);
      group.add(tl);
    });
  }

  // Front Grille / Intake
  const grille = new THREE.Mesh(
    new THREE.BoxGeometry(W * 0.54, 0.16, 0.06),
    trimDarkMat
  );
  grille.position.set(0, 0.20, halfL * 0.97);
  group.add(grille);

  // Side Mirrors
  [-W * 0.50, W * 0.50].forEach((mx) => {
    const mirror = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.11), trimDarkMat);
    mirror.position.set(mx, H * 0.62, L * 0.12);
    mirror.castShadow = true;
    group.add(mirror);
  });

  // Exhaust Tips
  const exColor =
    config.exhaustTip === 'titanium' ? '#5e88c9' :
    config.exhaustTip === 'black' ? '#16181c' : '#d5d9df';
  const exMat = new THREE.MeshStandardMaterial({
    color: exColor,
    metalness: 0.92,
    roughness: 0.18,
  });
  [-0.46, -0.34, 0.34, 0.46].forEach((ex) => {
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.12, 16), exMat);
    pipe.rotation.x = Math.PI / 2;
    pipe.position.set(ex, 0.14, -halfL * 0.98);
    group.add(pipe);
  });

  // Aero: Front Splitter
  if (config.splitter !== 'stock') {
    const lip = new THREE.Mesh(
      new THREE.BoxGeometry(W * 0.96, 0.035, 0.22),
      carbonMaterial
    );
    lip.position.set(0, 0.08, halfL * 0.96);
    lip.castShadow = true;
    group.add(lip);

    if (config.splitter === 'track-canards') {
      [-W * 0.48, W * 0.48].forEach((cx) => {
        const canard = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.12, 0.18), carbonMaterial);
        canard.position.set(cx, 0.16, halfL * 0.92);
        group.add(canard);
      });
    }
  }

  // Aero: Side Skirts
  if (config.skirts === 'carbon-skirts') {
    [-W * 0.47, W * 0.47].forEach((sx) => {
      const skirt = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.035, L * 0.52),
        carbonMaterial
      );
      skirt.position.set(sx, 0.09, 0);
      skirt.castShadow = true;
      group.add(skirt);
    });
  }

  // Aero: Rear Diffuser
  if (config.diffuser === 'finned-carbon') {
    const diffBase = new THREE.Mesh(new THREE.BoxGeometry(W * 0.72, 0.08, 0.16), carbonMaterial);
    diffBase.position.set(0, 0.11, -halfL * 0.97);
    group.add(diffBase);
    for (let x = -0.45; x <= 0.45; x += 0.18) {
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.12, 0.18), carbonMaterial);
      fin.position.set(x, 0.10, -halfL * 0.98);
      group.add(fin);
    }
  }

  // Aero: Rear Spoiler / GT Wing
  if (config.spoiler === 'ducktail') {
    const duck = new THREE.Mesh(new THREE.BoxGeometry(W * 0.78, 0.08, 0.14), carbonMaterial);
    duck.position.set(0, 0.56, -halfL * 0.92);
    duck.rotation.x = -0.35;
    duck.castShadow = true;
    group.add(duck);
  } else if (config.spoiler === 'gt-wing') {
    const wingY = H * 0.98;
    const wingZ = -halfL * 0.94;
    const blade = new THREE.Mesh(new THREE.BoxGeometry(W * 0.94, 0.03, 0.24), carbonMaterial);
    blade.position.set(0, wingY, wingZ);
    blade.rotation.x = 0.08;
    blade.castShadow = true;
    group.add(blade);

    // Swan-neck uprights
    [-0.36, 0.36].forEach((ux) => {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.025, wingY - 0.50, 0.08), trimDarkMat);
      strut.position.set(ux, 0.50 + (wingY - 0.50) / 2, wingZ + 0.04);
      strut.castShadow = true;
      group.add(strut);
    });

    // Endplates
    [-W * 0.47, W * 0.47].forEach((ex) => {
      const plate = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.18, 0.28), carbonMaterial);
      plate.position.set(ex, wingY - 0.02, wingZ);
      group.add(plate);
    });
  }

  return group;
}

/**
 * Main entry: builds a complete 3D car Group from the selected model & customization config.
 */
export function buildCar3D(model, config) {
  const carRoot = new THREE.Group();

  // Generate dynamic livery texture
  const liveryTex = createLiveryTexture({
    baseColor: config.paintColor,
    liveryId: config.livery,
    accentColor: config.liveryAccent,
    racingNumber: config.racingNumber,
    customText: config.customText,
  });

  // Paint finish material parameters
  const finishMap = {
    gloss: { metalness: 0.25, roughness: 0.14, clearcoat: 1.0, clearcoatRoughness: 0.06 },
    metallic: { metalness: 0.72, roughness: 0.22, clearcoat: 1.0, clearcoatRoughness: 0.08 },
    pearl: { metalness: 0.55, roughness: 0.16, clearcoat: 1.0, clearcoatRoughness: 0.04, iridescence: 0.85, iridescenceIOR: 1.4 },
    matte: { metalness: 0.35, roughness: 0.58, clearcoat: 0.08, clearcoatRoughness: 0.6 },
    chrome: { metalness: 0.98, roughness: 0.04, clearcoat: 1.0, clearcoatRoughness: 0.02 },
  };
  const fin = finishMap[config.paintFinish] || finishMap.gloss;

  const bodyMaterial = new THREE.MeshPhysicalMaterial({
    map: liveryTex,
    metalness: fin.metalness,
    roughness: fin.roughness,
    clearcoat: fin.clearcoat,
    clearcoatRoughness: fin.clearcoatRoughness,
    iridescence: fin.iridescence || 0,
    iridescenceIOR: fin.iridescenceIOR || 1.3,
  });

  const carbonMaterial = new THREE.MeshPhysicalMaterial({
    map: getCarbonTexture(),
    roughness: 0.28,
    metalness: 0.2,
    clearcoat: 0.8,
    clearcoatRoughness: 0.15,
  });

  const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: config.windowTintColor,
    transparent: true,
    opacity: config.windowTintOpacity,
    roughness: 0.05,
    metalness: 0.1,
    clearcoat: 1.0,
  });

  const interiorMaterial = new THREE.MeshStandardMaterial({
    color: config.interiorColor,
    roughness: 0.65,
    metalness: 0.05,
  });

  const trimDarkMat = new THREE.MeshStandardMaterial({
    color: '#16181d',
    roughness: 0.45,
    metalness: 0.35,
  });

  // Chassis group (affected by suspension ride height drop)
  const chassisGroup = new THREE.Group();
  const baseClearance = model.dims.clearance - config.stanceDrop;
  chassisGroup.position.y = Math.max(0.05, baseClearance);

  chassisGroup.add(
    createBodyMesh(model, bodyMaterial, carbonMaterial, config.livery === 'carbon-hood-roof')
  );
  chassisGroup.add(
    createCabinAndInterior(model, glassMaterial, interiorMaterial, trimDarkMat)
  );
  chassisGroup.add(
    createDetailsAndAero(model, config, carbonMaterial, trimDarkMat)
  );
  carRoot.add(chassisGroup);

  // 4 Wheels
  const halfTrack = model.dims.width * 0.46;
  const halfWB = model.dims.wheelbase / 2;
  const wheelY = 0.34 * config.wheelScale;

  const wheelPositions = [
    { x: halfTrack, z: halfWB, left: true },
    { x: -halfTrack, z: halfWB, left: false },
    { x: halfTrack, z: -halfWB, left: true },
    { x: -halfTrack, z: -halfWB, left: false },
  ];

  wheelPositions.forEach((wp) => {
    const w = createWheel(config, wp.left);
    w.position.set(wp.x, wheelY, wp.z);
    carRoot.add(w);
  });

  return carRoot;
}
