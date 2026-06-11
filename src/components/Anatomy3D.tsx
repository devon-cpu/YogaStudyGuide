import React, { useEffect, useRef, useState, useCallback } from 'react';
import { RotateCcw, Eye, EyeOff, ChevronDown, ChevronUp, Tag, Tags, ChevronLeft, ChevronRight, Bone, Maximize2 } from 'lucide-react';
import { HipAnatomy } from './HipAnatomy';
import { BONES, MUSCLES, ORGANS, CIRCULATORY, FASCIA, CHAKRAS, AnatomyPart, ChakraInfo } from '../utils/anatomyData';
import { YOGA_POSES, JointAngles, lerpJoints, easeInOutCubic } from '../utils/poseAnimations';

declare const THREE: any;

type LayerKey = 'skeletal' | 'muscular' | 'fascia' | 'circulatory' | 'organs' | 'chakras';

interface JointRefs {
  root: any; spine: any; chest: any; neck: any;
  lShoulder: any; rShoulder: any; lElbow: any; rElbow: any;
  lHip: any; rHip: any; lKnee: any; rKnee: any;
  lAnkle: any; rAnkle: any;
}

const JOINT_WORLD: Record<string, number[]> = {
  root: [0, -0.75, 0], spine: [0, -0.25, 0], chest: [0, 0.35, 0], neck: [0, 0.85, 0],
  lShoulder: [-0.38, 0.55, 0], rShoulder: [0.38, 0.55, 0], lElbow: [-0.42, 0.0, 0], rElbow: [0.42, 0.0, 0],
  lHip: [-0.15, -0.75, 0], rHip: [0.15, -0.75, 0], lKnee: [-0.15, -1.45, 0], rKnee: [0.15, -1.45, 0],
  lAnkle: [-0.15, -2.05, 0], rAnkle: [0.15, -2.05, 0],
};

function assignJoint(name: string, pos: [number, number, number]): string {
  const n = name.toLowerCase();
  if (n.includes('skull') || n.includes('brain') || n.includes('crown') || n.includes('sahasrara') || n.includes('ajna') || n.includes('third eye')) return 'neck';
  if (n.includes('cervical') || n.includes('throat') || n.includes('vishuddha') || n.includes('sternocleidomastoid') || n.includes('thyroid') || n.includes('carotid') || n.includes('jugular')) return 'neck';
  if (n.startsWith('l.') && (n.includes('deltoid') || n.includes('bicep') || n.includes('tricep') || n.includes('humerus'))) return 'lShoulder';
  if (n.startsWith('l.') && (n.includes('radius') || n.includes('ulna') || n.includes('forearm') || n.includes('brachial'))) return 'lElbow';
  if (n.startsWith('r.') && (n.includes('deltoid') || n.includes('bicep') || n.includes('tricep') || n.includes('humerus'))) return 'rShoulder';
  if (n.startsWith('r.') && (n.includes('radius') || n.includes('ulna') || n.includes('forearm') || n.includes('brachial'))) return 'rElbow';
  if (n.includes('brachial')) return pos[0] < 0 ? 'lElbow' : 'rElbow';
  if (n.includes('deltoid') || n.includes('bicep') || n.includes('tricep')) return pos[0] < 0 ? 'lShoulder' : 'rShoulder';
  if ((n.startsWith('l.') || pos[0] < -0.05) && (n.includes('quad') || n.includes('hamstring') || n.includes('femur') || n.includes('femoral') || n.includes('adductor'))) return 'lHip';
  if ((n.startsWith('r.') || pos[0] > 0.05) && (n.includes('quad') || n.includes('hamstring') || n.includes('femur') || n.includes('femoral') || n.includes('adductor'))) return 'rHip';
  if ((n.startsWith('l.') || pos[0] < -0.05) && (n.includes('calf') || n.includes('calves') || n.includes('tibia') || n.includes('fibula') || n.includes('gastro') || n.includes('soleus') || n.includes('tibial'))) return 'lKnee';
  if ((n.startsWith('r.') || pos[0] > 0.05) && (n.includes('calf') || n.includes('calves') || n.includes('tibia') || n.includes('fibula') || n.includes('gastro') || n.includes('soleus') || n.includes('tibial'))) return 'rKnee';
  if (n.includes('foot') || n.includes('ankle') || n.includes('heel') || n.includes('toe')) return pos[0] < 0 ? 'lAnkle' : 'rAnkle';
  if (n.includes('glute') || n.includes('piriformis') || n.includes('pelvis') || n.includes('sacr') || n.includes('coccyx') || n.includes('bladder')) return 'root';
  if (n.includes('root chakra') || n.includes('muladhara') || n.includes('sacral') || n.includes('svadhisthana')) return 'root';
  if (n.includes('pector') || n.includes('lung') || n.includes('heart') || n.includes('rib') || n.includes('scapula') || n.includes('clavicle') || n.includes('trap') || n.includes('serrat') || n.includes('pulmonary') || n.includes('anahata') || n.includes('heart chakra')) return 'chest';
  if (n.includes('thoracic') || n.includes('sternum') || n.includes('lat ') || n.includes('latissimus')) return 'chest';
  if (n.includes('abdomin') || n.includes('oblique') || n.includes('transverse') || n.includes('rectus') || n.includes('psoas') || n.includes('erector') || n.includes('lumbar') || n.includes('manipura') || n.includes('solar') || n.includes('navel')) return 'spine';
  if (n.includes('liver') || n.includes('stomach') || n.includes('kidney') || n.includes('spleen') || n.includes('pancreas') || n.includes('diaphragm') || n.includes('intestine') || n.includes('aorta') || n.includes('vena cava')) return 'spine';
  if (n.includes('vishuddha') || n.includes('throat')) return 'neck';
  if (pos[1] > 0.7) return 'neck';
  if (pos[1] > 0.1) return 'chest';
  if (pos[1] > -0.5) return 'spine';
  if (pos[1] > -0.9) return 'root';
  if (pos[1] > -1.5) return pos[0] < 0 ? 'lHip' : 'rHip';
  if (pos[1] > -2.0) return pos[0] < 0 ? 'lKnee' : 'rKnee';
  return pos[0] < 0 ? 'lAnkle' : 'rAnkle';
}

function toLocal(pos: [number, number, number], jointName: string): [number, number, number] {
  const wp = JOINT_WORLD[jointName] || [0, 0, 0];
  return [pos[0] - wp[0], pos[1] - wp[1], pos[2] - wp[2]];
}

export const Anatomy3D: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<any>(null);
  const rendererRef = useRef<any>(null);
  const cameraRef = useRef<any>(null);
  const animFrameRef = useRef<number>(0);
  const meshGroupsRef = useRef<Record<string, any[]>>({});
  const labelSpritesRef = useRef<any[]>([]);
  const jointRefsRef = useRef<JointRefs | null>(null);
  const skinMeshesRef = useRef<any[]>([]);
  const poseAnimRef = useRef<{ from: JointAngles; to: JointAngles; progress: number; active: boolean }>({ from: {}, to: {}, progress: 1, active: false });

  const [layers, setLayers] = useState<Record<LayerKey, boolean>>({ skeletal: true, muscular: false, fascia: false, circulatory: false, organs: false, chakras: true });
  const [labelLayers, setLabelLayers] = useState<Record<LayerKey, boolean>>({ skeletal: true, muscular: true, fascia: true, circulatory: true, organs: true, chakras: true });
  const [showSkin, setShowSkin] = useState(true);
  const [selectedPart, setSelectedPart] = useState<(AnatomyPart & { layerName?: string }) | (ChakraInfo & { layerName?: string }) | null>(null);
  const [infoOpen, setInfoOpen] = useState(true);
  const [currentPoseIdx, setCurrentPoseIdx] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [threeLoaded, setThreeLoaded] = useState(false);
  const [showHipPanel, setShowHipPanel] = useState(false);
  const [activePlane, setActivePlane] = useState<'sagittal' | 'coronal' | 'transverse' | null>(null);

  const orbitRef = useRef({ rotY: 0, rotX: 0.1, zoom: 7 });
  const planeGroupRef = useRef<any>(null);

  useEffect(() => {
    if ((window as any).THREE) { setThreeLoaded(true); return; }
    const s = document.createElement('script');
    s.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    s.onload = () => setThreeLoaded(true);
    document.head.appendChild(s);
  }, []);

  const createLabel = useCallback((text: string, position: number[], color: string, fontSize = 22) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    canvas.width = 512; canvas.height = 64;
    ctx.clearRect(0, 0, 512, 64);
    ctx.font = `bold ${fontSize}px Arial`;
    const tw = ctx.measureText(text).width;
    const pw = Math.min(tw + 24, 500);
    const px = (512 - pw) / 2;
    ctx.fillStyle = 'rgba(0,0,0,0.75)';
    ctx.beginPath();
    if (ctx.roundRect) {
      ctx.roundRect(px, 8, pw, 44, 8);
    } else {
      ctx.rect(px, 8, pw, 44);
    }
    ctx.fill();
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 32);
    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(mat);
    sprite.position.set(position[0], position[1], position[2]);
    sprite.scale.set(1.8, 0.22, 1);
    sprite.renderOrder = 999;
    return sprite;
  }, [threeLoaded]);

  const applyJointAngles = useCallback((joints: JointRefs, a: JointAngles) => {
    joints.root.position.y = -0.75 + (a.rootY || 0);
    joints.root.rotation.y = a.rootRotY || 0;
    joints.spine.rotation.set(a.spineRotX || 0, a.spineRotY || 0, a.spineRotZ || 0);
    joints.chest.rotation.set(a.chestRotX || 0, 0, a.chestRotZ || 0);
    joints.neck.rotation.x = a.neckRotX || 0;
    joints.lShoulder.rotation.set(a.lShoulderRotX || 0, a.lShoulderRotY || 0, a.lShoulderRotZ || 0);
    joints.rShoulder.rotation.set(a.rShoulderRotX || 0, a.rShoulderRotY || 0, a.rShoulderRotZ || 0);
    joints.lElbow.rotation.x = a.lElbowRotX || 0;
    joints.rElbow.rotation.x = a.rElbowRotX || 0;
    joints.lHip.rotation.set(a.lHipRotX || 0, 0, a.lHipRotZ || 0);
    joints.rHip.rotation.set(a.rHipRotX || 0, 0, a.rHipRotZ || 0);
    joints.lKnee.rotation.x = a.lKneeRotX || 0;
    joints.rKnee.rotation.x = a.rKneeRotX || 0;
    joints.lAnkle.rotation.x = a.lAnkleRotX || 0;
    joints.rAnkle.rotation.x = a.rAnkleRotX || 0;
  }, []);

  useEffect(() => {
    if (!threeLoaded || !mountRef.current) return;
    const w = mountRef.current.clientWidth;
    const h = mountRef.current.clientHeight;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0e14);
    scene.fog = new THREE.FogExp2(0x0a0e14, 0.025);
    sceneRef.current = scene;
    const camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 100);
    camera.position.set(0, 0.5, 7);
    camera.lookAt(0, 0, 0);
    cameraRef.current = camera;
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    scene.add(new THREE.AmbientLight(0x404060, 0.4));
    const key = new THREE.DirectionalLight(0xfff5e6, 1.2);
    key.position.set(5, 8, 5); key.castShadow = true;
    scene.add(key);
    scene.add(new THREE.DirectionalLight(0x6688cc, 0.4).translateX(-4).translateY(4).translateZ(-3));
    scene.add(new THREE.DirectionalLight(0xff8866, 0.3).translateZ(-6).translateY(3));

    const groundGeo = new THREE.CircleGeometry(5, 64);
    const ground = new THREE.Mesh(groundGeo, new THREE.MeshStandardMaterial({ color: 0x141820, roughness: 0.9 }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = -2.2; ground.receiveShadow = true;
    scene.add(ground);
    const grid = new THREE.GridHelper(10, 16, 0x1a2030, 0x1a2030);
    grid.position.y = -2.19;
    scene.add(grid);

    const joints: JointRefs = {
      root: new THREE.Group(), spine: new THREE.Group(), chest: new THREE.Group(), neck: new THREE.Group(),
      lShoulder: new THREE.Group(), rShoulder: new THREE.Group(), lElbow: new THREE.Group(), rElbow: new THREE.Group(),
      lHip: new THREE.Group(), rHip: new THREE.Group(), lKnee: new THREE.Group(), rKnee: new THREE.Group(),
      lAnkle: new THREE.Group(), rAnkle: new THREE.Group(),
    };
    joints.root.position.set(0, -0.75, 0);
    joints.spine.position.set(0, 0.5, 0);
    joints.chest.position.set(0, 0.6, 0);
    joints.neck.position.set(0, 0.5, 0);
    joints.lShoulder.position.set(-0.38, 0.2, 0);
    joints.rShoulder.position.set(0.38, 0.2, 0);
    joints.lElbow.position.set(0, -0.55, 0);
    joints.rElbow.position.set(0, -0.55, 0);
    joints.lHip.position.set(-0.15, 0, 0);
    joints.rHip.position.set(0.15, 0, 0);
    joints.lKnee.position.set(0, -0.7, 0);
    joints.rKnee.position.set(0, -0.7, 0);
    joints.lAnkle.position.set(0, -0.6, 0);
    joints.rAnkle.position.set(0, -0.6, 0);
    joints.root.add(joints.spine);
    joints.spine.add(joints.chest);
    joints.chest.add(joints.neck);
    joints.chest.add(joints.lShoulder);
    joints.chest.add(joints.rShoulder);
    joints.lShoulder.add(joints.lElbow);
    joints.rShoulder.add(joints.rElbow);
    joints.root.add(joints.lHip);
    joints.root.add(joints.rHip);
    joints.lHip.add(joints.lKnee);
    joints.rHip.add(joints.rKnee);
    joints.lKnee.add(joints.lAnkle);
    joints.rKnee.add(joints.rAnkle);
    scene.add(joints.root);
    jointRefsRef.current = joints;

    const skinMat = new THREE.MeshPhysicalMaterial({ color: 0xd4a574, transparent: true, opacity: 0.12, roughness: 0.6, side: THREE.DoubleSide, depthWrite: false });
    const skins: any[] = [];
    const addSkin = (parent: any, geo: any, pos: number[]) => {
      const m = new THREE.Mesh(geo, skinMat);
      m.position.set(pos[0], pos[1], pos[2]);
      parent.add(m); skins.push(m); return m;
    };
    addSkin(joints.neck, new THREE.SphereGeometry(0.32, 20, 20), [0, 0.35, 0]);
    addSkin(joints.neck, new THREE.CylinderGeometry(0.08, 0.1, 0.2, 10), [0, 0.05, 0]);
    addSkin(joints.chest, new THREE.CylinderGeometry(0.3, 0.36, 0.6, 14), [0, 0.0, 0]);
    addSkin(joints.spine, new THREE.CylinderGeometry(0.36, 0.3, 0.5, 14), [0, 0.0, 0]);
    addSkin(joints.root, new THREE.SphereGeometry(0.3, 14, 14), [0, 0.0, 0]);
    addSkin(joints.lShoulder, new THREE.CylinderGeometry(0.065, 0.08, 0.55, 8), [0, -0.28, 0]);
    addSkin(joints.rShoulder, new THREE.CylinderGeometry(0.065, 0.08, 0.55, 8), [0, -0.28, 0]);
    addSkin(joints.lElbow, new THREE.CylinderGeometry(0.045, 0.065, 0.55, 8), [0, -0.28, 0]);
    addSkin(joints.rElbow, new THREE.CylinderGeometry(0.045, 0.065, 0.55, 8), [0, -0.28, 0]);
    addSkin(joints.lElbow, new THREE.SphereGeometry(0.05, 8, 8), [0, -0.58, 0]);
    addSkin(joints.rElbow, new THREE.SphereGeometry(0.05, 8, 8), [0, -0.58, 0]);
    addSkin(joints.lHip, new THREE.CylinderGeometry(0.1, 0.14, 0.7, 10), [0, -0.35, 0]);
    addSkin(joints.rHip, new THREE.CylinderGeometry(0.1, 0.14, 0.7, 10), [0, -0.35, 0]);
    addSkin(joints.lKnee, new THREE.CylinderGeometry(0.06, 0.1, 0.6, 10), [0, -0.3, 0]);
    addSkin(joints.rKnee, new THREE.CylinderGeometry(0.06, 0.1, 0.6, 10), [0, -0.3, 0]);
    addSkin(joints.lAnkle, new THREE.BoxGeometry(0.1, 0.06, 0.22), [0, -0.08, 0.05]);
    addSkin(joints.rAnkle, new THREE.BoxGeometry(0.1, 0.06, 0.22), [0, -0.08, 0.05]);
    skinMeshesRef.current = skins;

    const makeMat = (layer: LayerKey, color: string) => {
      const c = parseInt(color.replace('#', ''), 16);
      switch (layer) {
        case 'skeletal': return new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, metalness: 0.1 });
        case 'muscular': return new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, metalness: 0.05 });
        case 'circulatory': return new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, metalness: 0.2, clearcoat: 0.5 });
        case 'organs': return new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, metalness: 0.05, clearcoat: 0.4 });
        case 'fascia': return new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.3, metalness: 0.05, transparent: true, opacity: 0.35, clearcoat: 0.6, side: 2 });
        case 'chakras': return new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.7, roughness: 0.2, metalness: 0.3, transparent: true, opacity: 0.85 });
        default: return new THREE.MeshStandardMaterial({ color: c });
      }
    };

    const makeGeo = (part: AnatomyPart) => {
      const s = part.scale || [0.1, 0.1, 0.1];
      switch (part.geometry) {
        case 'sphere': return new THREE.SphereGeometry(s[0], 16, 16);
        case 'cylinder': return new THREE.CylinderGeometry(s[0] * 0.8, s[0], s[1], 12);
        case 'box': return new THREE.BoxGeometry(s[0], s[1], s[2] || s[0]);
        case 'torus': return new THREE.TorusGeometry(s[0], s[1] * 0.3, 10, 20);
        default: return new THREE.SphereGeometry(s[0], 12, 12);
      }
    };

    const groups: Record<string, any[]> = {};
    const labels: any[] = [];

    const addParts = (parts: AnatomyPart[], layerId: LayerKey) => {
      const meshes: any[] = [];
      parts.forEach(part => {
        const geo = makeGeo(part);
        const mat = makeMat(layerId, part.color);
        const mesh = new THREE.Mesh(geo, mat);
        mesh.castShadow = true;
        mesh.userData = { part, layer: layerId };
        const jName = assignJoint(part.name, part.position);
        const lp = toLocal(part.position, jName);
        mesh.position.set(lp[0], lp[1], lp[2]);
        if (part.rotation) mesh.rotation.set(part.rotation[0] || 0, part.rotation[1] || 0, part.rotation[2] || 0);
        const joint = (joints as any)[jName];
        if (joint) joint.add(mesh); else joints.root.add(mesh);
        meshes.push(mesh);
        const lc = layerId === 'muscular' ? '#ff9999' : layerId === 'skeletal' ? '#dddddd' : layerId === 'circulatory' ? '#ff6666' : layerId === 'organs' ? '#66ccff' : layerId === 'fascia' ? '#D0C4E0' : '#FFD700';
        const lo = part.labelOffset || [0, 0.15, 0];
        const sprite = createLabel(part.name, [lp[0] + lo[0], lp[1] + lo[1], lp[2] + lo[2]], lc);
        sprite.userData = { layer: layerId };
        (joint || joints.root).add(sprite);
        labels.push(sprite);
      });
      return meshes;
    };

    const addChakras = () => {
      const meshes: any[] = [];
      CHAKRAS.forEach(ch => {
        const geo = new THREE.SphereGeometry(0.12, 20, 20);
        const c = parseInt(ch.color.replace('#', ''), 16);
        const mat = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.7, roughness: 0.2, metalness: 0.3, transparent: true, opacity: 0.85 });
        const mesh = new THREE.Mesh(geo, mat);
        mesh.userData = { part: ch, layer: 'chakras' };
        const jName = assignJoint(ch.name + ' ' + ch.sanskrit, ch.position);
        const lp = toLocal(ch.position, jName);
        mesh.position.set(lp[0], lp[1], lp[2]);
        const joint = (joints as any)[jName];
        if (joint) joint.add(mesh); else joints.root.add(mesh);
        meshes.push(mesh);
        const ringGeo = new THREE.TorusGeometry(0.18, 0.02, 12, 32);
        const ringMat = new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.5, transparent: true, opacity: 0.4 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.copy(mesh.position);
        ring.rotation.x = Math.PI / 2;
        ring.userData = { layer: 'chakras' };
        (joint || joints.root).add(ring);
        meshes.push(ring);
        const sprite = createLabel(`${ch.name} (${ch.sanskrit})`, [lp[0], lp[1] + 0.25, lp[2]], '#FFD700');
        sprite.userData = { layer: 'chakras' };
        (joint || joints.root).add(sprite);
        labels.push(sprite);
      });
      return meshes;
    };

    groups['skeletal'] = addParts(BONES, 'skeletal');
    groups['muscular'] = addParts(MUSCLES, 'muscular');
    groups['fascia'] = addParts(FASCIA, 'fascia');
    groups['organs'] = addParts(ORGANS, 'organs');
    groups['circulatory'] = addParts(CIRCULATORY, 'circulatory');
    groups['chakras'] = addChakras();
    meshGroupsRef.current = groups;
    labelSpritesRef.current = labels;

    Object.entries(groups).forEach(([id, meshes]) => {
      const vis = id === 'skeletal' || id === 'chakras';
      meshes.forEach(m => { m.visible = vis; });
    });
    labels.forEach(s => { s.visible = s.userData.layer === 'skeletal' || s.userData.layer === 'chakras'; });

    const planeGroup = new THREE.Group();
    scene.add(planeGroup);
    planeGroupRef.current = planeGroup;

    const makePlane = (geo: any, color: number, rotY: number, posY: number) => {
      const mat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(0, posY, 0);
      if (rotY) mesh.rotation.y = rotY;
      return mesh;
    };

    const sagGeo = new THREE.PlaneGeometry(4, 5.5);
    const sagMesh = makePlane(sagGeo, 0x4488ff, Math.PI / 2, -0.2);
    sagMesh.userData = { plane: 'sagittal' }; sagMesh.visible = false; planeGroup.add(sagMesh);
    const sagLine = new THREE.LineSegments(new THREE.EdgesGeometry(sagGeo), new THREE.LineBasicMaterial({ color: 0x4488ff, transparent: true, opacity: 0.5 }));
    sagLine.position.copy(sagMesh.position); sagLine.rotation.copy(sagMesh.rotation);
    sagLine.userData = { plane: 'sagittal' }; sagLine.visible = false; planeGroup.add(sagLine);

    const corGeo = new THREE.PlaneGeometry(3, 5.5);
    const corMesh = makePlane(corGeo, 0x44cc66, 0, -0.2);
    corMesh.userData = { plane: 'coronal' }; corMesh.visible = false; planeGroup.add(corMesh);
    const corLine = new THREE.LineSegments(new THREE.EdgesGeometry(corGeo), new THREE.LineBasicMaterial({ color: 0x44cc66, transparent: true, opacity: 0.5 }));
    corLine.position.copy(corMesh.position); corLine.rotation.copy(corMesh.rotation);
    corLine.userData = { plane: 'coronal' }; corLine.visible = false; planeGroup.add(corLine);

    const transGeo = new THREE.PlaneGeometry(3, 4);
    const transMesh = new THREE.Mesh(transGeo, new THREE.MeshBasicMaterial({ color: 0xff8844, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false }));
    transMesh.position.set(0, -0.25, 0); transMesh.rotation.x = -Math.PI / 2;
    transMesh.userData = { plane: 'transverse' }; transMesh.visible = false; planeGroup.add(transMesh);
    const transLine = new THREE.LineSegments(new THREE.EdgesGeometry(transGeo), new THREE.LineBasicMaterial({ color: 0xff8844, transparent: true, opacity: 0.5 }));
    transLine.position.copy(transMesh.position); transLine.rotation.copy(transMesh.rotation);
    transLine.userData = { plane: 'transverse' }; transLine.visible = false; planeGroup.add(transLine);

    let isDragging = false, prevX = 0, prevY = 0;
    const orb = orbitRef.current;
    const el = renderer.domElement;
    const onDown = (e: MouseEvent) => { isDragging = true; prevX = e.clientX; prevY = e.clientY; };
    const onUp = () => { isDragging = false; };
    const onMove = (e: MouseEvent) => {
      if (!isDragging) return;
      orb.rotY += (e.clientX - prevX) * 0.005;
      orb.rotX += (e.clientY - prevY) * 0.005;
      orb.rotX = Math.max(-1.2, Math.min(1.2, orb.rotX));
      prevX = e.clientX; prevY = e.clientY;
    };
    const onWheel = (e: WheelEvent) => { e.preventDefault(); orb.zoom = Math.max(3, Math.min(15, orb.zoom + e.deltaY * 0.01)); };
    let tx = 0, ty = 0;
    const onTS = (e: TouchEvent) => { if (e.touches.length === 1) { isDragging = true; tx = e.touches[0].clientX; ty = e.touches[0].clientY; } };
    const onTM = (e: TouchEvent) => {
      if (!isDragging || e.touches.length !== 1) return;
      e.preventDefault();
      orb.rotY += (e.touches[0].clientX - tx) * 0.005;
      orb.rotX += (e.touches[0].clientY - ty) * 0.005;
      orb.rotX = Math.max(-1.2, Math.min(1.2, orb.rotX));
      tx = e.touches[0].clientX; ty = e.touches[0].clientY;
    };
    const onTE = () => { isDragging = false; };
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    const onClick = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(mouse, camera);
      const vis: any[] = [];
      scene.traverse((o: any) => { if (o.isMesh && o.visible && o.userData.part) vis.push(o); });
      const hits = raycaster.intersectObjects(vis);
      if (hits.length > 0) {
        const p = hits[0].object.userData.part;
        setSelectedPart({ ...p, layerName: hits[0].object.userData.layer });
        setInfoOpen(true);
      }
    };
    el.addEventListener('mousedown', onDown);
    el.addEventListener('mouseup', onUp);
    el.addEventListener('mouseleave', onUp);
    el.addEventListener('mousemove', onMove);
    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('click', onClick);
    el.addEventListener('touchstart', onTS, { passive: false });
    el.addEventListener('touchmove', onTM, { passive: false });
    el.addEventListener('touchend', onTE);

    let time = 0;
    const animate = () => {
      animFrameRef.current = requestAnimationFrame(animate);
      time += 0.016;
      const pa = poseAnimRef.current;
      if (pa.active && jointRefsRef.current) {
        pa.progress = Math.min(pa.progress + 0.012, 1);
        const t = easeInOutCubic(pa.progress);
        applyJointAngles(jointRefsRef.current, lerpJoints(pa.from, pa.to, t));
        if (pa.progress >= 1) { pa.active = false; setIsAnimating(false); }
      }
      camera.position.x = Math.sin(orb.rotY) * Math.cos(orb.rotX) * orb.zoom;
      camera.position.y = 0 + Math.sin(orb.rotX) * orb.zoom * 0.4;
      camera.position.z = Math.cos(orb.rotY) * Math.cos(orb.rotX) * orb.zoom;
      camera.lookAt(0, 0, 0);
      scene.traverse((o: any) => {
        if (o.isMesh && o.userData.layer === 'chakras' && o.visible && o.material.emissiveIntensity !== undefined) {
          o.material.emissiveIntensity = 0.5 + Math.sin(time * 2 + (o.position.y || 0)) * 0.3;
        }
      });
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!mountRef.current) return;
      const nw = mountRef.current.clientWidth, nh = mountRef.current.clientHeight;
      camera.aspect = nw / nh; camera.updateProjectionMatrix(); renderer.setSize(nw, nh);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', onResize);
      el.removeEventListener('mousedown', onDown); el.removeEventListener('mouseup', onUp);
      el.removeEventListener('mouseleave', onUp); el.removeEventListener('mousemove', onMove);
      el.removeEventListener('wheel', onWheel); el.removeEventListener('click', onClick);
      el.removeEventListener('touchstart', onTS); el.removeEventListener('touchmove', onTM);
      el.removeEventListener('touchend', onTE);
      if (mountRef.current && el.parentNode === mountRef.current) mountRef.current.removeChild(el);
      renderer.dispose();
    };
  }, [threeLoaded, createLabel, applyJointAngles]);

  const goToPose = useCallback((idx: number) => {
    if (!jointRefsRef.current || isAnimating) return;
    poseAnimRef.current = { from: YOGA_POSES[currentPoseIdx].joints, to: YOGA_POSES[idx].joints, progress: 0, active: true };
    setIsAnimating(true);
    setCurrentPoseIdx(idx);
  }, [currentPoseIdx, isAnimating]);

  const prevPose = useCallback(() => goToPose((currentPoseIdx - 1 + YOGA_POSES.length) % YOGA_POSES.length), [currentPoseIdx, goToPose]);
  const nextPose = useCallback(() => goToPose((currentPoseIdx + 1) % YOGA_POSES.length), [currentPoseIdx, goToPose]);

  useEffect(() => {
    (Object.keys(meshGroupsRef.current) as LayerKey[]).forEach(id => {
      const meshes = meshGroupsRef.current[id] || [];
      meshes.forEach((m: any) => { m.visible = layers[id]; });
    });
    labelSpritesRef.current.forEach(s => {
      const lk = s.userData.layer as LayerKey;
      s.visible = layers[lk] && labelLayers[lk];
    });
    skinMeshesRef.current.forEach(m => { m.visible = showSkin; });
  }, [layers, labelLayers, showSkin]);

  const toggleLayer = (key: LayerKey) => setLayers(p => ({ ...p, [key]: !p[key] }));
  const toggleLabelLayer = (key: LayerKey) => setLabelLayers(p => ({ ...p, [key]: !p[key] }));

  const showPlane = useCallback((plane: 'sagittal' | 'coronal' | 'transverse' | null) => {
    setActivePlane(prev => {
      const next = prev === plane ? null : plane;
      if (planeGroupRef.current) {
        planeGroupRef.current.traverse((child: any) => {
          if (child.userData.plane) child.visible = child.userData.plane === next;
        });
      }
      const orb = orbitRef.current;
      if (next === 'sagittal') { orb.rotY = -Math.PI / 2; orb.rotX = 0.05; orb.zoom = 6; }
      else if (next === 'coronal') { orb.rotY = 0; orb.rotX = 0.05; orb.zoom = 6; }
      else if (next === 'transverse') { orb.rotY = 0; orb.rotX = 1.15; orb.zoom = 7; }
      return next;
    });
  }, []);

  const layerConfig: { key: LayerKey; label: string; emoji: string }[] = [
    { key: 'skeletal', label: 'Bones', emoji: '🦴' },
    { key: 'muscular', label: 'Muscles', emoji: '💪' },
    { key: 'fascia', label: 'Fascia', emoji: '🕸️' },
    { key: 'circulatory', label: 'Blood', emoji: '❤️' },
    { key: 'organs', label: 'Organs', emoji: '🫁' },
    { key: 'chakras', label: 'Chakras', emoji: '✨' },
  ];

  const pose = YOGA_POSES[currentPoseIdx];

  if (!threeLoaded) return <div className="flex items-center justify-center h-96"><span className="loading loading-spinner loading-lg text-primary" /></div>;

  return (
    <div className="flex flex-col h-full" style={{ minHeight: '85vh' }}>
      <div className="flex flex-wrap items-center gap-1 p-2 bg-base-200 rounded-lg mb-2">
        {layerConfig.map(l => (
          <div key={l.key} className="flex items-center gap-0">
            <button className={`btn btn-xs ${layers[l.key] ? 'btn-primary' : 'btn-ghost'} gap-1 rounded-r-none`} onClick={() => toggleLayer(l.key)}>
              <span>{l.emoji}</span><span className="hidden sm:inline">{l.label}</span>
              {layers[l.key] ? <Eye size={12} /> : <EyeOff size={12} className="opacity-40" />}
            </button>
            <button
              className={`btn btn-xs ${labelLayers[l.key] && layers[l.key] ? 'btn-accent' : 'btn-ghost'} rounded-l-none border-l-0 px-1`}
              onClick={() => toggleLabelLayer(l.key)}
              disabled={!layers[l.key]}
            >
              <Tag size={10} className={!labelLayers[l.key] || !layers[l.key] ? 'opacity-30' : ''} />
            </button>
          </div>
        ))}
        <div className="divider divider-horizontal mx-1 h-6" />
        <button className={`btn btn-xs ${showSkin ? 'btn-secondary' : 'btn-ghost'} gap-1`} onClick={() => setShowSkin(!showSkin)}>
          🤍 <span className="hidden sm:inline">Skin</span>
        </button>
        <div className="divider divider-horizontal mx-1 h-6" />
        <button className={`btn btn-xs ${showHipPanel ? 'btn-accent' : 'btn-ghost'} gap-1`} onClick={() => setShowHipPanel(!showHipPanel)}>
          🦴 <span className="hidden sm:inline">Hips</span>
        </button>
        <div className="divider divider-horizontal mx-1 h-6" />
        <div className="flex items-center gap-0.5">
          <span className="text-xs opacity-50 mr-1 hidden sm:inline">Planes:</span>
          <button className={`btn btn-xs gap-1 ${activePlane === 'sagittal' ? 'btn-info' : 'btn-ghost'}`} onClick={() => showPlane('sagittal')} title="Sagittal Plane">
            <span style={{ color: activePlane === 'sagittal' ? undefined : '#4488ff', fontWeight: 700 }}>▕</span>
            <span className="hidden sm:inline">Sagittal</span>
          </button>
          <button className={`btn btn-xs gap-1 ${activePlane === 'coronal' ? 'btn-success' : 'btn-ghost'}`} onClick={() => showPlane('coronal')} title="Coronal Plane">
            <span style={{ color: activePlane === 'coronal' ? undefined : '#44cc66', fontWeight: 700 }}>▔</span>
            <span className="hidden sm:inline">Coronal</span>
          </button>
          <button className={`btn btn-xs gap-1 ${activePlane === 'transverse' ? 'btn-warning' : 'btn-ghost'}`} onClick={() => showPlane('transverse')} title="Transverse Plane">
            <span style={{ color: activePlane === 'transverse' ? undefined : '#ff8844', fontWeight: 700 }}>⬬</span>
            <span className="hidden sm:inline">Transverse</span>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 px-2 pb-1">
        <button className="btn btn-xs btn-ghost" onClick={prevPose} disabled={isAnimating}><ChevronLeft size={16} /></button>
        <div className="flex-1 text-center">
          <span className="font-bold text-sm">{pose.name}</span>
          <span className="text-xs opacity-60 ml-2">{pose.sanskrit}</span>
          {isAnimating && <span className="loading loading-dots loading-xs ml-2" />}
        </div>
        <button className="btn btn-xs btn-ghost" onClick={nextPose} disabled={isAnimating}><ChevronRight size={16} /></button>
      </div>

      <div className="flex flex-wrap gap-1 px-2 pb-2">
        {YOGA_POSES.map((p, i) => (
          <button key={p.name} className={`btn btn-xs ${i === currentPoseIdx ? 'btn-primary' : 'btn-ghost'}`}
            onClick={() => goToPose(i)} disabled={isAnimating || i === currentPoseIdx}>
            {p.name}
          </button>
        ))}
      </div>

      {showHipPanel && (
        <div className="mb-2">
          <HipAnatomy onClose={() => setShowHipPanel(false)} />
        </div>
      )}

      <div ref={mountRef} className="flex-1 rounded-lg overflow-hidden cursor-grab active:cursor-grabbing" style={{ minHeight: showHipPanel ? '200px' : '400px' }} />

      {activePlane && (
        <div className={`mt-2 rounded-lg p-3 text-sm border ${activePlane === 'sagittal' ? 'bg-info/10 border-info/30' : activePlane === 'coronal' ? 'bg-success/10 border-success/30' : 'bg-warning/10 border-warning/30'}`}>
          <div className="flex items-start gap-2">
            <span className="text-lg">{activePlane === 'sagittal' ? '▕' : activePlane === 'coronal' ? '▔' : '⬬'}</span>
            <div>
              <p className="font-bold capitalize">{activePlane} Plane</p>
              {activePlane === 'sagittal' && <p className="text-xs opacity-80 mt-1">Divides the body into <strong>left and right</strong> halves. Movements: <em>flexion</em> and <em>extension</em> — forward folds, backbends, walking.</p>}
              {activePlane === 'coronal' && <p className="text-xs opacity-80 mt-1">Divides the body into <strong>front and back</strong> halves. Movements: <em>abduction</em> and <em>adduction</em> — side bends, lateral leg lifts.</p>}
              {activePlane === 'transverse' && <p className="text-xs opacity-80 mt-1">Divides the body into <strong>top and bottom</strong> halves. Movements: <em>rotation</em> — twists, turning the head, hip rotation.</p>}
            </div>
          </div>
        </div>
      )}

      {selectedPart && (
        <div className="mt-2 bg-base-200 rounded-lg p-3">
          <div className="flex items-center justify-between cursor-pointer" onClick={() => setInfoOpen(!infoOpen)}>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: (selectedPart as any).color }} />
              <span className="font-bold text-sm">{selectedPart.name}</span>
              {(selectedPart as any).sanskrit && <span className="badge badge-sm badge-ghost">{(selectedPart as any).sanskrit}</span>}
            </div>
            {infoOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </div>
          {infoOpen && (
            <div className="mt-2 space-y-1 text-xs">
              <p className="opacity-80">{selectedPart.description}</p>
              {(selectedPart as any).yogaRelevance && <p className="text-primary">🧘 {(selectedPart as any).yogaRelevance}</p>}
              {(selectedPart as any).yogaPoses && <p className="text-primary">🧘 Poses: {(selectedPart as any).yogaPoses.join(', ')}</p>}
              {(selectedPart as any).element && <p><span className="badge badge-xs badge-secondary">{(selectedPart as any).element}</span> element</p>}
              {(selectedPart as any).meaning && <p className="italic opacity-60">{(selectedPart as any).meaning}</p>}
            </div>
          )}
        </div>
      )}

      <p className="text-center text-xs opacity-40 mt-2 pb-2">Drag to rotate · Scroll to zoom · Click a part for details</p>
    </div>
  );
};
