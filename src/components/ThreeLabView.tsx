import { Atom, ChevronDown, ChevronUp, Compass, Dna, Rocket, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import type { AppLanguage } from '../lib/i18n';

export type LabModule = 'biology' | 'vsepr' | 'projectile' | 'vectors';
export type MoleculeKey = 'CH4' | 'H2O' | 'NH3' | 'CO2' | 'SF6';
export type BioModelKey = 'DNA' | 'CELL' | 'MITO' | 'PHAGE' | 'NEURON';

interface ThreeLabViewProps {
  appLang?: AppLanguage;
  initialModule?: LabModule;
  initialBioModel?: BioModelKey;
}

interface BioModelSpec {
  key: BioModelKey;
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  parts: string;
  partsBn: string;
}

const BIO_MODELS: Record<BioModelKey, BioModelSpec> = {
  DNA: {
    key: 'DNA',
    title: 'DNA Double Helix (B-DNA)',
    titleBn: 'DNA দ্বিসূত্রক হেলিক্স (ওয়াটসন-ক্রিক মডেল)',
    subtitle: '3.4 nm pitch · Antiparallel Sugar-Phosphate Backbones',
    subtitleBn: 'প্রতি পূর্ণ প্যাঁচ ৩.৪ nm · অ্যান্টিপ্যারালাল শর্করা-ফসফেট কাঠামো',
    parts: 'Adenine=Thymine (2 H-bonds) · Guanine≡Cytosine (3 H-bonds) · Deoxyribose-Phosphate',
    partsBn: 'A=T (২টি হাইড্রোজেন বন্ধন) · G≡C (৩টি হাইড্রোজেন বন্ধন) · পেন্টোজ-ফসফেট মেরুদণ্ড',
  },
  CELL: {
    key: 'CELL',
    title: 'Eukaryotic Animal Cell',
    titleBn: 'প্রকৃতকোষী প্রাণিকোষ (ত্রিমাত্রিক প্রস্থচ্ছেদ)',
    subtitle: 'Fluid Mosaic Plasma Membrane · Membrane-Bound Organelles',
    subtitleBn: 'ফ্লুইড মোজাইক প্লাজমা মেমব্রেন · ঝিল্লিবদ্ধ অঙ্গাণুসমূহ',
    parts: 'Nucleus & Nucleolus · Rough ER · Mitochondria · Golgi Apparatus · Centrioles',
    partsBn: 'নিউক্লিয়াস ও নিউক্লিওলাস · অমসৃণ ER · মাইটোকন্ড্রিয়া · গলগি বডি · সেন্ট্রিওল',
  },
  MITO: {
    key: 'MITO',
    title: 'Mitochondrion Cutaway',
    titleBn: 'মাইটোকন্ড্রিয়া (কোষের পাওয়ার হাউস)',
    subtitle: 'Site of Krebs Cycle & Oxidative Phosphorylation (ATP)',
    subtitleBn: 'ক্রেবস চক্র ও অক্সিডেটিভ ফসফোরাইলেশন (ATP উৎপাদন কেন্দ্র)',
    parts: 'Outer Membrane · Folded Inner Cristae · ATP Synthase F₀-F₁ · Circular mtDNA',
    partsBn: 'বহিঃআবরণী · ভাঁজযুক্ত অন্তঃআবরণী (ক্রিস্টি) · ATP সিন্থেজ · বৃত্তাকার mtDNA',
  },
  PHAGE: {
    key: 'PHAGE',
    title: 'Bacteriophage T4 Virus',
    titleBn: 'ব্যাকটেরিওফাজ T4 ভাইরাস',
    subtitle: 'Acellular Lytic Virus Infecting E. coli Bacteria',
    subtitleBn: 'E. coli ব্যাকটেরিয়া আক্রমণকারী অকোষীয় লাইটিক ভাইরাস',
    parts: 'Icosahedral Capsid Head (dsDNA) · Collar · Contractile Sheath · Baseplate · 6 Tail Fibers',
    partsBn: 'আইকোসাহেড্রাল ক্যাপসিড মস্তক (dsDNA) · কলার · সংকোচনশীল খোলক · বেসপ্লেট · ৬টি স্পর্শক তন্তু',
  },
  NEURON: {
    key: 'NEURON',
    title: 'Multipolar Motor Neuron',
    titleBn: 'মাল্টিপোলার মোটর নিউরন (স্নায়ুকোষ)',
    subtitle: 'Saltatory Action Potential Propagation via Nodes of Ranvier',
    subtitleBn: 'র‍্যানভিয়ারের পর্বের মাধ্যমে দ্রুত স্নায়ু উদ্দীপনা পরিবহন',
    parts: 'Soma & Nucleus · Dendrites · Axon · Myelin Sheath · Nodes of Ranvier · Synaptic Boutons',
    partsBn: 'কোষদেহ ও নিউক্লিয়াস · ডেনড্রাইট · অ্যাক্সন · মায়েলিন সিথ · র‍্যানভিয়ারের পর্ব · সিন্যাপটিক নব',
  },
};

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
const _targetLook = new THREE.Vector3(0, 1.0, 0);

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

function addLabPedestal(group: THREE.Group, radiusTop = 1.05, pillarHeight = 0.36) {
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(radiusTop, radiusTop + 0.18, 0.14, 36),
    new THREE.MeshStandardMaterial({ color: 0x27272a, roughness: 0.28, metalness: 0.85 })
  );
  base.position.y = 0.07;
  base.castShadow = true;
  base.receiveShadow = true;
  group.add(base);

  const collar = new THREE.Mesh(
    new THREE.TorusGeometry(radiusTop * 0.92, 0.025, 12, 48),
    new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.25, metalness: 0.8 })
  );
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.14;
  group.add(collar);

  if (pillarHeight > 0) {
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.12, pillarHeight, 20),
      new THREE.MeshStandardMaterial({ color: 0x71717a, roughness: 0.22, metalness: 0.88 })
    );
    pillar.position.y = 0.14 + pillarHeight * 0.5;
    pillar.castShadow = true;
    group.add(pillar);
  }
}

function addCylinderBetween(
  group: THREE.Group,
  start: THREE.Vector3,
  end: THREE.Vector3,
  radius: number,
  mat: THREE.Material
) {
  _dirVec.subVectors(end, start);
  const length = _dirVec.length();
  if (length < 0.001) return;
  _midVec.addVectors(start, end).multiplyScalar(0.5);
  _quat.setFromUnitVectors(_upVec, _dirVec.clone().normalize());
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, 16), mat);
  mesh.position.copy(_midVec);
  mesh.quaternion.copy(_quat);
  mesh.castShadow = true;
  group.add(mesh);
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

function createVectorArrowGroup(vec: THREE.Vector3, colorHex: number): THREE.Group {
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

function buildBiologyScene(
  bioKey: BioModelKey,
  explodeFactor: number,
  isSoftwareGl: boolean
): THREE.Group {
  const bioGroup = new THREE.Group();

  if (bioKey === 'DNA') {
    addLabPedestal(bioGroup, 1.15, 0.24);
    const radius = 0.85 + explodeFactor * 0.42;
    const height = 3.6;
    const yStart = 0.42;
    const turns = 2.0;
    const strandPtsA: THREE.Vector3[] = [];
    const strandPtsB: THREE.Vector3[] = [];

    for (let i = 0; i <= 48; i += 1) {
      const t = i / 48;
      const angle = t * Math.PI * 2 * turns;
      const y = yStart + t * height;
      strandPtsA.push(new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
      strandPtsB.push(
        new THREE.Vector3(Math.cos(angle + Math.PI) * radius, y, Math.sin(angle + Math.PI) * radius)
      );
    }

    const backboneMatA = new THREE.MeshPhysicalMaterial({
      color: 0x06b6d4,
      roughness: 0.25,
      metalness: 0.2,
      clearcoat: 0.85,
    });
    const backboneMatB = new THREE.MeshPhysicalMaterial({
      color: 0x8b5cf6,
      roughness: 0.25,
      metalness: 0.2,
      clearcoat: 0.85,
    });

    const tubeA = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strandPtsA), 64, 0.085, 12, false),
      backboneMatA
    );
    tubeA.castShadow = true;
    bioGroup.add(tubeA);

    const tubeB = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(strandPtsB), 64, 0.085, 12, false),
      backboneMatB
    );
    tubeB.castShadow = true;
    bioGroup.add(tubeB);

    const phosphateMat = new THREE.MeshStandardMaterial({ color: 0xf4f4f5, roughness: 0.2, metalness: 0.7 });
    const baseMats = [
      new THREE.MeshPhysicalMaterial({ color: 0x10b981, roughness: 0.3, clearcoat: 0.6 }), // A
      new THREE.MeshPhysicalMaterial({ color: 0xf59e0b, roughness: 0.3, clearcoat: 0.6 }), // T
      new THREE.MeshPhysicalMaterial({ color: 0xec4899, roughness: 0.3, clearcoat: 0.6 }), // G
      new THREE.MeshPhysicalMaterial({ color: 0x3b82f6, roughness: 0.3, clearcoat: 0.6 }), // C
    ];
    const hBondMat = new THREE.MeshStandardMaterial({
      color: 0xe4e4e7,
      roughness: 0.2,
      metalness: 0.85,
    });

    const rungs = 13;
    for (let i = 0; i < rungs; i += 1) {
      const frac = (i + 0.5) / rungs;
      const angle = frac * Math.PI * 2 * turns;
      const y = yStart + frac * height;
      const pA = new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
      const pB = new THREE.Vector3(
        Math.cos(angle + Math.PI) * radius,
        y,
        Math.sin(angle + Math.PI) * radius
      );
      const mid = new THREE.Vector3().addVectors(pA, pB).multiplyScalar(0.5);
      const gapOffset = explodeFactor * 0.16;
      const pMidA = mid.clone().lerp(pA, gapOffset);
      const pMidB = mid.clone().lerp(pB, gapOffset);

      const pairIdx = i % 2 === 0 ? 0 : 2;
      addCylinderBetween(bioGroup, pA, pMidA, 0.055, baseMats[pairIdx]);
      addCylinderBetween(bioGroup, pB, pMidB, 0.055, baseMats[pairIdx + 1]);

      const beadA = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 12), phosphateMat);
      beadA.position.copy(pA);
      bioGroup.add(beadA);
      const beadB = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 12), phosphateMat);
      beadB.position.copy(pB);
      bioGroup.add(beadB);

      if (explodeFactor < 0.35) {
        const hNode = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 10), hBondMat);
        hNode.position.copy(mid);
        bioGroup.add(hNode);
      }
    }
    return bioGroup;
  }

  if (bioKey === 'CELL') {
    addLabPedestal(bioGroup, 1.35, 0.22);
    const centerY = 1.65;
    const exp = explodeFactor;

    // Cut-open translucent hemispherical outer plasma membrane
    const outerCup = new THREE.Mesh(
      new THREE.SphereGeometry(1.95, 42, 24, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58),
      new THREE.MeshPhysicalMaterial({
        color: 0x0ea5e9,
        roughness: 0.18,
        metalness: 0.05,
        transparent: true,
        opacity: isSoftwareGl ? 0.36 : 0.44,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    outerCup.position.y = centerY - exp * 0.22;
    bioGroup.add(outerCup);

    // Cytoplasm top cutaway disc
    const cytoPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.88, 1.84, 0.1, 48),
      new THREE.MeshStandardMaterial({
        color: 0x164e63,
        roughness: 0.55,
        metalness: 0.1,
        transparent: true,
        opacity: 0.72,
      })
    );
    cytoPlate.position.y = centerY - 0.18 - exp * 0.22;
    cytoPlate.receiveShadow = true;
    bioGroup.add(cytoPlate);

    // Membrane rim ring
    const memRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.91, 0.06, 14, 60),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25, metalness: 0.4 })
    );
    memRim.rotation.x = Math.PI / 2;
    memRim.position.y = centerY + 0.46 - exp * 0.22;
    bioGroup.add(memRim);

    // Central Nucleus (translucent envelope) + glowing Nucleolus
    const nucY = centerY + 0.18 + exp * 0.95;
    const nucleusShell = new THREE.Mesh(
      new THREE.SphereGeometry(0.62, 32, 24),
      new THREE.MeshPhysicalMaterial({
        color: 0x8b5cf6,
        roughness: 0.22,
        transparent: true,
        opacity: isSoftwareGl ? 0.45 : 0.52,
        clearcoat: 0.8,
        depthWrite: false,
      })
    );
    nucleusShell.position.set(0, nucY, 0);
    nucleusShell.castShadow = true;
    bioGroup.add(nucleusShell);

    const nucleolus = new THREE.Mesh(
      new THREE.SphereGeometry(0.26, 24, 18),
      new THREE.MeshPhysicalMaterial({ color: 0xec4899, roughness: 0.2, clearcoat: 1 })
    );
    nucleolus.position.set(0, nucY + exp * 0.28, 0);
    bioGroup.add(nucleolus);

    // Rough Endoplasmic Reticulum curved arcs around nucleus
    const erMat = new THREE.MeshStandardMaterial({ color: 0x6366f1, roughness: 0.35, metalness: 0.15 });
    const riboMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.3 });
    for (let rIdx = 0; rIdx < 3; rIdx += 1) {
      const erArc = new THREE.Mesh(
        new THREE.TorusGeometry(0.84 + rIdx * 0.18, 0.055, 10, 28, Math.PI * 0.85),
        erMat
      );
      erArc.rotation.x = Math.PI / 2;
      erArc.rotation.z = -Math.PI * 0.35 + rIdx * 0.25;
      erArc.position.set(-0.08 * exp, centerY + 0.05 + exp * 0.42, 0.1 * exp);
      bioGroup.add(erArc);

      const riboDot = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), riboMat);
      riboDot.position.set(
        Math.cos(0.4 + rIdx * 0.7) * (0.88 + rIdx * 0.18),
        centerY + 0.1 + exp * 0.42,
        Math.sin(0.4 + rIdx * 0.7) * (0.88 + rIdx * 0.18)
      );
      bioGroup.add(riboDot);
    }

    // 3 Mitochondria capsules distributed in cytoplasm
    const mitoMat = new THREE.MeshPhysicalMaterial({ color: 0xf97316, roughness: 0.28, clearcoat: 0.7 });
    const mitoRingMat = new THREE.MeshStandardMaterial({ color: 0xfef08a, roughness: 0.3 });
    [
      [1.18, 0.05, 0.65, 0.4],
      [-1.15, 0.08, -0.58, -0.5],
      [0.35, 0.02, -1.25, 1.1],
    ].forEach(([mx, my, mz, rot]) => {
      const mGroup = new THREE.Group();
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.34, 8, 16), mitoMat);
      body.rotation.z = Math.PI / 2;
      mGroup.add(body);
      const ridge = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.02, 8, 20), mitoRingMat);
      ridge.rotation.y = Math.PI / 2;
      mGroup.add(ridge);
      mGroup.position.set(mx * (1 + exp * 0.35), centerY + my + exp * 0.55, mz * (1 + exp * 0.35));
      mGroup.rotation.y = rot;
      bioGroup.add(mGroup);
    });

    // Golgi Apparatus stacked green crescents
    const golgiMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.32 });
    for (let gIdx = 0; gIdx < 4; gIdx += 1) {
      const cis = new THREE.Mesh(
        new THREE.TorusGeometry(0.48 + gIdx * 0.09, 0.04, 10, 22, Math.PI * 0.75),
        golgiMat
      );
      cis.rotation.x = Math.PI / 2;
      cis.rotation.z = Math.PI * 0.65;
      cis.position.set(
        -0.95 * (1 + exp * 0.3),
        centerY + 0.02 + gIdx * 0.05 + exp * 0.45,
        0.82 * (1 + exp * 0.3)
      );
      bioGroup.add(cis);
    }

    // Centrosome (orthogonal pair of centrioles) + Lysosomes
    const centMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.3, metalness: 0.4 });
    const c1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.26, 9), centMat);
    c1.position.set(0.95 * (1 + exp * 0.25), centerY + 0.16 + exp * 0.6, -0.45);
    bioGroup.add(c1);
    const c2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.26, 9), centMat);
    c2.rotation.z = Math.PI / 2;
    c2.position.set(1.02 * (1 + exp * 0.25), centerY + 0.1 + exp * 0.6, -0.35);
    bioGroup.add(c2);

    return bioGroup;
  }

  if (bioKey === 'MITO') {
    addLabPedestal(bioGroup, 1.35, 0.35);
    const baseY = 1.45;
    const exp = explodeFactor;

    // Outer smooth cutaway shell (semi-cylinder open on +Z side)
    const outerShell = new THREE.Mesh(
      new THREE.CylinderGeometry(0.92, 0.92, 2.75, 32, 1, false, Math.PI * 0.35, Math.PI * 1.3),
      new THREE.MeshPhysicalMaterial({
        color: 0xea580c,
        roughness: 0.3,
        clearcoat: 0.85,
        side: THREE.DoubleSide,
      })
    );
    outerShell.rotation.z = Math.PI / 2;
    outerShell.position.y = baseY - exp * 0.42;
    outerShell.castShadow = true;
    bioGroup.add(outerShell);

    // Matrix core floor
    const matrixFloor = new THREE.Mesh(
      new THREE.BoxGeometry(2.55, 0.14, 1.42),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.5, metalness: 0.08 })
    );
    matrixFloor.position.y = baseY - 0.18 + exp * 0.08;
    bioGroup.add(matrixFloor);

    // Serpentine inner Cristae folds (CatmullRomCurve3 ribbon)
    const cristaePts: THREE.Vector3[] = [];
    const folds = 9;
    for (let i = 0; i <= folds * 4; i += 1) {
      const t = i / (folds * 4);
      const x = -1.18 + t * 2.36;
      const z = Math.sin(t * Math.PI * folds) * 0.56;
      cristaePts.push(new THREE.Vector3(x, baseY + 0.08 + exp * 0.52, z));
    }
    const cristaeTube = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cristaePts), 110, 0.07, 10, false),
      new THREE.MeshPhysicalMaterial({ color: 0xfef08a, roughness: 0.25, clearcoat: 0.5 })
    );
    cristaeTube.castShadow = true;
    bioGroup.add(cristaeTube);

    // Circular mtDNA loops + ATP Synthase particles
    const dnaMat = new THREE.MeshStandardMaterial({ color: 0x06b6d4, roughness: 0.2, metalness: 0.5 });
    const atpMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.25, metalness: 0.3 });
    [-0.65, 0.55].forEach((dx, idx) => {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.032, 10, 28), dnaMat);
      loop.rotation.x = Math.PI / 2;
      loop.position.set(dx, baseY + 0.28 + exp * 1.05, idx === 0 ? 0.12 : -0.15);
      bioGroup.add(loop);
    });

    for (let a = 0; a < 8; a += 1) {
      const atp = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), atpMat);
      atp.position.set(
        -0.95 + a * 0.27,
        baseY + 0.2 + exp * 0.78,
        (a % 2 === 0 ? 1 : -1) * 0.42
      );
      bioGroup.add(atp);
    }

    return bioGroup;
  }

  if (bioKey === 'PHAGE') {
    const exp = explodeFactor;
    const capsidMat = new THREE.MeshPhysicalMaterial({
      color: 0x10b981,
      roughness: 0.25,
      metalness: 0.35,
      clearcoat: 0.9,
      flatShading: true,
    });
    const metalMat = new THREE.MeshStandardMaterial({ color: 0xa1a1aa, roughness: 0.22, metalness: 0.85 });
    const sheathMat = new THREE.MeshStandardMaterial({ color: 0x6366f1, roughness: 0.3, metalness: 0.45 });
    const legMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, roughness: 0.28, metalness: 0.55 });

    // 6 Articulated Tail Fibers grounded cleanly on stage y = 0.03
    const baseplateY = 0.88;
    for (let i = 0; i < 6; i += 1) {
      const angle = (i / 6) * Math.PI * 2;
      const hip = new THREE.Vector3(Math.cos(angle) * 0.34, baseplateY, Math.sin(angle) * 0.34);
      const knee = new THREE.Vector3(
        Math.cos(angle) * (0.95 + exp * 0.18),
        1.15 + exp * 0.18,
        Math.sin(angle) * (0.95 + exp * 0.18)
      );
      const foot = new THREE.Vector3(Math.cos(angle) * 1.48, 0.04, Math.sin(angle) * 1.48);

      addCylinderBetween(bioGroup, hip, knee, 0.035, legMat);
      addCylinderBetween(bioGroup, knee, foot, 0.03, legMat);

      const footPad = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.04, 12), metalMat);
      footPad.position.set(foot.x, 0.02, foot.z);
      bioGroup.add(footPad);
    }

    // Hexagonal Baseplate + Tail Pins
    const baseplate = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.45, 0.12, 6), metalMat);
    baseplate.position.y = baseplateY;
    baseplate.castShadow = true;
    bioGroup.add(baseplate);

    // Central core hollow injection tube
    const innerCore = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.45, 16), metalMat);
    innerCore.position.y = baseplateY + 0.72;
    bioGroup.add(innerCore);

    // Helical contractile sheath rings
    for (let r = 0; r < 8; r += 1) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.048, 10, 22), sheathMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = baseplateY + 0.18 + r * (0.145 + exp * 0.05);
      bioGroup.add(ring);
    }

    // Neck Collar
    const neckY = baseplateY + 1.42 + exp * 0.45;
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.1, 20), metalMat);
    collar.position.y = neckY;
    bioGroup.add(collar);

    // Viral dsDNA genome coil exposed when exploded
    const dnaCoil = new THREE.Mesh(
      new THREE.TorusKnotGeometry(0.24, 0.038, 48, 8, 2, 3),
      new THREE.MeshStandardMaterial({ color: 0xf43f5e, roughness: 0.3 })
    );
    dnaCoil.position.y = neckY + 0.62 + exp * 0.35;
    bioGroup.add(dnaCoil);

    // Icosahedral Capsid Head
    const head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.72, 0), capsidMat);
    head.scale.set(0.95, 1.18, 0.95);
    head.position.y = neckY + 0.78 + exp * 0.82;
    head.castShadow = true;
    bioGroup.add(head);

    return bioGroup;
  }

  // NEURON (Multipolar Motor Neuron)
  addLabPedestal(bioGroup, 1.15, 0.32);
  const neuronY = 1.45;
  const exp = explodeFactor;
  const somaX = -1.6;

  // Cell Body (Soma) + Nucleus
  const soma = new THREE.Mesh(
    new THREE.SphereGeometry(0.58, 28, 22),
    new THREE.MeshPhysicalMaterial({
      color: 0x06b6d4,
      roughness: 0.25,
      transparent: true,
      opacity: isSoftwareGl ? 0.5 : 0.68,
      clearcoat: 0.7,
    })
  );
  soma.position.set(somaX, neuronY + exp * 0.2, 0);
  soma.castShadow = true;
  bioGroup.add(soma);

  const nNucleus = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 20, 16),
    new THREE.MeshStandardMaterial({ color: 0x8b5cf6, roughness: 0.25 })
  );
  nNucleus.position.set(somaX, neuronY + 0.12 + exp * 0.65, 0);
  bioGroup.add(nNucleus);

  // Branching Dendrites
  const dendriteMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.3 });
  const dendriteDirs = [
    [-0.95, 0.65, 0.4],
    [-1.05, -0.35, 0.62],
    [-0.85, 0.55, -0.58],
    [-0.95, -0.45, -0.52],
    [-0.45, 0.95, 0.15],
  ];
  dendriteDirs.forEach(([dx, dy, dz]) => {
    const p0 = new THREE.Vector3(somaX, neuronY + exp * 0.2, 0);
    const p1 = new THREE.Vector3(somaX + dx, neuronY + dy + exp * 0.2, dz);
    addCylinderBetween(bioGroup, p0, p1, 0.045, dendriteMat);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), dendriteMat);
    tip.position.copy(p1);
    bioGroup.add(tip);
  });

  // Long Axon Cylinder
  const axonStart = new THREE.Vector3(somaX + 0.45, neuronY, 0);
  const axonEnd = new THREE.Vector3(2.35, neuronY, 0);
  addCylinderBetween(
    bioGroup,
    axonStart,
    axonEnd,
    0.075,
    new THREE.MeshStandardMaterial({ color: 0xe4e4e7, roughness: 0.25 })
  );

  // 4 Myelin Sheath Schwann Segments with Nodes of Ranvier gaps
  const myelinMat = new THREE.MeshPhysicalMaterial({
    color: 0xf59e0b,
    roughness: 0.25,
    clearcoat: 0.85,
  });
  for (let m = 0; m < 4; m += 1) {
    const seg = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.36, 8, 18), myelinMat);
    seg.rotation.z = Math.PI / 2;
    seg.position.set(-0.7 + m * 0.82, neuronY + exp * 0.38, 0);
    seg.castShadow = true;
    bioGroup.add(seg);
  }

  // Axon Terminals & Synaptic Boutons
  const termMat = new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.3 });
  [
    [0.7, 0.48, 0.35],
    [0.78, -0.35, 0.45],
    [0.72, 0.25, -0.45],
    [0.68, -0.48, -0.32],
  ].forEach(([tx, ty, tz]) => {
    const tip = new THREE.Vector3(2.35 + tx, neuronY + ty, tz);
    addCylinderBetween(bioGroup, axonEnd, tip, 0.04, termMat);
    const bouton = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), termMat);
    bouton.position.copy(tip);
    bioGroup.add(bouton);
  });

  return bioGroup;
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

export function ThreeLabView({
  appLang = 'en',
  initialModule = 'biology',
  initialBioModel = 'DNA',
}: ThreeLabViewProps) {
  const isBn = appLang === 'bn';
  const [module, setModule] = useState<LabModule>(initialModule);
  const [bioModel, setBioModel] = useState<BioModelKey>(initialBioModel);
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
    bioModel,
    moleculeKey,
    explodeFactor,
    projAngleDeg,
    projSpeed,
    vecAngleDeg,
    vecMagA,
    vecMagB,
  });
  stateRef.current.module = module;
  stateRef.current.bioModel = bioModel;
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
    if (initialModule) setModule(initialModule);
  }, [initialModule]);

  useEffect(() => {
    if (initialBioModel) setBioModel(initialBioModel);
  }, [initialBioModel]);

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
    controls.target.set(0, 1.2, 0);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.minDistance = 2.8;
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
      new THREE.PlaneGeometry(4.4, 4.4),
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

      if (s.module === 'biology') {
        const bioRoot = buildBiologyScene(s.bioModel, s.explodeFactor, isSoftwareGl);
        labRoot.add(bioRoot);
      } else if (s.module === 'vsepr') {
        const spec = VSEPR_MOLECULES[s.moleculeKey];
        const molGroup = new THREE.Group();
        const expScale = 1 + s.explodeFactor * 0.65;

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
        barrel.position.set(originX + Math.cos(thetaRad) * 0.45, 0.32 + Math.sin(thetaRad) * 0.45, 0);
        barrel.rotation.z = thetaRad - Math.PI / 2;
        barrel.castShadow = true;
        cannonGroup.add(barrel);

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

        const landX = originX + maxRangeMeters * scale;
        const targetPad = new THREE.Mesh(
          new THREE.CylinderGeometry(0.45, 0.48, 0.06, 28),
          new THREE.MeshStandardMaterial({ color: 0x10b981, roughness: 0.45, metalness: 0.2 })
        );
        targetPad.position.set(landX, 0.03, 0);
        cannonGroup.add(targetPad);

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
        const thetaRad = (s.vecAngleDeg * Math.PI) / 180;
        const vA = new THREE.Vector3(s.vecMagA, 0.25, 0);
        const vB = new THREE.Vector3(s.vecMagB * Math.cos(thetaRad), 0.25, -s.vecMagB * Math.sin(thetaRad));
        const vCross = new THREE.Vector3().crossVectors(vA, vB);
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
      _targetLook.set(0, 1.2, 0);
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

      if (stateRef.current.module === 'vsepr' || stateRef.current.module === 'biology') {
        labRoot.rotation.y += dt * (stateRef.current.module === 'biology' ? 0.2 : 0.25);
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
  }, [
    module,
    bioModel,
    moleculeKey,
    explodeFactor,
    projAngleDeg,
    projSpeed,
    vecAngleDeg,
    vecMagA,
    vecMagB,
  ]);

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
  const activeBio = BIO_MODELS[bioModel];

  return (
    <div className="p-4 sm:p-6 space-y-4">
      {/* Top Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight">
            {isBn ? 'ইন্টারঅ্যাক্টিভ 3D HSC বিজ্ঞান ও জীববিজ্ঞান ল্যাব' : 'Interactive 3D HSC Biology & Science Lab'}
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            {isBn
              ? 'ঘোরাতে ড্র্যাগ করুন, জুম করতে স্ক্রল করুন। জীববিজ্ঞান অঙ্গাণু, রসায়ন VSEPR, প্রাস ও ভেক্টর 3D-তে পর্যবেক্ষণ করুন।'
              : 'Drag to orbit, scroll to zoom. Inspect 3D Biology organelles, VSEPR geometry, projectile kinematics & vector cross-products.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: 'biology' as LabModule, label: isBn ? 'জীববিজ্ঞান 3D' : 'Biology 3D', icon: Dna },
            { id: 'vsepr' as LabModule, label: isBn ? 'রসায়ন VSEPR' : 'Chemistry VSEPR', icon: Atom },
            { id: 'projectile' as LabModule, label: isBn ? 'পদার্থ প্রাস' : 'Physics Projectile', icon: Rocket },
            { id: 'vectors' as LabModule, label: isBn ? '3D ভেক্টর' : '3D Vectors (A x B)', icon: Compass },
          ].map((m) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setModule(m.id)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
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
          style={{ backgroundColor: 'rgba(15, 17, 26, 0.94)' }}
          className="absolute top-3 left-3 max-w-sm rounded-xl border border-zinc-700/80 px-3.5 py-2.5 text-xs text-zinc-100 pointer-events-none"
        >
          {module === 'biology' && (
            <>
              <p className="font-display font-bold text-emerald-300">
                {isBn ? activeBio.titleBn : activeBio.title}
              </p>
              <p className="text-[11px] text-zinc-300 mt-0.5">
                {isBn ? activeBio.subtitleBn : activeBio.subtitle}
              </p>
              <p className="font-mono text-[10px] text-cyan-300 mt-1">
                {isBn ? activeBio.partsBn : activeBio.parts}
              </p>
            </>
          )}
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
                {isBn
                  ? `প্রাস টেলিমেট্রি (v₀=${projSpeed} m/s, ${projAngleDeg}°)`
                  : `Projectile Telemetry (v0=${projSpeed} m/s, ${projAngleDeg}°)`}
              </p>
              <p className="font-mono text-[11px] text-zinc-300 mt-0.5">
                T={projTelemetry.T}s · H_max={projTelemetry.H}m · R={projTelemetry.R}m
              </p>
            </>
          )}
          {module === 'vectors' && (
            <>
              <p className="font-display font-bold text-pink-300">
                {isBn ? 'ভেক্টর ক্রস গুণন: A × B' : 'Vector Cross Product: A × B'}
              </p>
              <p className="font-mono text-[11px] text-zinc-300 mt-0.5">
                |A|={vecMagA.toFixed(1)} · |B|={vecMagB.toFixed(1)} · |A×B| = Area = {vecArea}
              </p>
            </>
          )}
        </div>

        {/* Reset Camera Top-Right Mini Button */}
        <button
          type="button"
          onClick={() => resetCameraRef.current?.()}
          style={{ backgroundColor: 'rgba(15, 17, 26, 0.94)' }}
          className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-xl border border-zinc-700/80 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:text-white"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {isBn ? 'রিসেট ভিউ' : 'Reset View'}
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
            {hudCollapsed
              ? isBn
                ? 'কন্ট্রোল দেখান (H)'
                : 'Show Controls (H)'
              : isBn
                ? 'কন্ট্রোল লুকান (H)'
                : 'Hide Controls (H)'}
          </button>

          {!hudCollapsed && (
            <div
              style={{ backgroundColor: 'rgba(15, 17, 26, 0.94)' }}
              className="w-full rounded-2xl border border-zinc-700/80 p-3.5 text-xs text-zinc-100 shadow-xl"
            >
              {module === 'biology' && (
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {(
                      [
                        { key: 'DNA', label: isBn ? 'DNA হেলিক্স' : 'DNA Helix' },
                        { key: 'CELL', label: isBn ? 'প্রাণিকোষ' : 'Animal Cell' },
                        { key: 'MITO', label: isBn ? 'মাইটোকন্ড্রিয়া' : 'Mitochondria' },
                        { key: 'PHAGE', label: isBn ? 'T4 ভাইরাস' : 'T4 Phage' },
                        { key: 'NEURON', label: isBn ? 'নিউরন' : 'Motor Neuron' },
                      ] as const
                    ).map((item) => (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setBioModel(item.key)}
                        className={`rounded-lg px-3 py-1.5 font-semibold transition-colors whitespace-nowrap ${
                          bioModel === item.key
                            ? 'bg-emerald-600 text-white'
                            : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                  <label className="flex items-center gap-2 min-w-[200px]">
                    <span className="text-zinc-400 whitespace-nowrap">
                      {isBn ? 'কাটঅ্যাওয়ে / এক্সপ্লোড' : 'Explode Cutaway'}
                    </span>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={explodeFactor}
                      onChange={(e) => setExplodeFactor(Number(e.target.value))}
                      className="flex-1 accent-emerald-500"
                    />
                  </label>
                </div>
              )}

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
                    <span className="text-zinc-400">{isBn ? 'বন্ধন প্রসারণ' : 'Bond Explode'}</span>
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
                    <span className="text-zinc-400 w-28 shrink-0">
                      {isBn ? `কোণ: ${projAngleDeg}°` : `Angle: ${projAngleDeg}°`}
                    </span>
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
                    <span className="text-zinc-400 w-28 shrink-0">
                      {isBn ? `বেগ: ${projSpeed} m/s` : `Velocity: ${projSpeed} m/s`}
                    </span>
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
