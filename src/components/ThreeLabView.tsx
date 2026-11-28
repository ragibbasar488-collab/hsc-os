import { Atom, ChevronDown, ChevronUp, Compass, Rocket, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

type LabModule = 'vsepr' | 'projectile' | 'vectors';
type MoleculeKey = 'CH4' | 'H2O' | 'NH3' | 'CO2' | 'SF6';

interface VseprSpec {
  formula: string;
  name: string;
  geometry: string;
  hybridization: string;
  bondAngle: string;
  centerColor: number;
  atomColor: number;
  bonds: Array<[number, number, number]>;
  lonePairs: Array<[number, number, number]>;
}

const VSEPR_MOLECULES: Record<MoleculeKey, VseprSpec> = {
  CH4: {
    formula: 'CH4',
    name: 'Methane (মিথেন)',
    geometry: 'Tetrahedral',
    hybridization: 'sp3',
    bondAngle: '109.5°',
    centerColor: 0x3b82f6,
    atomColor: 0xe4e4e7,
    bonds: [
      [0, 1.8, 0],
      [1.7, -0.6, 0],
      [-0.85, -0.6, 1.47],
      [-0.85, -0.6, -1.47],
    ],
    lonePairs: [],
  },
  H2O: {
    formula: 'H2O',
    name: 'Water (পানি)',
    geometry: 'Bent / V-Shaped',
    hybridization: 'sp3',
    bondAngle: '104.5°',
    centerColor: 0xef4444,
    atomColor: 0xf4f4f5,
    bonds: [
      [1.45, -1.1, 0],
      [-1.45, -1.1, 0],
    ],
    lonePairs: [
      [0, 1.05, 1.15],
      [0, 1.05, -1.15],
    ],
  },
  NH3: {
    formula: 'NH3',
    name: 'Ammonia (অ্যামোনিয়া)',
    geometry: 'Trigonal Pyramidal',
    hybridization: 'sp3',
    bondAngle: '107°',
    centerColor: 0x6366f1,
    atomColor: 0xf4f4f5,
    bonds: [
      [1.65, -0.65, 0],
      [-0.82, -0.65, 1.43],
      [-0.82, -0.65, -1.43],
    ],
    lonePairs: [[0, 1.45, 0]],
  },
  CO2: {
    formula: 'CO2',
    name: 'Carbon Dioxide',
    geometry: 'Linear',
    hybridization: 'sp',
    bondAngle: '180°',
    centerColor: 0x52525b,
    atomColor: 0xef4444,
    bonds: [
      [2.05, 0, 0],
      [-2.05, 0, 0],
    ],
    lonePairs: [],
  },
  SF6: {
    formula: 'SF6',
    name: 'Sulfur Hexafluoride',
    geometry: 'Octahedral',
    hybridization: 'sp3d2',
    bondAngle: '90°',
    centerColor: 0xf59e0b,
    atomColor: 0x10b981,
    bonds: [
      [2.0, 0, 0],
      [-2.0, 0, 0],
      [0, 2.0, 0],
      [0, -2.0, 0],
      [0, 0, 2.0],
      [0, 0, -2.0],
    ],
    lonePairs: [],
  },
};

// Module-level reusable math helpers (Zero GC in render loop)
const _upVec = new THREE.Vector3(0, 1, 0);
const _dirVec = new THREE.Vector3();
const _midVec = new THREE.Vector3();
const _quat = new THREE.Quaternion();
const _targetCamPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3(0, 0.8, 0);

function detectSoftwareGl(): boolean {
  const gl = document.createElement('canvas').getContext('webgl2');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param));
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

function createStageGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#111420';
  ctx.fillRect(0, 0, 512, 512);

  ctx.strokeStyle = 'rgba(139, 92, 246, 0.25)';
  ctx.lineWidth = 2;
  const step = 32;
  for (let i = 0; i <= 512; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(512, i);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(256, 0);
  ctx.lineTo(256, 512);
  ctx.moveTo(0, 256);
  ctx.lineTo(512, 256);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
  grad.addColorStop(0.5, 'rgba(0, 0, 0, 0.28)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

function addBondAssembly(
  group: THREE.Group,
  start: THREE.Vector3,
  end: THREE.Vector3,
  bondMat: THREE.Material,
  collarMat: THREE.Material
) {
  _dirVec.subVectors(end, start);
  const length = _dirVec.length();
  if (length < 0.001) return;
  _midVec.addVectors(start, end).multiplyScalar(0.5);
  _quat.setFromUnitVectors(_upVec, _dirVec.clone().normalize());

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, length, 20), bondMat);
  shaft.position.copy(_midVec);
  shaft.quaternion.copy(_quat);
  shaft.castShadow = true;
  group.add(shaft);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.22, 20), collarMat);
  collar.position.copy(start).addScaledVector(_dirVec, 0.26);
  collar.quaternion.copy(_quat);
  group.add(collar);
}

function createVectorArrowGroup(
  vec: THREE.Vector3,
  colorHex: number
): THREE.Group {
  const g = new THREE.Group();
  const len = vec.length();
  if (len < 0.05) return g;
  const dir = vec.clone().normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(_upVec, dir);

  const shaftMat = new THREE.MeshStandardMaterial({
    color: colorHex,
    roughness: 0.35,
    metalness: 0.4,
  });
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0xe4e4e7,
    roughness: 0.18,
    metalness: 0.9,
  });

  const headLen = Math.min(0.45, len * 0.28);
  const shaftLen = Math.max(0.05, len - headLen);

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, shaftLen, 18), shaftMat);
  shaft.position.copy(dir).multiplyScalar(shaftLen * 0.5);
  shaft.quaternion.copy(q);
  shaft.castShadow = true;
  g.add(shaft);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.03, 12, 24), collarMat);
  collar.position.copy(dir).multiplyScalar(shaftLen);
  collar.quaternion.copy(q);
  collar.rotateX(Math.PI / 2);
  g.add(collar);

  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.16, headLen, 20), shaftMat);
  cone.position.copy(dir).multiplyScalar(shaftLen + headLen * 0.5);
  cone.quaternion.copy(q);
  cone.castShadow = true;
  g.add(cone);

  return g;
}

function disposeObject3D(root: THREE.Object3D) {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (!m) return;
        for (const val of Object.values(m)) {
          if (val instanceof THREE.Texture) val.dispose();
        }
        m.dispose();
      });
    }
  });
}

export function ThreeLabView() {
  const [module, setModule] = useState<LabModule>('vsepr');
  const [moleculeKey, setMoleculeKey] = useState<MoleculeKey>('CH4');
  const [explodeFactor, setExplodeFactor] = useState(0);
  const [projAngleDeg, setProjAngleDeg] = useState(45);
  const [projSpeed, setProjSpeed] = useState(14);
  const [vecAngleDeg, setVecAngleDeg] = useState(60);
  const [vecMagA, setVecMagA] = useState(2.2);
  const [vecMagB, setVecMagB] = useState(2.0);
  const [hudCollapsed, setHudCollapsed] = useState(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    module,
    moleculeKey,
    explodeFactor,
    projAngleDeg,
    projSpeed,
    vecAngleDeg,
    vecMagA,
    vecMagB,
    cameraResetNonce: 0,
  });
  stateRef.current.module = module;
  stateRef.current.moleculeKey = moleculeKey;
  stateRef.current.explodeFactor = explodeFactor;
  stateRef.current.projAngleDeg = projAngleDeg;
  stateRef.current.projSpeed = projSpeed;
  stateRef.current.vecAngleDeg = vecAngleDeg;
  stateRef.current.vecMagA = vecMagA;
  stateRef.current.vecMagB = vecMagB;

  const rebuildSceneRef = useRef<(() => void) | null>(null);
  const resetCameraRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'h' || e.key === 'H') {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
        setHudCollapsed((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 480);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0b0d14);
    scene.fog = new THREE.FogExp2(0x0b0d14, 0.028);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(
      46,
      (container.clientWidth || 640) / (container.clientHeight || 480),
      0.1,
      100
    );
    camera.position.set(5.4, 3.8, 6.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.0, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 3;
    controls.maxDistance = 18;
    controls.maxPolarAngle = Math.PI * 0.49;

    // 3-Point Studio Lighting (Warm Key + Cool Hemisphere + Rim)
    const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.3);
    keyLight.position.set(6, 9, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -7;
    keyLight.shadow.camera.right = 7;
    keyLight.shadow.camera.top = 7;
    keyLight.shadow.camera.bottom = -7;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(0xb8d4ff, 0x181a24, 0.85);
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(0x8b5cf6, 1.15);
    rimLight.position.set(-6, 4, -5);
    scene.add(rimLight);

    // Grounded Optical Stage Pedestal & Contact Shadow
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const gridTex = createStageGridTexture(maxAniso);
    const stageDisk = new THREE.Mesh(
      new THREE.CylinderGeometry(6.8, 7.1, 0.22, 64),
      new THREE.MeshStandardMaterial({
        map: gridTex,
        roughness: 0.72,
        metalness: 0.25,
      })
    );
    stageDisk.position.y = -0.11;
    stageDisk.receiveShadow = true;
    scene.add(stageDisk);

    const rimRing = new THREE.Mesh(
      new THREE.TorusGeometry(6.82, 0.06, 16, 80),
      new THREE.MeshStandardMaterial({ color: 0x6d28d9, roughness: 0.22, metalness: 0.85 })
    );
    rimRing.rotation.x = Math.PI / 2;
    rimRing.position.y = 0.01;
    scene.add(rimRing);

    const contactShadowTex = createContactShadowTexture();
    const contactShadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(4.2, 4.2),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.55,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -1,
      })
    );
    contactShadowPlane.rotation.x = -Math.PI / 2;
    contactShadowPlane.position.y = 0.02;
    scene.add(contactShadowPlane);

    const labRoot = new THREE.Group();
    scene.add(labRoot);

    let projectileBall: THREE.Group | null = null;
    let projParams = { v0: 14, thetaRad: Math.PI / 4, scale: 0.22 };
    let cameraTransitionActive = false;

    controls.addEventListener('start', () => {
      cameraTransitionActive = false;
    });

    const buildSceneContent = () => {
      while (labRoot.children.length > 0) {
        const child = labRoot.children[0];
        labRoot.remove(child);
        disposeObject3D(child);
      }
      projectileBall = null;

      const s = stateRef.current;

      if (s.module === 'vsepr') {
        const spec = VSEPR_MOLECULES[s.moleculeKey];
        const molGroup = new THREE.Group();
        const expScale = 1 + s.explodeFactor * 0.65;

        // Pedestal stand base so molecule never floats disconnected
        const standBase = new THREE.Mesh(
          new THREE.CylinderGeometry(0.95, 1.15, 0.16, 32),
          new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.25, metalness: 0.85 })
        );
        standBase.position.y = 0.08;
        standBase.castShadow = true;
        molGroup.add(standBase);

        const standPillar = new THREE.Mesh(
          new THREE.CylinderGeometry(0.07, 0.1, 1.3, 20),
          new THREE.MeshStandardMaterial({ color: 0x71717a, roughness: 0.2, metalness: 0.9 })
        );
        standPillar.position.y = 0.78;
        molGroup.add(standPillar);

        const centerPos = new THREE.Vector3(0, 1.9, 0);
        const centerMat = new THREE.MeshPhysicalMaterial({
          color: spec.centerColor,
          roughness: 0.18,
          metalness: 0.25,
          clearcoat: 1.0,
        });
        const centerSphere = new THREE.Mesh(new THREE.SphereGeometry(0.48, 32, 24), centerMat);
        centerSphere.position.copy(centerPos);
        centerSphere.castShadow = true;
        molGroup.add(centerSphere);

        // Orbital equator collar
        const orbitalRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.66, 0.025, 14, 48),
          new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.25, metalness: 0.85 })
        );
        orbitalRing.position.copy(centerPos);
        orbitalRing.rotation.x = Math.PI / 2.6;
        molGroup.add(orbitalRing);

        const bondMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.3, metalness: 0.75 });
        const collarMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.2, metalness: 0.9 });
        const atomMat = new THREE.MeshPhysicalMaterial({
          color: spec.atomColor,
          roughness: 0.28,
          metalness: 0.08,
          clearcoat: 0.85,
        });

        for (const [bx, by, bz] of spec.bonds) {
          const endPos = new THREE.Vector3(bx * expScale, 1.9 + by * expScale, bz * expScale);
          addBondAssembly(molGroup, centerPos, endPos, bondMat, collarMat);

          const atom = new THREE.Mesh(new THREE.SphereGeometry(0.32, 28, 22), atomMat);
          atom.position.copy(endPos);
          atom.castShadow = true;
          molGroup.add(atom);
        }

        const lobeMat = new THREE.MeshPhysicalMaterial({
          color: 0xa78bfa,
          roughness: 0.15,
          metalness: 0.05,
          transparent: true,
          opacity: isSoftwareGl ? 0.35 : 0.45,
          depthWrite: false,
        });
        for (const [lx, ly, lz] of spec.lonePairs) {
          const lobePos = new THREE.Vector3(lx * expScale, 1.9 + ly * expScale, lz * expScale);
          const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 16), lobeMat);
          lobe.scale.set(0.85, 1.25, 0.85);
          lobe.position.copy(lobePos);
          molGroup.add(lobe);
        }

        labRoot.add(molGroup);
      } else if (s.module === 'projectile') {
        const thetaRad = (s.projAngleDeg * Math.PI) / 180;
        const v0 = s.projSpeed;
        const g = 9.81;
        const maxRangeMeters = (v0 * v0 * Math.sin(2 * thetaRad)) / g;
        const scale = Math.min(0.28, 8.2 / Math.max(8, maxRangeMeters));
        projParams = { v0, thetaRad, scale };

        const cannonGroup = new THREE.Group();
        const originX = -4.2;

        // Multi-part launcher carriage (grounded at y = 0)
        const carriageBase = new THREE.Mesh(
          new THREE.BoxGeometry(0.95, 0.22, 0.8),
          new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.65, metalness: 0.35 })
        );
        carriageBase.position.set(originX, 0.11, 0);
        carriageBase.castShadow = true;
        cannonGroup.add(carriageBase);

        const wheelGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.1, 24);
        const wheelMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.22, metalness: 0.9 });
        [-0.44, 0.44].forEach((wz) => {
          const wheel = new THREE.Mesh(wheelGeo, wheelMat);
          wheel.rotation.x = Math.PI / 2;
          wheel.position.set(originX, 0.22, wz);
          cannonGroup.add(wheel);
        });

        const barrel = new THREE.Mesh(
          new THREE.CylinderGeometry(0.12, 0.17, 1.05, 24),
          new THREE.MeshStandardMaterial({ color: 0x6366f1, roughness: 0.25, metalness: 0.82 })
        );
        barrel.position.set(
          originX + Math.cos(thetaRad) * 0.45,
          0.32 + Math.sin(thetaRad) * 0.45,
          0
        );
        barrel.rotation.z = thetaRad - Math.PI / 2;
        barrel.castShadow = true;
        cannonGroup.add(barrel);

        // Parabolic Trajectory Tube
        const totalTime = (2 * v0 * Math.sin(thetaRad)) / g;
        const pts: THREE.Vector3[] = [];
        const segments = 40;
        for (let i = 0; i <= segments; i++) {
          const t = (i / segments) * totalTime;
          const x = originX + v0 * Math.cos(thetaRad) * t * scale;
          const y = 0.25 + (v0 * Math.sin(thetaRad) * t - 0.5 * g * t * t) * scale;
          pts.push(new THREE.Vector3(x, Math.max(0.05, y), 0));
        }
        const curve = new THREE.CatmullRomCurve3(pts);
        const arcMesh = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 48, 0.045, 10, false),
          new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.35, metalness: 0.3 })
        );
        cannonGroup.add(arcMesh);

        // Landing target pad
        const landX = originX + maxRangeMeters * scale;
        const targetPad = new THREE.Mesh(
          new THREE.CylinderGeometry(0.45, 0.48, 0.06, 28),
          new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.45, metalness: 0.2 })
        );
        targetPad.position.set(landX, 0.03, 0);
        cannonGroup.add(targetPad);

        // Multi-part projectile sphere
        projectileBall = new THREE.Group();
        const coreBall = new THREE.Mesh(
          new THREE.SphereGeometry(0.22, 24, 18),
          new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.2, metalness: 0.8, clearcoat: 1 })
        );
        coreBall.castShadow = true;
        projectileBall.add(coreBall);
        const tracerRing = new THREE.Mesh(
          new THREE.TorusGeometry(0.3, 0.025, 10, 24),
          new THREE.MeshStandardMaterial({ color: 0xf4f4f5, roughness: 0.4 })
        );
        projectileBall.add(tracerRing);
        cannonGroup.add(projectileBall);

        labRoot.add(cannonGroup);
      } else {
        // 3D Vector Cross Product Lab: A x B
        const thetaRad = (s.vecAngleDeg * Math.PI) / 180;
        const vA = new THREE.Vector3(s.vecMagA, 0.25, 0);
        const vB = new THREE.Vector3(
          s.vecMagB * Math.cos(thetaRad),
          0.25,
          -s.vecMagB * Math.sin(thetaRad)
        );
        const vCross = new THREE.Vector3().crossVectors(vA, vB);
        // Scale cross vector visually so it stays comfortably framed
        if (vCross.length() > 3.8) vCross.setLength(3.8);

        const originHub = new THREE.Mesh(
          new THREE.SphereGeometry(0.2, 24, 18),
          new THREE.MeshStandardMaterial({ color: 0xf4f4f5, roughness: 0.2, metalness: 0.85 })
        );
        originHub.position.set(0, 0.25, 0);
        labRoot.add(originHub);

        const arrowA = createVectorArrowGroup(vA, 0x3b82f6);
        arrowA.position.set(0, 0.25, 0);
        labRoot.add(arrowA);

        const arrowB = createVectorArrowGroup(vB, 0x10b981);
        arrowB.position.set(0, 0.25, 0);
        labRoot.add(arrowB);

        const arrowC = createVectorArrowGroup(vCross, 0xec4899);
        arrowC.position.set(0, 0.25, 0);
        labRoot.add(arrowC);

        // Extruded Parallelogram Area Sheet spanned by A and B
        const geom = new THREE.BufferGeometry();
        const p0 = new THREE.Vector3(0, 0.25, 0);
        const p1 = vA.clone().setY(0.25);
        const p2 = vA.clone().add(vB).setY(0.25);
        const p3 = vB.clone().setY(0.25);
        const positions = new Float32Array([
          p0.x, p0.y, p0.z,
          p1.x, p1.y, p1.z,
          p2.x, p2.y, p2.z,
          p0.x, p0.y, p0.z,
          p2.x, p2.y, p2.z,
          p3.x, p3.y, p3.z,
        ]);
        geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geom.computeVertexNormals();
        const areaMesh = new THREE.Mesh(
          geom,
          new THREE.MeshPhysicalMaterial({
            color: 0x8b5cf6,
            transparent: true,
            opacity: 0.35,
            roughness: 0.3,
            side: THREE.DoubleSide,
            depthWrite: false,
          })
        );
        labRoot.add(areaMesh);
      }
    };

    rebuildSceneRef.current = buildSceneContent;
    resetCameraRef.current = () => {
      _targetCamPos.set(5.4, 3.8, 6.2);
      _targetLook.set(0, 1.0, 0);
      cameraTransitionActive = true;
    };

    buildSceneContent();
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let elapsedTotal = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const dt = Math.min(0.05, clock.getDelta());
      elapsedTotal += dt;

      if (cameraTransitionActive) {
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 5, dt);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 5, dt);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 5, dt);
        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, 5, dt);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, 5, dt);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, 5, dt);
        if (camera.position.distanceTo(_targetCamPos) < 0.05) {
          cameraTransitionActive = false;
        }
      }

      if (stateRef.current.module === 'vsepr') {
        labRoot.rotation.y += dt * 0.25;
      } else {
        labRoot.rotation.y = 0;
      }

      if (stateRef.current.module === 'projectile' && projectileBall) {
        const g = 9.81;
        const { v0, thetaRad, scale } = projParams;
        const totalTime = Math.max(0.4, (2 * v0 * Math.sin(thetaRad)) / g);
        const t = (elapsedTotal * 0.85) % totalTime;
        const x = -4.2 + v0 * Math.cos(thetaRad) * t * scale;
        const y = 0.25 + (v0 * Math.sin(thetaRad) * t - 0.5 * g * t * t) * scale;
        projectileBall.position.set(x, Math.max(0.22, y), 0);
        projectileBall.rotation.z -= dt * 3;
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) afterDraw(tick);
      else frameId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      disposeObject3D(scene);
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    rebuildSceneRef.current?.();
  }, [module, moleculeKey, explodeFactor, projAngleDeg, projSpeed, vecAngleDeg, vecMagA, vecMagB]);

  const projTelemetry = useMemo(() => {
    const rad = (projAngleDeg * Math.PI) / 180;
    const g = 9.81;
    const T = (2 * projSpeed * Math.sin(rad)) / g;
    const H = (projSpeed * projSpeed * Math.sin(rad) ** 2) / (2 * g);
    const R = (projSpeed * projSpeed * Math.sin(2 * rad)) / g;
    return { T: T.toFixed(2), H: H.toFixed(2), R: R.toFixed(2) };
  }, [projAngleDeg, projSpeed]);

  const vecArea = useMemo(
    () => (vecMagA * vecMagB * Math.sin((vecAngleDeg * Math.PI) / 180)).toFixed(2),
    [vecMagA, vecMagB, vecAngleDeg]
  );

  const activeSpec = VSEPR_MOLECULES[moleculeKey];

  return (
    <div className="p-4 sm:p-6 space-y-4">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight">
            Interactive 3D HSC Science & Math Lab
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Drag to orbit, scroll to zoom. Inspect VSEPR molecular geometry, projectile kinematics & 3D vector cross-products.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'vsepr' as LabModule, label: 'Chemistry VSEPR', icon: Atom },
            { id: 'projectile' as LabModule, label: 'Physics Projectile', icon: Rocket },
            { id: 'vectors' as LabModule, label: '3D Vectors (A x B)', icon: Compass },
          ].map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setModule(m.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                  module === m.id
                    ? 'bg-violet-600 text-white'
                    : 'border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {m.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Viewport Container (Zero backdrop-blur over WebGL, Unobstructed Center, Collapsible Bottom Dock) */}
      <div className="relative w-full h-[540px] sm:h-[600px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-[#0b0d14]">
        <div ref={mountRef} className="w-full h-full" />

        {/* Minimal Top-Left Readout Badge (Opaque rgba, no backdrop-filter, no pulsing dots) */}
        <div
          style={{ backgroundColor: 'rgba(15, 17, 26, 0.9)' }}
          className="absolute top-3 left-3 max-w-xs rounded-xl border border-zinc-700/80 px-3.5 py-2 text-xs text-zinc-100 pointer-events-none"
        >
          {module === 'vsepr' && (
            <>
              <p className="font-display font-bold text-violet-300">
                {activeSpec.formula} — {activeSpec.name}
              </p>
              <p className="font-mono text-[11px] text-zinc-300 mt-0.5">
                {activeSpec.geometry} · {activeSpec.hybridization} · Angle {activeSpec.bondAngle}
              </p>
            </>
          )}
          {module === 'projectile' && (
            <>
              <p className="font-display font-bold text-cyan-300">
                Projectile Telemetry (v0={projSpeed} m/s, {projAngleDeg}°)
              </p>
              <p className="font-mono text-[11px] text-zinc-300 mt-0.5">
                T={projTelemetry.T}s · H_max={projTelemetry.H}m · R={projTelemetry.R}m
              </p>
            </>
          )}
          {module === 'vectors' && (
            <>
              <p className="font-display font-bold text-pink-300">
                Vector Cross Product: A x B
              </p>
              <p className="font-mono text-[11px] text-zinc-300 mt-0.5">
                |A|={vecMagA.toFixed(1)} · |B|={vecMagB.toFixed(1)} · |A x B| = Area = {vecArea}
              </p>
            </>
          )}
        </div>

        {/* Reset Camera Top-Right Mini Button */}
        <button
          type="button"
          onClick={() => resetCameraRef.current?.()}
          style={{ backgroundColor: 'rgba(15, 17, 26, 0.9)' }}
          className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-xl border border-zinc-700/80 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset View
        </button>

        {/* Collapsible Bottom Control Dock */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[94%] max-w-3xl flex flex-col items-center">
          <button
            type="button"
            onClick={() => setHudCollapsed((v) => !v)}
            style={{ backgroundColor: 'rgba(15, 17, 26, 0.94)' }}
            className="inline-flex items-center gap-1.5 rounded-t-xl border border-b-0 border-zinc-700/80 px-3.5 py-1 text-[11px] font-semibold text-zinc-300 hover:text-white"
          >
            {hudCollapsed ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            {hudCollapsed ? 'Show Controls (H)' : 'Hide Controls (H)'}
          </button>

          {!hudCollapsed && (
            <div
              style={{ backgroundColor: 'rgba(15, 17, 26, 0.94)' }}
              className="w-full rounded-2xl border border-zinc-700/80 p-3.5 text-xs text-zinc-100 shadow-xl"
            >
              {module === 'vsepr' && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {(Object.keys(VSEPR_MOLECULES) as MoleculeKey[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setMoleculeKey(key)}
                        className={`rounded-lg px-3 py-1.5 font-mono font-bold transition-colors ${
                          moleculeKey === key
                            ? 'bg-violet-600 text-white'
                            : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                        }`}
                      >
                        {key}
                      </button>
                    ))}
                  </div>
                  <label className="flex items-center gap-2 min-w-[200px]">
                    <span className="text-zinc-400">Bond Explode</span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={explodeFactor}
                      onChange={(e) => setExplodeFactor(Number(e.target.value))}
                      className="flex-1 accent-violet-500"
                    />
                  </label>
                </div>
              )}

              {module === 'projectile' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex items-center gap-2.5">
                    <span className="text-zinc-400 w-28 shrink-0">Angle: {projAngleDeg}°</span>
                    <input
                      type="range"
                      min={15}
                      max={80}
                      step={1}
                      value={projAngleDeg}
                      onChange={(e) => setProjAngleDeg(Number(e.target.value))}
                      className="flex-1 accent-cyan-400"
                    />
                  </label>
                  <label className="flex items-center gap-2.5">
                    <span className="text-zinc-400 w-28 shrink-0">Velocity: {projSpeed} m/s</span>
                    <input
                      type="range"
                      min={8}
                      max={25}
                      step={1}
                      value={projSpeed}
                      onChange={(e) => setProjSpeed(Number(e.target.value))}
                      className="flex-1 accent-amber-400"
                    />
                  </label>
                </div>
              )}

              {module === 'vectors' && (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <label className="flex items-center gap-2">
                    <span className="text-blue-400 font-mono shrink-0">|A| {vecMagA.toFixed(1)}</span>
                    <input
                      type="range"
                      min={1}
                      max={3.5}
                      step={0.1}
                      value={vecMagA}
                      onChange={(e) => setVecMagA(Number(e.target.value))}
                      className="flex-1 accent-blue-500"
                    />
                  </label>
                  <label className="flex items-center gap-2">
                    <span className="text-emerald-400 font-mono shrink-0">|B| {vecMagB.toFixed(1)}</span>
                    <input
                      type="range"
                      min={1}
                      max={3.5}
                      step={0.1}
                      value={vecMagB}
                      onChange={(e) => setVecMagB(Number(e.target.value))}
                      className="flex-1 accent-emerald-500"
                    />
                  </label>
                  <label className="flex items-center gap-2">
                    <span className="text-violet-300 font-mono shrink-0">Angle {vecAngleDeg}°</span>
                    <input
                      type="range"
                      min={15}
                      max={165}
                      step={5}
                      value={vecAngleDeg}
                      onChange={(e) => setVecAngleDeg(Number(e.target.value))}
                      className="flex-1 accent-violet-500"
                    />
                  </label>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
