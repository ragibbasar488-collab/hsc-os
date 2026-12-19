import { r as __toESM } from "./rolldown-runtime-SbdDWaPq.js";
import { $n as require_react, Cn as ChevronUp, En as ChevronDown, Kn as Atom, U as RotateCcw, W as Rocket, in as Dna, ln as Compass } from "./vendor-icons-De2CYVDd.js";
import { A as SphereGeometry, C as MeshPhysicalMaterial, D as Quaternion, E as PlaneGeometry, F as Vector3, M as TorusGeometry, N as TorusKnotGeometry, O as SRGBColorSpace, P as TubeGeometry, S as MeshBasicMaterial, T as PerspectiveCamera, _ as Group, a as BoxGeometry, b as MathUtils, c as CanvasTexture, d as Clock, f as Color, g as FogExp2, h as DirectionalLight, i as WebGLRenderer, j as Texture, k as Scene, l as CapsuleGeometry, m as CylinderGeometry, n as OrbitControls, o as BufferAttribute, p as ConeGeometry, r as PMREMGenerator, s as BufferGeometry, t as RoomEnvironment, u as CatmullRomCurve3, v as HemisphereLight, w as MeshStandardMaterial, x as Mesh, y as IcosahedronGeometry } from "./vendor-three-CJdhWnVI.js";
import { t as require_jsx_runtime } from "./vendor-react-kUd8QWqy.js";
// src/components/ThreeLabView.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var BIO_MODELS = {
	DNA: {
		key: "DNA",
		title: "DNA Double Helix (B-DNA)",
		titleBn: "DNA দ্বিসূত্রক হেলিক্স (ওয়াটসন-ক্রিক মডেল)",
		subtitle: "3.4 nm pitch · Antiparallel Sugar-Phosphate Backbones",
		subtitleBn: "প্রতি পূর্ণ প্যাঁচ ৩.৪ nm · অ্যান্টিপ্যারালাল শর্করা-ফসফেট কাঠামো",
		parts: "Adenine=Thymine (2 H-bonds) · Guanine≡Cytosine (3 H-bonds) · Deoxyribose-Phosphate",
		partsBn: "A=T (২টি হাইড্রোজেন বন্ধন) · G≡C (৩টি হাইড্রোজেন বন্ধন) · পেন্টোজ-ফসফেট মেরুদণ্ড"
	},
	CELL: {
		key: "CELL",
		title: "Eukaryotic Animal Cell",
		titleBn: "প্রকৃতকোষী প্রাণিকোষ (ত্রিমাত্রিক প্রস্থচ্ছেদ)",
		subtitle: "Fluid Mosaic Plasma Membrane · Membrane-Bound Organelles",
		subtitleBn: "ফ্লুইড মোজাইক প্লাজমা মেমব্রেন · ঝিল্লিবদ্ধ অঙ্গাণুসমূহ",
		parts: "Nucleus & Nucleolus · Rough ER · Mitochondria · Golgi Apparatus · Centrioles",
		partsBn: "নিউক্লিয়াস ও নিউক্লিওলাস · অমসৃণ ER · মাইটোকন্ড্রিয়া · গলগি বডি · সেন্ট্রিওল"
	},
	MITO: {
		key: "MITO",
		title: "Mitochondrion Cutaway",
		titleBn: "মাইটোকন্ড্রিয়া (কোষের পাওয়ার হাউস)",
		subtitle: "Site of Krebs Cycle & Oxidative Phosphorylation (ATP)",
		subtitleBn: "ক্রেবস চক্র ও অক্সিডেটিভ ফসফোরাইলেশন (ATP উৎপাদন কেন্দ্র)",
		parts: "Outer Membrane · Folded Inner Cristae · ATP Synthase F₀-F₁ · Circular mtDNA",
		partsBn: "বহিঃআবরণী · ভাঁজযুক্ত অন্তঃআবরণী (ক্রিস্টি) · ATP সিন্থেজ · বৃত্তাকার mtDNA"
	},
	PHAGE: {
		key: "PHAGE",
		title: "Bacteriophage T4 Virus",
		titleBn: "ব্যাকটেরিওফাজ T4 ভাইরাস",
		subtitle: "Acellular Lytic Virus Infecting E. coli Bacteria",
		subtitleBn: "E. coli ব্যাকটেরিয়া আক্রমণকারী অকোষীয় লাইটিক ভাইরাস",
		parts: "Icosahedral Capsid Head (dsDNA) · Collar · Contractile Sheath · Baseplate · 6 Tail Fibers",
		partsBn: "আইকোসাহেড্রাল ক্যাপসিড মস্তক (dsDNA) · কলার · সংকোচনশীল খোলক · বেসপ্লেট · ৬টি স্পর্শক তন্তু"
	},
	NEURON: {
		key: "NEURON",
		title: "Multipolar Motor Neuron",
		titleBn: "মাল্টিপোলার মোটর নিউরন (স্নায়ুকোষ)",
		subtitle: "Saltatory Action Potential Propagation via Nodes of Ranvier",
		subtitleBn: "র‍্যানভিয়ারের পর্বের মাধ্যমে দ্রুত স্নায়ু উদ্দীপনা পরিবহন",
		parts: "Soma & Nucleus · Dendrites · Axon · Myelin Sheath · Nodes of Ranvier · Synaptic Boutons",
		partsBn: "কোষদেহ ও নিউক্লিয়াস · ডেনড্রাইট · অ্যাক্সন · মায়েলিন সিথ · র‍্যানভিয়ারের পর্ব · সিন্যাপটিক নব"
	}
};
var VSEPR_MOLECULES = {
	CH4: {
		formula: "CH4",
		name: "Methane (মিথেন)",
		geometry: "Tetrahedral",
		hybridization: "sp3",
		bondAngle: "109.5°",
		centerColor: 3900150,
		atomColor: 15000807,
		bonds: [
			[
				0,
				1.8,
				0
			],
			[
				1.7,
				-.6,
				0
			],
			[
				-.85,
				-.6,
				1.47
			],
			[
				-.85,
				-.6,
				-1.47
			]
		],
		lonePairs: []
	},
	H2O: {
		formula: "H2O",
		name: "Water (পানি)",
		geometry: "Bent / V-Shaped",
		hybridization: "sp3",
		bondAngle: "104.5°",
		centerColor: 15680580,
		atomColor: 16053493,
		bonds: [[
			1.45,
			-1.1,
			0
		], [
			-1.45,
			-1.1,
			0
		]],
		lonePairs: [[
			0,
			1.05,
			1.15
		], [
			0,
			1.05,
			-1.15
		]]
	},
	NH3: {
		formula: "NH3",
		name: "Ammonia (অ্যামোনিয়া)",
		geometry: "Trigonal Pyramidal",
		hybridization: "sp3",
		bondAngle: "107°",
		centerColor: 6514417,
		atomColor: 16053493,
		bonds: [
			[
				1.65,
				-.65,
				0
			],
			[
				-.82,
				-.65,
				1.43
			],
			[
				-.82,
				-.65,
				-1.43
			]
		],
		lonePairs: [[
			0,
			1.45,
			0
		]]
	},
	CO2: {
		formula: "CO2",
		name: "Carbon Dioxide",
		geometry: "Linear",
		hybridization: "sp",
		bondAngle: "180°",
		centerColor: 5395035,
		atomColor: 15680580,
		bonds: [[
			2.05,
			0,
			0
		], [
			-2.05,
			0,
			0
		]],
		lonePairs: []
	},
	SF6: {
		formula: "SF6",
		name: "Sulfur Hexafluoride",
		geometry: "Octahedral",
		hybridization: "sp3d2",
		bondAngle: "90°",
		centerColor: 16096779,
		atomColor: 1096065,
		bonds: [
			[
				2,
				0,
				0
			],
			[
				-2,
				0,
				0
			],
			[
				0,
				2,
				0
			],
			[
				0,
				-2,
				0
			],
			[
				0,
				0,
				2
			],
			[
				0,
				0,
				-2
			]
		],
		lonePairs: []
	}
};
var _upVec = new Vector3(0, 1, 0);
var _dirVec = new Vector3();
var _midVec = new Vector3();
var _quat = new Quaternion();
var _targetCamPos = new Vector3();
var _targetLook = new Vector3(0, 1, 0);
function detectSoftwareGl() {
	const gl = document.createElement("canvas").getContext("webgl2");
	if (!gl) return true;
	const ext = gl.getExtension("WEBGL_debug_renderer_info");
	const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
	const gpu = String(gl.getParameter(param));
	gl.getExtension("WEBGL_lose_context")?.loseContext();
	return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}
function createStageGridTexture(maxAnisotropy) {
	const canvas = document.createElement("canvas");
	canvas.width = 512;
	canvas.height = 512;
	const ctx = canvas.getContext("2d");
	ctx.fillStyle = "#111420";
	ctx.fillRect(0, 0, 512, 512);
	ctx.strokeStyle = "rgba(139, 92, 246, 0.25)";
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
	ctx.strokeStyle = "rgba(34, 211, 238, 0.45)";
	ctx.lineWidth = 3;
	ctx.beginPath();
	ctx.moveTo(256, 0);
	ctx.lineTo(256, 512);
	ctx.moveTo(0, 256);
	ctx.lineTo(512, 256);
	ctx.stroke();
	const tex = new CanvasTexture(canvas);
	tex.colorSpace = SRGBColorSpace;
	tex.anisotropy = maxAnisotropy;
	return tex;
}
function createContactShadowTexture() {
	const canvas = document.createElement("canvas");
	canvas.width = 256;
	canvas.height = 256;
	const ctx = canvas.getContext("2d");
	const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 126);
	grad.addColorStop(0, "rgba(0, 0, 0, 0.65)");
	grad.addColorStop(.5, "rgba(0, 0, 0, 0.28)");
	grad.addColorStop(1, "rgba(0, 0, 0, 0)");
	ctx.fillStyle = grad;
	ctx.fillRect(0, 0, 256, 256);
	return new CanvasTexture(canvas);
}
function addLabPedestal(group, radiusTop = 1.05, pillarHeight = .36) {
	const base = new Mesh(new CylinderGeometry(radiusTop, radiusTop + .18, .14, 36), new MeshStandardMaterial({
		color: 2565930,
		roughness: .28,
		metalness: .85
	}));
	base.position.y = .07;
	base.castShadow = true;
	base.receiveShadow = true;
	group.add(base);
	const collar = new Mesh(new TorusGeometry(radiusTop * .92, .025, 12, 48), new MeshStandardMaterial({
		color: 1096065,
		roughness: .25,
		metalness: .8
	}));
	collar.rotation.x = Math.PI / 2;
	collar.position.y = .14;
	group.add(collar);
	if (pillarHeight > 0) {
		const pillar = new Mesh(new CylinderGeometry(.08, .12, pillarHeight, 20), new MeshStandardMaterial({
			color: 7434618,
			roughness: .22,
			metalness: .88
		}));
		pillar.position.y = .14 + pillarHeight * .5;
		pillar.castShadow = true;
		group.add(pillar);
	}
}
function addCylinderBetween(group, start, end, radius, mat) {
	_dirVec.subVectors(end, start);
	const length = _dirVec.length();
	if (length < .001) return;
	_midVec.addVectors(start, end).multiplyScalar(.5);
	_quat.setFromUnitVectors(_upVec, _dirVec.clone().normalize());
	const mesh = new Mesh(new CylinderGeometry(radius, radius, length, 16), mat);
	mesh.position.copy(_midVec);
	mesh.quaternion.copy(_quat);
	mesh.castShadow = true;
	group.add(mesh);
}
function addBondAssembly(group, start, end, bondMat, collarMat) {
	_dirVec.subVectors(end, start);
	const length = _dirVec.length();
	if (length < .001) return;
	_midVec.addVectors(start, end).multiplyScalar(.5);
	_quat.setFromUnitVectors(_upVec, _dirVec.clone().normalize());
	const shaft = new Mesh(new CylinderGeometry(.11, .11, length, 20), bondMat);
	shaft.position.copy(_midVec);
	shaft.quaternion.copy(_quat);
	shaft.castShadow = true;
	group.add(shaft);
	const collar = new Mesh(new CylinderGeometry(.18, .18, .22, 20), collarMat);
	collar.position.copy(start).addScaledVector(_dirVec, .26);
	collar.quaternion.copy(_quat);
	group.add(collar);
}
function createVectorArrowGroup(vec, colorHex) {
	const g = new Group();
	const len = vec.length();
	if (len < .05) return g;
	const dir = vec.clone().normalize();
	const q = new Quaternion().setFromUnitVectors(_upVec, dir);
	const shaftMat = new MeshStandardMaterial({
		color: colorHex,
		roughness: .35,
		metalness: .4
	});
	const collarMat = new MeshStandardMaterial({
		color: 15000807,
		roughness: .18,
		metalness: .9
	});
	const headLen = Math.min(.45, len * .28);
	const shaftLen = Math.max(.05, len - headLen);
	const shaft = new Mesh(new CylinderGeometry(.065, .065, shaftLen, 18), shaftMat);
	shaft.position.copy(dir).multiplyScalar(shaftLen * .5);
	shaft.quaternion.copy(q);
	shaft.castShadow = true;
	g.add(shaft);
	const collar = new Mesh(new TorusGeometry(.1, .03, 12, 24), collarMat);
	collar.position.copy(dir).multiplyScalar(shaftLen);
	collar.quaternion.copy(q);
	collar.rotateX(Math.PI / 2);
	g.add(collar);
	const cone = new Mesh(new ConeGeometry(.16, headLen, 20), shaftMat);
	cone.position.copy(dir).multiplyScalar(shaftLen + headLen * .5);
	cone.quaternion.copy(q);
	cone.castShadow = true;
	g.add(cone);
	return g;
}
function buildBiologyScene(bioKey, explodeFactor, isSoftwareGl) {
	const bioGroup = new Group();
	if (bioKey === "DNA") {
		addLabPedestal(bioGroup, 1.15, .24);
		const radius = .85 + explodeFactor * .42;
		const height = 3.6;
		const yStart = .42;
		const turns = 2;
		const strandPtsA = [];
		const strandPtsB = [];
		for (let i = 0; i <= 48; i += 1) {
			const t = i / 48;
			const angle = t * Math.PI * 2 * turns;
			const y = yStart + t * height;
			strandPtsA.push(new Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius));
			strandPtsB.push(new Vector3(Math.cos(angle + Math.PI) * radius, y, Math.sin(angle + Math.PI) * radius));
		}
		const backboneMatA = new MeshPhysicalMaterial({
			color: 440020,
			roughness: .25,
			metalness: .2,
			clearcoat: .85
		});
		const backboneMatB = new MeshPhysicalMaterial({
			color: 9133302,
			roughness: .25,
			metalness: .2,
			clearcoat: .85
		});
		const tubeA = new Mesh(new TubeGeometry(new CatmullRomCurve3(strandPtsA), 64, .085, 12, false), backboneMatA);
		tubeA.castShadow = true;
		bioGroup.add(tubeA);
		const tubeB = new Mesh(new TubeGeometry(new CatmullRomCurve3(strandPtsB), 64, .085, 12, false), backboneMatB);
		tubeB.castShadow = true;
		bioGroup.add(tubeB);
		const phosphateMat = new MeshStandardMaterial({
			color: 16053493,
			roughness: .2,
			metalness: .7
		});
		const baseMats = [
			new MeshPhysicalMaterial({
				color: 1096065,
				roughness: .3,
				clearcoat: .6
			}),
			new MeshPhysicalMaterial({
				color: 16096779,
				roughness: .3,
				clearcoat: .6
			}),
			new MeshPhysicalMaterial({
				color: 15485081,
				roughness: .3,
				clearcoat: .6
			}),
			new MeshPhysicalMaterial({
				color: 3900150,
				roughness: .3,
				clearcoat: .6
			})
		];
		const hBondMat = new MeshStandardMaterial({
			color: 15000807,
			roughness: .2,
			metalness: .85
		});
		const rungs = 13;
		for (let i = 0; i < rungs; i += 1) {
			const frac = (i + .5) / rungs;
			const angle = frac * Math.PI * 2 * turns;
			const y = yStart + frac * height;
			const pA = new Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
			const pB = new Vector3(Math.cos(angle + Math.PI) * radius, y, Math.sin(angle + Math.PI) * radius);
			const mid = new Vector3().addVectors(pA, pB).multiplyScalar(.5);
			const gapOffset = explodeFactor * .16;
			const pMidA = mid.clone().lerp(pA, gapOffset);
			const pMidB = mid.clone().lerp(pB, gapOffset);
			const pairIdx = i % 2 === 0 ? 0 : 2;
			addCylinderBetween(bioGroup, pA, pMidA, .055, baseMats[pairIdx]);
			addCylinderBetween(bioGroup, pB, pMidB, .055, baseMats[pairIdx + 1]);
			const beadA = new Mesh(new SphereGeometry(.115, 16, 12), phosphateMat);
			beadA.position.copy(pA);
			bioGroup.add(beadA);
			const beadB = new Mesh(new SphereGeometry(.115, 16, 12), phosphateMat);
			beadB.position.copy(pB);
			bioGroup.add(beadB);
			if (explodeFactor < .35) {
				const hNode = new Mesh(new SphereGeometry(.07, 12, 10), hBondMat);
				hNode.position.copy(mid);
				bioGroup.add(hNode);
			}
		}
		return bioGroup;
	}
	if (bioKey === "CELL") {
		addLabPedestal(bioGroup, 1.35, .22);
		const centerY = 1.65;
		const exp = explodeFactor;
		const outerCup = new Mesh(new SphereGeometry(1.95, 42, 24, 0, Math.PI * 2, Math.PI * .42, Math.PI * .58), new MeshPhysicalMaterial({
			color: 959977,
			roughness: .18,
			metalness: .05,
			transparent: true,
			opacity: isSoftwareGl ? .36 : .44,
			side: 2,
			depthWrite: false
		}));
		outerCup.position.y = centerY - exp * .22;
		bioGroup.add(outerCup);
		const cytoPlate = new Mesh(new CylinderGeometry(1.88, 1.84, .1, 48), new MeshStandardMaterial({
			color: 1461859,
			roughness: .55,
			metalness: .1,
			transparent: true,
			opacity: .72
		}));
		cytoPlate.position.y = 1.47 - exp * .22;
		cytoPlate.receiveShadow = true;
		bioGroup.add(cytoPlate);
		const memRim = new Mesh(new TorusGeometry(1.91, .06, 14, 60), new MeshStandardMaterial({
			color: 3718648,
			roughness: .25,
			metalness: .4
		}));
		memRim.rotation.x = Math.PI / 2;
		memRim.position.y = 2.11 - exp * .22;
		bioGroup.add(memRim);
		const nucY = 1.8299999999999998 + exp * .95;
		const nucleusShell = new Mesh(new SphereGeometry(.62, 32, 24), new MeshPhysicalMaterial({
			color: 9133302,
			roughness: .22,
			transparent: true,
			opacity: isSoftwareGl ? .45 : .52,
			clearcoat: .8,
			depthWrite: false
		}));
		nucleusShell.position.set(0, nucY, 0);
		nucleusShell.castShadow = true;
		bioGroup.add(nucleusShell);
		const nucleolus = new Mesh(new SphereGeometry(.26, 24, 18), new MeshPhysicalMaterial({
			color: 15485081,
			roughness: .2,
			clearcoat: 1
		}));
		nucleolus.position.set(0, nucY + exp * .28, 0);
		bioGroup.add(nucleolus);
		const erMat = new MeshStandardMaterial({
			color: 6514417,
			roughness: .35,
			metalness: .15
		});
		const riboMat = new MeshStandardMaterial({
			color: 16436245,
			roughness: .3
		});
		for (let rIdx = 0; rIdx < 3; rIdx += 1) {
			const erArc = new Mesh(new TorusGeometry(.84 + rIdx * .18, .055, 10, 28, Math.PI * .85), erMat);
			erArc.rotation.x = Math.PI / 2;
			erArc.rotation.z = -Math.PI * .35 + rIdx * .25;
			erArc.position.set(-.08 * exp, 1.7 + exp * .42, .1 * exp);
			bioGroup.add(erArc);
			const riboDot = new Mesh(new SphereGeometry(.04, 10, 8), riboMat);
			riboDot.position.set(Math.cos(.4 + rIdx * .7) * (.88 + rIdx * .18), 1.75 + exp * .42, Math.sin(.4 + rIdx * .7) * (.88 + rIdx * .18));
			bioGroup.add(riboDot);
		}
		const mitoMat = new MeshPhysicalMaterial({
			color: 16347926,
			roughness: .28,
			clearcoat: .7
		});
		const mitoRingMat = new MeshStandardMaterial({
			color: 16707722,
			roughness: .3
		});
		[
			[
				1.18,
				.05,
				.65,
				.4
			],
			[
				-1.15,
				.08,
				-.58,
				-.5
			],
			[
				.35,
				.02,
				-1.25,
				1.1
			]
		].forEach(([mx, my, mz, rot]) => {
			const mGroup = new Group();
			const body = new Mesh(new CapsuleGeometry(.14, .34, 8, 16), mitoMat);
			body.rotation.z = Math.PI / 2;
			mGroup.add(body);
			const ridge = new Mesh(new TorusGeometry(.145, .02, 8, 20), mitoRingMat);
			ridge.rotation.y = Math.PI / 2;
			mGroup.add(ridge);
			mGroup.position.set(mx * (1 + exp * .35), centerY + my + exp * .55, mz * (1 + exp * .35));
			mGroup.rotation.y = rot;
			bioGroup.add(mGroup);
		});
		const golgiMat = new MeshStandardMaterial({
			color: 1096065,
			roughness: .32
		});
		for (let gIdx = 0; gIdx < 4; gIdx += 1) {
			const cis = new Mesh(new TorusGeometry(.48 + gIdx * .09, .04, 10, 22, Math.PI * .75), golgiMat);
			cis.rotation.x = Math.PI / 2;
			cis.rotation.z = Math.PI * .65;
			cis.position.set(-.95 * (1 + exp * .3), 1.67 + gIdx * .05 + exp * .45, .82 * (1 + exp * .3));
			bioGroup.add(cis);
		}
		const centMat = new MeshStandardMaterial({
			color: 2282478,
			roughness: .3,
			metalness: .4
		});
		const c1 = new Mesh(new CylinderGeometry(.06, .06, .26, 9), centMat);
		c1.position.set(.95 * (1 + exp * .25), 1.8099999999999998 + exp * .6, -.45);
		bioGroup.add(c1);
		const c2 = new Mesh(new CylinderGeometry(.06, .06, .26, 9), centMat);
		c2.rotation.z = Math.PI / 2;
		c2.position.set(1.02 * (1 + exp * .25), 1.75 + exp * .6, -.35);
		bioGroup.add(c2);
		return bioGroup;
	}
	if (bioKey === "MITO") {
		addLabPedestal(bioGroup, 1.35, .35);
		const baseY = 1.45;
		const exp = explodeFactor;
		const outerShell = new Mesh(new CylinderGeometry(.92, .92, 2.75, 32, 1, false, Math.PI * .35, Math.PI * 1.3), new MeshPhysicalMaterial({
			color: 15357964,
			roughness: .3,
			clearcoat: .85,
			side: 2
		}));
		outerShell.rotation.z = Math.PI / 2;
		outerShell.position.y = baseY - exp * .42;
		outerShell.castShadow = true;
		bioGroup.add(outerShell);
		const matrixFloor = new Mesh(new BoxGeometry(2.55, .14, 1.42), new MeshStandardMaterial({
			color: 16096779,
			roughness: .5,
			metalness: .08
		}));
		matrixFloor.position.y = 1.27 + exp * .08;
		bioGroup.add(matrixFloor);
		const cristaePts = [];
		const folds = 9;
		for (let i = 0; i <= 36; i += 1) {
			const t = i / 36;
			const x = -1.18 + t * 2.36;
			const z = Math.sin(t * Math.PI * folds) * .56;
			cristaePts.push(new Vector3(x, 1.53 + exp * .52, z));
		}
		const cristaeTube = new Mesh(new TubeGeometry(new CatmullRomCurve3(cristaePts), 110, .07, 10, false), new MeshPhysicalMaterial({
			color: 16707722,
			roughness: .25,
			clearcoat: .5
		}));
		cristaeTube.castShadow = true;
		bioGroup.add(cristaeTube);
		const dnaMat = new MeshStandardMaterial({
			color: 440020,
			roughness: .2,
			metalness: .5
		});
		const atpMat = new MeshStandardMaterial({
			color: 1096065,
			roughness: .25,
			metalness: .3
		});
		[-.65, .55].forEach((dx, idx) => {
			const loop = new Mesh(new TorusGeometry(.18, .032, 10, 28), dnaMat);
			loop.rotation.x = Math.PI / 2;
			loop.position.set(dx, 1.73 + exp * 1.05, idx === 0 ? .12 : -.15);
			bioGroup.add(loop);
		});
		for (let a = 0; a < 8; a += 1) {
			const atp = new Mesh(new SphereGeometry(.055, 12, 10), atpMat);
			atp.position.set(-.95 + a * .27, 1.65 + exp * .78, (a % 2 === 0 ? 1 : -1) * .42);
			bioGroup.add(atp);
		}
		return bioGroup;
	}
	if (bioKey === "PHAGE") {
		const exp = explodeFactor;
		const capsidMat = new MeshPhysicalMaterial({
			color: 1096065,
			roughness: .25,
			metalness: .35,
			clearcoat: .9,
			flatShading: true
		});
		const metalMat = new MeshStandardMaterial({
			color: 10592682,
			roughness: .22,
			metalness: .85
		});
		const sheathMat = new MeshStandardMaterial({
			color: 6514417,
			roughness: .3,
			metalness: .45
		});
		const legMat = new MeshStandardMaterial({
			color: 2282478,
			roughness: .28,
			metalness: .55
		});
		const baseplateY = .88;
		for (let i = 0; i < 6; i += 1) {
			const angle = i / 6 * Math.PI * 2;
			const hip = new Vector3(Math.cos(angle) * .34, baseplateY, Math.sin(angle) * .34);
			const knee = new Vector3(Math.cos(angle) * (.95 + exp * .18), 1.15 + exp * .18, Math.sin(angle) * (.95 + exp * .18));
			const foot = new Vector3(Math.cos(angle) * 1.48, .04, Math.sin(angle) * 1.48);
			addCylinderBetween(bioGroup, hip, knee, .035, legMat);
			addCylinderBetween(bioGroup, knee, foot, .03, legMat);
			const footPad = new Mesh(new CylinderGeometry(.06, .08, .04, 12), metalMat);
			footPad.position.set(foot.x, .02, foot.z);
			bioGroup.add(footPad);
		}
		const baseplate = new Mesh(new CylinderGeometry(.42, .45, .12, 6), metalMat);
		baseplate.position.y = baseplateY;
		baseplate.castShadow = true;
		bioGroup.add(baseplate);
		const innerCore = new Mesh(new CylinderGeometry(.08, .08, 1.45, 16), metalMat);
		innerCore.position.y = 1.6;
		bioGroup.add(innerCore);
		for (let r = 0; r < 8; r += 1) {
			const ring = new Mesh(new TorusGeometry(.18, .048, 10, 22), sheathMat);
			ring.rotation.x = Math.PI / 2;
			ring.position.y = 1.06 + r * (.145 + exp * .05);
			bioGroup.add(ring);
		}
		const neckY = 2.3 + exp * .45;
		const collar = new Mesh(new CylinderGeometry(.24, .24, .1, 20), metalMat);
		collar.position.y = neckY;
		bioGroup.add(collar);
		const dnaCoil = new Mesh(new TorusKnotGeometry(.24, .038, 48, 8, 2, 3), new MeshStandardMaterial({
			color: 16007006,
			roughness: .3
		}));
		dnaCoil.position.y = neckY + .62 + exp * .35;
		bioGroup.add(dnaCoil);
		const head = new Mesh(new IcosahedronGeometry(.72, 0), capsidMat);
		head.scale.set(.95, 1.18, .95);
		head.position.y = neckY + .78 + exp * .82;
		head.castShadow = true;
		bioGroup.add(head);
		return bioGroup;
	}
	addLabPedestal(bioGroup, 1.15, .32);
	const neuronY = 1.45;
	const exp = explodeFactor;
	const somaX = -1.6;
	const soma = new Mesh(new SphereGeometry(.58, 28, 22), new MeshPhysicalMaterial({
		color: 440020,
		roughness: .25,
		transparent: true,
		opacity: isSoftwareGl ? .5 : .68,
		clearcoat: .7
	}));
	soma.position.set(somaX, neuronY + exp * .2, 0);
	soma.castShadow = true;
	bioGroup.add(soma);
	const nNucleus = new Mesh(new SphereGeometry(.24, 20, 16), new MeshStandardMaterial({
		color: 9133302,
		roughness: .25
	}));
	nNucleus.position.set(somaX, 1.5699999999999998 + exp * .65, 0);
	bioGroup.add(nNucleus);
	const dendriteMat = new MeshStandardMaterial({
		color: 3718648,
		roughness: .3
	});
	[
		[
			-.95,
			.65,
			.4
		],
		[
			-1.05,
			-.35,
			.62
		],
		[
			-.85,
			.55,
			-.58
		],
		[
			-.95,
			-.45,
			-.52
		],
		[
			-.45,
			.95,
			.15
		]
	].forEach(([dx, dy, dz]) => {
		const p0 = new Vector3(somaX, neuronY + exp * .2, 0);
		const p1 = new Vector3(somaX + dx, neuronY + dy + exp * .2, dz);
		addCylinderBetween(bioGroup, p0, p1, .045, dendriteMat);
		const tip = new Mesh(new SphereGeometry(.055, 10, 8), dendriteMat);
		tip.position.copy(p1);
		bioGroup.add(tip);
	});
	const axonStart = new Vector3(-1.1500000000000001, neuronY, 0);
	const axonEnd = new Vector3(2.35, neuronY, 0);
	addCylinderBetween(bioGroup, axonStart, axonEnd, .075, new MeshStandardMaterial({
		color: 15000807,
		roughness: .25
	}));
	const myelinMat = new MeshPhysicalMaterial({
		color: 16096779,
		roughness: .25,
		clearcoat: .85
	});
	for (let m = 0; m < 4; m += 1) {
		const seg = new Mesh(new CapsuleGeometry(.18, .36, 8, 18), myelinMat);
		seg.rotation.z = Math.PI / 2;
		seg.position.set(-.7 + m * .82, neuronY + exp * .38, 0);
		seg.castShadow = true;
		bioGroup.add(seg);
	}
	const termMat = new MeshStandardMaterial({
		color: 1096065,
		roughness: .3
	});
	[
		[
			.7,
			.48,
			.35
		],
		[
			.78,
			-.35,
			.45
		],
		[
			.72,
			.25,
			-.45
		],
		[
			.68,
			-.48,
			-.32
		]
	].forEach(([tx, ty, tz]) => {
		const tip = new Vector3(2.35 + tx, neuronY + ty, tz);
		addCylinderBetween(bioGroup, axonEnd, tip, .04, termMat);
		const bouton = new Mesh(new SphereGeometry(.11, 14, 12), termMat);
		bouton.position.copy(tip);
		bioGroup.add(bouton);
	});
	return bioGroup;
}
function disposeObject3D(root) {
	root.traverse((obj) => {
		if (obj instanceof Mesh) {
			obj.geometry?.dispose();
			(Array.isArray(obj.material) ? obj.material : [obj.material]).forEach((m) => {
				if (!m) return;
				for (const val of Object.values(m)) if (val instanceof Texture) val.dispose();
				m.dispose();
			});
		}
	});
}
function ThreeLabView({ appLang = "en", initialModule = "biology", initialBioModel = "DNA" }) {
	const isBn = appLang === "bn";
	const [module, setModule] = (0, import_react.useState)(initialModule);
	const [bioModel, setBioModel] = (0, import_react.useState)(initialBioModel);
	const [moleculeKey, setMoleculeKey] = (0, import_react.useState)("CH4");
	const [explodeFactor, setExplodeFactor] = (0, import_react.useState)(0);
	const [projAngleDeg, setProjAngleDeg] = (0, import_react.useState)(45);
	const [projSpeed, setProjSpeed] = (0, import_react.useState)(14);
	const [vecAngleDeg, setVecAngleDeg] = (0, import_react.useState)(60);
	const [vecMagA, setVecMagA] = (0, import_react.useState)(2.2);
	const [vecMagB, setVecMagB] = (0, import_react.useState)(2);
	const [hudCollapsed, setHudCollapsed] = (0, import_react.useState)(false);
	const mountRef = (0, import_react.useRef)(null);
	const stateRef = (0, import_react.useRef)({
		module,
		bioModel,
		moleculeKey,
		explodeFactor,
		projAngleDeg,
		projSpeed,
		vecAngleDeg,
		vecMagA,
		vecMagB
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
	const rebuildSceneRef = (0, import_react.useRef)(null);
	const resetCameraRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (initialModule) setModule(initialModule);
	}, [initialModule]);
	(0, import_react.useEffect)(() => {
		if (initialBioModel) setBioModel(initialBioModel);
	}, [initialBioModel]);
	(0, import_react.useEffect)(() => {
		const onKey = (e) => {
			if (e.key === "h" || e.key === "H") {
				const tag = e.target?.tagName;
				if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
				setHudCollapsed((v) => !v);
			}
		};
		window.addEventListener("keydown", onKey);
		return () => window.removeEventListener("keydown", onKey);
	}, []);
	(0, import_react.useEffect)(() => {
		const container = mountRef.current;
		if (!container) return;
		const isSoftwareGl = detectSoftwareGl();
		const renderer = new WebGLRenderer({
			antialias: !isSoftwareGl,
			powerPreference: "high-performance"
		});
		renderer.outputColorSpace = SRGBColorSpace;
		renderer.toneMapping = 4;
		renderer.toneMappingExposure = 1.1;
		renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
		renderer.shadowMap.enabled = !isSoftwareGl;
		renderer.shadowMap.type = 2;
		renderer.setSize(container.clientWidth || 640, container.clientHeight || 480);
		container.appendChild(renderer.domElement);
		const scene = new Scene();
		scene.background = new Color(724244);
		scene.fog = new FogExp2(724244, .028);
		const pmremGenerator = new PMREMGenerator(renderer);
		const envRT = pmremGenerator.fromScene(new RoomEnvironment(), .04);
		scene.environment = envRT.texture;
		pmremGenerator.dispose();
		const camera = new PerspectiveCamera(46, (container.clientWidth || 640) / (container.clientHeight || 480), .1, 100);
		camera.position.set(5.4, 3.8, 6.2);
		const controls = new OrbitControls(camera, renderer.domElement);
		controls.target.set(0, 1.2, 0);
		controls.enableDamping = !isSoftwareGl;
		controls.dampingFactor = .07;
		controls.minDistance = 2.8;
		controls.maxDistance = 18;
		controls.maxPolarAngle = Math.PI * .49;
		const keyLight = new DirectionalLight(16774368, 2.3);
		keyLight.position.set(6, 9, 5);
		keyLight.castShadow = !isSoftwareGl;
		keyLight.shadow.mapSize.set(1024, 1024);
		keyLight.shadow.camera.left = -7;
		keyLight.shadow.camera.right = 7;
		keyLight.shadow.camera.top = 7;
		keyLight.shadow.camera.bottom = -7;
		keyLight.shadow.bias = -5e-4;
		keyLight.shadow.normalBias = .02;
		scene.add(keyLight);
		const hemiLight = new HemisphereLight(12113151, 1579556, .85);
		scene.add(hemiLight);
		const rimLight = new DirectionalLight(9133302, 1.15);
		rimLight.position.set(-6, 4, -5);
		scene.add(rimLight);
		const gridTex = createStageGridTexture(renderer.capabilities.getMaxAnisotropy());
		const stageDisk = new Mesh(new CylinderGeometry(6.8, 7.1, .22, 64), new MeshStandardMaterial({
			map: gridTex,
			roughness: .72,
			metalness: .25
		}));
		stageDisk.position.y = -.11;
		stageDisk.receiveShadow = true;
		scene.add(stageDisk);
		const rimRing = new Mesh(new TorusGeometry(6.82, .06, 16, 80), new MeshStandardMaterial({
			color: 7153881,
			roughness: .22,
			metalness: .85
		}));
		rimRing.rotation.x = Math.PI / 2;
		rimRing.position.y = .01;
		scene.add(rimRing);
		const contactShadowTex = createContactShadowTexture();
		const contactShadowPlane = new Mesh(new PlaneGeometry(4.4, 4.4), new MeshBasicMaterial({
			map: contactShadowTex,
			transparent: true,
			depthWrite: false,
			opacity: .55,
			polygonOffset: true,
			polygonOffsetFactor: -1,
			polygonOffsetUnits: -1
		}));
		contactShadowPlane.rotation.x = -Math.PI / 2;
		contactShadowPlane.position.y = .02;
		scene.add(contactShadowPlane);
		const labRoot = new Group();
		scene.add(labRoot);
		let projectileBall = null;
		let projParams = {
			v0: 14,
			thetaRad: Math.PI / 4,
			scale: .22
		};
		let cameraTransitionActive = false;
		controls.addEventListener("start", () => {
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
			if (s.module === "biology") {
				const bioRoot = buildBiologyScene(s.bioModel, s.explodeFactor, isSoftwareGl);
				labRoot.add(bioRoot);
			} else if (s.module === "vsepr") {
				const spec = VSEPR_MOLECULES[s.moleculeKey];
				const molGroup = new Group();
				const expScale = 1 + s.explodeFactor * .65;
				const standBase = new Mesh(new CylinderGeometry(.95, 1.15, .16, 32), new MeshStandardMaterial({
					color: 2565930,
					roughness: .25,
					metalness: .85
				}));
				standBase.position.y = .08;
				standBase.castShadow = true;
				molGroup.add(standBase);
				const standPillar = new Mesh(new CylinderGeometry(.07, .1, 1.3, 20), new MeshStandardMaterial({
					color: 7434618,
					roughness: .2,
					metalness: .9
				}));
				standPillar.position.y = .78;
				molGroup.add(standPillar);
				const centerPos = new Vector3(0, 1.9, 0);
				const centerMat = new MeshPhysicalMaterial({
					color: spec.centerColor,
					roughness: .18,
					metalness: .25,
					clearcoat: 1
				});
				const centerSphere = new Mesh(new SphereGeometry(.48, 32, 24), centerMat);
				centerSphere.position.copy(centerPos);
				centerSphere.castShadow = true;
				molGroup.add(centerSphere);
				const orbitalRing = new Mesh(new TorusGeometry(.66, .025, 14, 48), new MeshStandardMaterial({
					color: 2282478,
					roughness: .25,
					metalness: .85
				}));
				orbitalRing.position.copy(centerPos);
				orbitalRing.rotation.x = Math.PI / 2.6;
				molGroup.add(orbitalRing);
				const bondMat = new MeshStandardMaterial({
					color: 9741240,
					roughness: .3,
					metalness: .75
				});
				const collarMat = new MeshStandardMaterial({
					color: 16096779,
					roughness: .2,
					metalness: .9
				});
				const atomMat = new MeshPhysicalMaterial({
					color: spec.atomColor,
					roughness: .28,
					metalness: .08,
					clearcoat: .85
				});
				for (const [bx, by, bz] of spec.bonds) {
					const endPos = new Vector3(bx * expScale, 1.9 + by * expScale, bz * expScale);
					addBondAssembly(molGroup, centerPos, endPos, bondMat, collarMat);
					const atom = new Mesh(new SphereGeometry(.32, 28, 22), atomMat);
					atom.position.copy(endPos);
					atom.castShadow = true;
					molGroup.add(atom);
				}
				const lobeMat = new MeshPhysicalMaterial({
					color: 10980346,
					roughness: .15,
					metalness: .05,
					transparent: true,
					opacity: isSoftwareGl ? .35 : .45,
					depthWrite: false
				});
				for (const [lx, ly, lz] of spec.lonePairs) {
					const lobePos = new Vector3(lx * expScale, 1.9 + ly * expScale, lz * expScale);
					const lobe = new Mesh(new SphereGeometry(.28, 20, 16), lobeMat);
					lobe.scale.set(.85, 1.25, .85);
					lobe.position.copy(lobePos);
					molGroup.add(lobe);
				}
				labRoot.add(molGroup);
			} else if (s.module === "projectile") {
				const thetaRad = s.projAngleDeg * Math.PI / 180;
				const v0 = s.projSpeed;
				const g = 9.81;
				const maxRangeMeters = v0 * v0 * Math.sin(2 * thetaRad) / g;
				const scale = Math.min(.28, 8.2 / Math.max(8, maxRangeMeters));
				projParams = {
					v0,
					thetaRad,
					scale
				};
				const cannonGroup = new Group();
				const originX = -4.2;
				const carriageBase = new Mesh(new BoxGeometry(.95, .22, .8), new MeshStandardMaterial({
					color: 2565930,
					roughness: .65,
					metalness: .35
				}));
				carriageBase.position.set(originX, .11, 0);
				carriageBase.castShadow = true;
				cannonGroup.add(carriageBase);
				const wheelGeo = new CylinderGeometry(.22, .22, .1, 24);
				const wheelMat = new MeshStandardMaterial({
					color: 16096779,
					roughness: .22,
					metalness: .9
				});
				[-.44, .44].forEach((wz) => {
					const wheel = new Mesh(wheelGeo, wheelMat);
					wheel.rotation.x = Math.PI / 2;
					wheel.position.set(originX, .22, wz);
					cannonGroup.add(wheel);
				});
				const barrel = new Mesh(new CylinderGeometry(.12, .17, 1.05, 24), new MeshStandardMaterial({
					color: 6514417,
					roughness: .25,
					metalness: .82
				}));
				barrel.position.set(originX + Math.cos(thetaRad) * .45, .32 + Math.sin(thetaRad) * .45, 0);
				barrel.rotation.z = thetaRad - Math.PI / 2;
				barrel.castShadow = true;
				cannonGroup.add(barrel);
				const totalTime = 2 * v0 * Math.sin(thetaRad) / g;
				const pts = [];
				const segments = 40;
				for (let i = 0; i <= segments; i++) {
					const t = i / segments * totalTime;
					const x = originX + v0 * Math.cos(thetaRad) * t * scale;
					const y = .25 + (v0 * Math.sin(thetaRad) * t - .5 * g * t * t) * scale;
					pts.push(new Vector3(x, Math.max(.05, y), 0));
				}
				const curve = new CatmullRomCurve3(pts);
				const arcMesh = new Mesh(new TubeGeometry(curve, 48, .045, 10, false), new MeshStandardMaterial({
					color: 2282478,
					roughness: .35,
					metalness: .3
				}));
				cannonGroup.add(arcMesh);
				const landX = originX + maxRangeMeters * scale;
				const targetPad = new Mesh(new CylinderGeometry(.45, .48, .06, 28), new MeshStandardMaterial({
					color: 1096065,
					roughness: .45,
					metalness: .2
				}));
				targetPad.position.set(landX, .03, 0);
				cannonGroup.add(targetPad);
				projectileBall = new Group();
				const coreBall = new Mesh(new SphereGeometry(.22, 24, 18), new MeshPhysicalMaterial({
					color: 16096779,
					roughness: .2,
					metalness: .8,
					clearcoat: 1
				}));
				coreBall.castShadow = true;
				projectileBall.add(coreBall);
				const tracerRing = new Mesh(new TorusGeometry(.3, .025, 10, 24), new MeshStandardMaterial({
					color: 16053493,
					roughness: .4
				}));
				projectileBall.add(tracerRing);
				cannonGroup.add(projectileBall);
				labRoot.add(cannonGroup);
			} else {
				const thetaRad = s.vecAngleDeg * Math.PI / 180;
				const vA = new Vector3(s.vecMagA, .25, 0);
				const vB = new Vector3(s.vecMagB * Math.cos(thetaRad), .25, -s.vecMagB * Math.sin(thetaRad));
				const vCross = new Vector3().crossVectors(vA, vB);
				if (vCross.length() > 3.8) vCross.setLength(3.8);
				const originHub = new Mesh(new SphereGeometry(.2, 24, 18), new MeshStandardMaterial({
					color: 16053493,
					roughness: .2,
					metalness: .85
				}));
				originHub.position.set(0, .25, 0);
				labRoot.add(originHub);
				const arrowA = createVectorArrowGroup(vA, 3900150);
				arrowA.position.set(0, .25, 0);
				labRoot.add(arrowA);
				const arrowB = createVectorArrowGroup(vB, 1096065);
				arrowB.position.set(0, .25, 0);
				labRoot.add(arrowB);
				const arrowC = createVectorArrowGroup(vCross, 15485081);
				arrowC.position.set(0, .25, 0);
				labRoot.add(arrowC);
				const geom = new BufferGeometry();
				const p0 = new Vector3(0, .25, 0);
				const p1 = vA.clone().setY(.25);
				const p2 = vA.clone().add(vB).setY(.25);
				const p3 = vB.clone().setY(.25);
				const positions = new Float32Array([
					p0.x,
					p0.y,
					p0.z,
					p1.x,
					p1.y,
					p1.z,
					p2.x,
					p2.y,
					p2.z,
					p0.x,
					p0.y,
					p0.z,
					p2.x,
					p2.y,
					p2.z,
					p3.x,
					p3.y,
					p3.z
				]);
				geom.setAttribute("position", new BufferAttribute(positions, 3));
				geom.computeVertexNormals();
				const areaMesh = new Mesh(geom, new MeshPhysicalMaterial({
					color: 9133302,
					transparent: true,
					opacity: .35,
					roughness: .3,
					side: 2,
					depthWrite: false
				}));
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
		if (!isSoftwareGl) renderer.compile(scene, camera);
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
		const clock = new Clock();
		let elapsedTotal = 0;
		function afterDraw(cb) {
			const gl = renderer.getContext();
			const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
			gl.flush();
			const poll = () => {
				if (disposed) {
					if (sync) gl.deleteSync(sync);
					return;
				}
				if ((sync && gl.getSyncParameter(sync, gl.SYNC_STATUS)) === gl.UNSIGNALED) frameId = window.setTimeout(poll, 5);
				else {
					if (sync) gl.deleteSync(sync);
					frameId = window.setTimeout(cb, 80);
				}
			};
			frameId = window.setTimeout(poll, 5);
		}
		function tick() {
			if (disposed) return;
			const dt = Math.min(.05, clock.getDelta());
			elapsedTotal += dt;
			if (cameraTransitionActive) {
				camera.position.x = MathUtils.damp(camera.position.x, _targetCamPos.x, 5, dt);
				camera.position.y = MathUtils.damp(camera.position.y, _targetCamPos.y, 5, dt);
				camera.position.z = MathUtils.damp(camera.position.z, _targetCamPos.z, 5, dt);
				controls.target.x = MathUtils.damp(controls.target.x, _targetLook.x, 5, dt);
				controls.target.y = MathUtils.damp(controls.target.y, _targetLook.y, 5, dt);
				controls.target.z = MathUtils.damp(controls.target.z, _targetLook.z, 5, dt);
				if (camera.position.distanceTo(_targetCamPos) < .05) cameraTransitionActive = false;
			}
			if (stateRef.current.module === "vsepr" || stateRef.current.module === "biology") labRoot.rotation.y += dt * (stateRef.current.module === "biology" ? .2 : .25);
			else labRoot.rotation.y = 0;
			if (stateRef.current.module === "projectile" && projectileBall) {
				const g = 9.81;
				const { v0, thetaRad, scale } = projParams;
				const totalTime = Math.max(.4, 2 * v0 * Math.sin(thetaRad) / g);
				const t = elapsedTotal * .85 % totalTime;
				const x = -4.2 + v0 * Math.cos(thetaRad) * t * scale;
				const y = .25 + (v0 * Math.sin(thetaRad) * t - .5 * g * t * t) * scale;
				projectileBall.position.set(x, Math.max(.22, y), 0);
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
			if (renderer.domElement.parentNode === container) container.removeChild(renderer.domElement);
		};
	}, []);
	(0, import_react.useEffect)(() => {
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
		vecMagB
	]);
	const projTelemetry = (0, import_react.useMemo)(() => {
		const rad = projAngleDeg * Math.PI / 180;
		const g = 9.81;
		const T = 2 * projSpeed * Math.sin(rad) / g;
		const H = projSpeed * projSpeed * Math.sin(rad) ** 2 / (2 * g);
		const R = projSpeed * projSpeed * Math.sin(2 * rad) / g;
		return {
			T: T.toFixed(2),
			H: H.toFixed(2),
			R: R.toFixed(2)
		};
	}, [projAngleDeg, projSpeed]);
	const vecArea = (0, import_react.useMemo)(() => (vecMagA * vecMagB * Math.sin(vecAngleDeg * Math.PI / 180)).toFixed(2), [
		vecMagA,
		vecMagB,
		vecAngleDeg
	]);
	const activeSpec = VSEPR_MOLECULES[moleculeKey];
	const activeBio = BIO_MODELS[bioModel];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "p-4 sm:p-6 space-y-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-xl font-bold tracking-tight",
				children: isBn ? "ইন্টারঅ্যাক্টিভ 3D HSC বিজ্ঞান ও জীববিজ্ঞান ল্যাব" : "Interactive 3D HSC Biology & Science Lab"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-zinc-500 dark:text-zinc-400 mt-0.5",
				children: isBn ? "ঘোরাতে ড্র্যাগ করুন, জুম করতে স্ক্রল করুন। জীববিজ্ঞান অঙ্গাণু, রসায়ন VSEPR, প্রাস ও ভেক্টর 3D-তে পর্যবেক্ষণ করুন।" : "Drag to orbit, scroll to zoom. Inspect 3D Biology organelles, VSEPR geometry, projectile kinematics & vector cross-products."
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: [
					{
						id: "biology",
						label: isBn ? "জীববিজ্ঞান 3D" : "Biology 3D",
						icon: Dna
					},
					{
						id: "vsepr",
						label: isBn ? "রসায়ন VSEPR" : "Chemistry VSEPR",
						icon: Atom
					},
					{
						id: "projectile",
						label: isBn ? "পদার্থ প্রাস" : "Physics Projectile",
						icon: Rocket
					},
					{
						id: "vectors",
						label: isBn ? "3D ভেক্টর" : "3D Vectors (A x B)",
						icon: Compass
					}
				].map((m) => {
					const Icon = m.icon;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setModule(m.id),
						className: `inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${module === m.id ? "bg-violet-600 text-white" : "border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900"}`,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-3.5 w-3.5" }), m.label]
					}, m.id);
				})
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative w-full h-[540px] sm:h-[600px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-[#0b0d14]",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					ref: mountRef,
					className: "w-full h-full"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: { backgroundColor: "rgba(15, 17, 26, 0.94)" },
					className: "absolute top-3 left-3 max-w-sm rounded-xl border border-zinc-700/80 px-3.5 py-2.5 text-xs text-zinc-100 pointer-events-none",
					children: [
						module === "biology" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display font-bold text-emerald-300",
								children: isBn ? activeBio.titleBn : activeBio.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[11px] text-zinc-300 mt-0.5",
								children: isBn ? activeBio.subtitleBn : activeBio.subtitle
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-[10px] text-cyan-300 mt-1",
								children: isBn ? activeBio.partsBn : activeBio.parts
							})
						] }),
						module === "vsepr" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-display font-bold text-violet-300",
							children: [
								activeSpec.formula,
								" — ",
								activeSpec.name
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-[11px] text-zinc-300 mt-0.5",
							children: [
								activeSpec.geometry,
								" · ",
								activeSpec.hybridization,
								" · Angle ",
								activeSpec.bondAngle
							]
						})] }),
						module === "projectile" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display font-bold text-cyan-300",
							children: isBn ? `প্রাস টেলিমেট্রি (v₀=${projSpeed} m/s, ${projAngleDeg}°)` : `Projectile Telemetry (v0=${projSpeed} m/s, ${projAngleDeg}°)`
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-[11px] text-zinc-300 mt-0.5",
							children: [
								"T=",
								projTelemetry.T,
								"s · H_max=",
								projTelemetry.H,
								"m · R=",
								projTelemetry.R,
								"m"
							]
						})] }),
						module === "vectors" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display font-bold text-pink-300",
							children: isBn ? "ভেক্টর ক্রস গুণন: A × B" : "Vector Cross Product: A × B"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-[11px] text-zinc-300 mt-0.5",
							children: [
								"|A|=",
								vecMagA.toFixed(1),
								" · |B|=",
								vecMagB.toFixed(1),
								" · |A×B| = Area = ",
								vecArea
							]
						})] })
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => resetCameraRef.current?.(),
					style: { backgroundColor: "rgba(15, 17, 26, 0.94)" },
					className: "absolute top-3 right-3 inline-flex items-center gap-1 rounded-xl border border-zinc-700/80 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:text-white",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "h-3.5 w-3.5" }), isBn ? "রিসেট ভিউ" : "Reset View"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "absolute bottom-3 left-1/2 -translate-x-1/2 w-[94%] max-w-3xl flex flex-col items-center",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						onClick: () => setHudCollapsed((v) => !v),
						style: { backgroundColor: "rgba(15, 17, 26, 0.94)" },
						className: "inline-flex items-center gap-1.5 rounded-t-xl border border-b-0 border-zinc-700/80 px-3.5 py-1 text-[11px] font-semibold text-zinc-300 hover:text-white",
						children: [hudCollapsed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { className: "h-3.5 w-3.5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-3.5 w-3.5" }), hudCollapsed ? isBn ? "কন্ট্রোল দেখান (H)" : "Show Controls (H)" : isBn ? "কন্ট্রোল লুকান (H)" : "Hide Controls (H)"]
					}), !hudCollapsed && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: { backgroundColor: "rgba(15, 17, 26, 0.94)" },
						className: "w-full rounded-2xl border border-zinc-700/80 p-3.5 text-xs text-zinc-100 shadow-xl",
						children: [
							module === "biology" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5",
									children: [
										{
											key: "DNA",
											label: isBn ? "DNA হেলিক্স" : "DNA Helix"
										},
										{
											key: "CELL",
											label: isBn ? "প্রাণিকোষ" : "Animal Cell"
										},
										{
											key: "MITO",
											label: isBn ? "মাইটোকন্ড্রিয়া" : "Mitochondria"
										},
										{
											key: "PHAGE",
											label: isBn ? "T4 ভাইরাস" : "T4 Phage"
										},
										{
											key: "NEURON",
											label: isBn ? "নিউরন" : "Motor Neuron"
										}
									].map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setBioModel(item.key),
										className: `rounded-lg px-3 py-1.5 font-semibold transition-colors whitespace-nowrap ${bioModel === item.key ? "bg-emerald-600 text-white" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"}`,
										children: item.label
									}, item.key))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 min-w-[200px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400 whitespace-nowrap",
										children: isBn ? "কাটঅ্যাওয়ে / এক্সপ্লোড" : "Explode Cutaway"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 0,
										max: 1,
										step: .05,
										value: explodeFactor,
										onChange: (e) => setExplodeFactor(Number(e.target.value)),
										className: "flex-1 accent-emerald-500"
									})]
								})]
							}),
							module === "vsepr" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex flex-wrap items-center justify-between gap-3",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "flex flex-wrap gap-1.5",
									children: Object.keys(VSEPR_MOLECULES).map((key) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										onClick: () => setMoleculeKey(key),
										className: `rounded-lg px-3 py-1.5 font-mono font-bold transition-colors ${moleculeKey === key ? "bg-violet-600 text-white" : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"}`,
										children: key
									}, key))
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2 min-w-[200px]",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400",
										children: isBn ? "বন্ধন প্রসারণ" : "Bond Explode"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 0,
										max: 1,
										step: .05,
										value: explodeFactor,
										onChange: (e) => setExplodeFactor(Number(e.target.value)),
										className: "flex-1 accent-violet-500"
									})]
								})]
							}),
							module === "projectile" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400 w-28 shrink-0",
										children: isBn ? `কোণ: ${projAngleDeg}°` : `Angle: ${projAngleDeg}°`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 15,
										max: 80,
										step: 1,
										value: projAngleDeg,
										onChange: (e) => setProjAngleDeg(Number(e.target.value)),
										className: "flex-1 accent-cyan-400"
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex items-center gap-2.5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-zinc-400 w-28 shrink-0",
										children: isBn ? `বেগ: ${projSpeed} m/s` : `Velocity: ${projSpeed} m/s`
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "range",
										min: 8,
										max: 25,
										step: 1,
										value: projSpeed,
										onChange: (e) => setProjSpeed(Number(e.target.value)),
										className: "flex-1 accent-amber-400"
									})]
								})]
							}),
							module === "vectors" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-3 gap-3",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-blue-400 font-mono shrink-0",
											children: ["|A| ", vecMagA.toFixed(1)]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "range",
											min: 1,
											max: 3.5,
											step: .1,
											value: vecMagA,
											onChange: (e) => setVecMagA(Number(e.target.value)),
											className: "flex-1 accent-blue-500"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-emerald-400 font-mono shrink-0",
											children: ["|B| ", vecMagB.toFixed(1)]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "range",
											min: 1,
											max: 3.5,
											step: .1,
											value: vecMagB,
											onChange: (e) => setVecMagB(Number(e.target.value)),
											className: "flex-1 accent-emerald-500"
										})]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "text-violet-300 font-mono shrink-0",
											children: [
												"Angle ",
												vecAngleDeg,
												"°"
											]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "range",
											min: 15,
											max: 165,
											step: 5,
											value: vecAngleDeg,
											onChange: (e) => setVecAngleDeg(Number(e.target.value)),
											className: "flex-1 accent-violet-500"
										})]
									})
								]
							})
						]
					})]
				})
			]
		})]
	});
}
export { ThreeLabView };
