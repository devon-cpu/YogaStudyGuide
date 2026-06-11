import React, { useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';

interface HipStructure {
  name: string;
  category: 'bone' | 'muscle' | 'ligament' | 'fascia';
  color: string;
  description: string;
  origin?: string;
  insertion?: string;
  action?: string;
  yogaConnection: string;
  stretchPoses: string[];
  strengthPoses: string[];
}

const HIP_STRUCTURES: HipStructure[] = [
  { name: 'Ilium', category: 'bone', color: '#e8d5b7', description: 'The large, fan-shaped upper portion of the pelvis. The iliac crest is the rim you can feel at your waist.', yogaConnection: 'Alignment landmark — "point your iliac crests forward" cues pelvic neutrality.', stretchPoses: [], strengthPoses: [] },
  { name: 'Ischium (Sit Bones)', category: 'bone', color: '#e0cba8', description: 'The lower-back part of the hip bone. The ischial tuberosities ("sit bones") bear weight in seated poses.', yogaConnection: 'Ground through sit bones in seated forward folds; tilt pelvis to find neutral.', stretchPoses: [], strengthPoses: [] },
  { name: 'Pubis', category: 'bone', color: '#d9c49e', description: 'The front-lower portion of the pelvis; left and right sides meet at the pubic symphysis.', yogaConnection: 'Drawing the pubis toward the navel engages the lower abdominals and supports pelvic floor.', stretchPoses: [], strengthPoses: [] },
  { name: 'Sacrum', category: 'bone', color: '#d4bc94', description: 'A triangular bone at the base of the spine, formed by 5 fused vertebrae. Connects the spine to the pelvis via the sacroiliac (SI) joints.', yogaConnection: 'SI joint stability is key — avoid over-twisting. Sacral nutation/counternutation affects forward folds and backbends.', stretchPoses: [], strengthPoses: [] },
  { name: 'Femoral Head & Acetabulum', category: 'bone', color: '#cdb28a', description: 'The ball-and-socket joint where the femoral head sits in the acetabulum of the pelvis. Allows flexion, extension, abduction, adduction, and rotation.', yogaConnection: 'Hip socket depth and angle (anteversion/retroversion) determine your range of motion — bone, not effort, is the limit.', stretchPoses: [], strengthPoses: [] },
  { name: 'Psoas Major', category: 'muscle', color: '#ff6b6b', description: 'The only muscle connecting the spine to the legs. Runs from T12–L5 vertebrae to the lesser trochanter of the femur. Deep core stabilizer and primary hip flexor.', origin: 'Transverse processes & bodies of T12–L5 vertebrae', insertion: 'Lesser trochanter of the femur', action: 'Hip flexion, lateral flexion of the spine, stabilizes the lumbar spine', yogaConnection: 'A tight psoas pulls the lumbar spine into excessive lordosis. Releasing the psoas is central to backbends, lunges, and finding neutral pelvis.', stretchPoses: ['Low Lunge (Anjaneyasana)', 'Warrior I (Virabhadrasana I)', 'Crescent Lunge', 'Bridge Pose (Setu Bandhasana)', 'Camel Pose (Ustrasana)'], strengthPoses: ['Boat Pose (Navasana)', 'Chair Pose (Utkatasana)'] },
  { name: 'Iliacus', category: 'muscle', color: '#ff8787', description: "Lines the inner bowl of the ilium. Together with the psoas, forms the \"iliopsoas\" — the body's most powerful hip flexor.", origin: 'Iliac fossa (inner surface of the ilium)', insertion: 'Lesser trochanter of the femur (shares tendon with psoas)', action: 'Hip flexion and lateral rotation of the thigh', yogaConnection: 'Works with psoas in every hip flexion. Tightness contributes to anterior pelvic tilt.', stretchPoses: ['Low Lunge', 'Warrior I', 'Supported Bridge'], strengthPoses: ['Boat Pose', 'Standing Big Toe Pose'] },
  { name: 'Rectus Femoris', category: 'muscle', color: '#ffa0a0', description: 'The only quad that crosses both the hip and knee joints. Hip flexor and knee extender.', origin: 'Anterior inferior iliac spine (AIIS)', insertion: 'Tibial tuberosity via the patellar ligament', action: 'Hip flexion and knee extension', yogaConnection: 'Tight rec fem limits hip extension in lunges. Stretched in quad stretches with the hip extended.', stretchPoses: ['Low Lunge with Quad Stretch', 'Dancer Pose (Natarajasana)', 'Camel Pose'], strengthPoses: ['Chair Pose', 'Warrior I', 'Warrior III'] },
  { name: 'Gluteus Maximus', category: 'muscle', color: '#7c5cbf', description: 'The largest muscle in the body. Primary hip extender and external rotator.', origin: 'Posterior ilium, sacrum, coccyx, thoracolumbar fascia', insertion: 'Iliotibial band and gluteal tuberosity of the femur', action: 'Hip extension, external rotation, abduction (upper fibers)', yogaConnection: 'Engages in backbends, bridges, and standing poses. Over-gripping the glutes in backbends can compress the SI joint.', stretchPoses: ['Pigeon Pose (Eka Pada Rajakapotasana)', 'Eye of the Needle (Sucirandhrasana)', 'Seated Forward Bend'], strengthPoses: ['Bridge Pose', 'Warrior III', 'Chair Pose', 'Locust Pose'] },
  { name: 'Gluteus Medius', category: 'muscle', color: '#8b6fc0', description: 'Fan-shaped muscle on the outer pelvis. Primary hip abductor and key stabilizer of the pelvis during single-leg standing.', origin: 'Outer surface of the ilium', insertion: 'Greater trochanter of the femur', action: 'Hip abduction; anterior fibers internally rotate, posterior fibers externally rotate', yogaConnection: 'Critical for balance in all single-leg poses. Weak glute med = hip drop (Trendelenburg sign) in Warrior III and Half Moon.', stretchPoses: ['Eagle Pose', 'Gomukhasana (Cow Face Pose)'], strengthPoses: ['Tree Pose', 'Half Moon', 'Warrior III', 'Side Plank with Leg Lift'] },
  { name: 'Piriformis', category: 'muscle', color: '#f59f00', description: 'A small, deep muscle beneath the gluteus maximus. Runs from sacrum to the greater trochanter. The sciatic nerve typically passes beneath (or through) it.', origin: 'Anterior surface of the sacrum', insertion: 'Superior border of the greater trochanter', action: 'External rotation of the hip (when hip is extended); abduction (when hip is flexed)', yogaConnection: 'Piriformis syndrome can compress the sciatic nerve. Pigeon pose and Eye of the Needle directly target this muscle.', stretchPoses: ['Pigeon Pose', 'Eye of the Needle', 'Seated Twist', 'Ankle to Knee Pose (Agnistambhasana)'], strengthPoses: ['Warrior II (external rotation)'] },
  { name: 'Adductor Group', category: 'muscle', color: '#20c997', description: 'Five muscles on the inner thigh: adductor longus, brevis, magnus, gracilis, and pectineus. Draw the legs toward midline.', origin: 'Pubis and ischium (various points)', insertion: 'Linea aspera of the femur (various points)', action: 'Hip adduction; assist flexion and extension depending on hip angle', yogaConnection: 'Engaged in every wide-legged pose. Tightness limits straddle and side splits.', stretchPoses: ['Wide Angle Seated Forward Bend (Upavistha Konasana)', 'Bound Angle Pose', 'Goddess Pose', 'Wide Legged Standing Forward Fold'], strengthPoses: ['Chair Pose (squeezing block)', 'Eagle Pose', 'Horse Pose'] },
  { name: 'Hamstrings (Proximal)', category: 'muscle', color: '#339af0', description: 'Three muscles (biceps femoris, semitendinosus, semimembranosus) originating on the ischial tuberosity. Cross both hip and knee.', origin: 'Ischial tuberosity (sit bones)', insertion: 'Tibia and fibula (below the knee)', action: 'Hip extension and knee flexion', yogaConnection: 'Tight hamstrings are the #1 limiter in forward folds. They pull the pelvis into posterior tilt, rounding the lower back. Micro-bend the knees to protect the proximal tendon.', stretchPoses: ['Intense Stretch Pose (Uttanasana)', 'Seated Forward Bend (Paschimottanasana)', 'Reclining Hand to Big Toe I', 'Pyramid Pose'], strengthPoses: ['Bridge Pose', 'Warrior III', 'Locust Pose'] },
  { name: 'Tensor Fasciae Latae (TFL)', category: 'muscle', color: '#e599f7', description: 'A small muscle on the front-outer hip that feeds into the iliotibial (IT) band.', origin: 'Anterior superior iliac spine (ASIS) and iliac crest', insertion: 'Iliotibial band', action: 'Hip flexion, abduction, and internal rotation; stabilizes the knee via the IT band', yogaConnection: 'Overactive TFL compensates for weak glute med. Can contribute to IT band syndrome.', stretchPoses: ['Half Lord of the Fishes (Ardha Matsyendrasana)', 'Reclining Twist', 'Pigeon Pose'], strengthPoses: ['Side Plank', 'Half Moon', 'Warrior III'] },
  { name: 'Iliofemoral Ligament (Y-Ligament)', category: 'ligament', color: '#94d82d', description: 'The strongest ligament in the body, shaped like an inverted Y. Prevents hyperextension of the hip.', yogaConnection: 'This ligament is what stops you from falling backward when standing. In deep backbends, you work against its tension.', stretchPoses: ['Wheel Pose', 'Dancer Pose', 'Low Lunge (deep hip extension)'], strengthPoses: [] },
  { name: 'Sacroiliac (SI) Ligaments', category: 'ligament', color: '#a9e34b', description: 'A complex of strong ligaments binding the sacrum to the ilium. The SI joint transfers force between spine and legs.', yogaConnection: 'Over-twisting or asymmetrical forward folds can strain SI ligaments. Engage core and avoid forcing deep twists.', stretchPoses: [], strengthPoses: ['Bridge Pose (stabilization)', 'Core work'] },
  { name: 'Iliotibial Band (IT Band)', category: 'fascia', color: '#c4b5fd', description: 'A thick band of fascia running from the iliac crest and TFL/glute max down the lateral thigh to the tibia. Stabilizes the knee during movement.', yogaConnection: "IT band tightness creates lateral knee pain. Cannot truly \"stretch\" it — release the muscles that feed into it (TFL, glute max).", stretchPoses: ['Reclining Twist (legs crossed)', 'Half Lord of the Fishes', 'Gomukhasana'], strengthPoses: ['Side Plank', 'Warrior III'] },
  { name: 'Hip Joint Capsule & Labrum', category: 'fascia', color: '#b197fc', description: 'The joint capsule encloses the hip joint in a fibrous sleeve. The labrum is a ring of cartilage deepening the socket, adding stability and cushioning.', yogaConnection: 'Labral tears can occur from repeated extreme ranges. Respect bony stops — if you feel a pinch in the front of the hip in deep flexion, back off.', stretchPoses: [], strengthPoses: [] },
];

const CATEGORIES = [
  { key: 'bone', label: 'Bones', emoji: '🦴', color: '#e8d5b7' },
  { key: 'muscle', label: 'Muscles', emoji: '💪', color: '#ff6b6b' },
  { key: 'ligament', label: 'Ligaments', emoji: '🔗', color: '#94d82d' },
  { key: 'fascia', label: 'Fascia & Capsule', emoji: '🕸️', color: '#c4b5fd' },
] as const;

const MOVEMENTS = [
  { name: 'Flexion', description: 'Bringing the thigh toward the torso (e.g., lifting the knee)', icon: '⬆️' },
  { name: 'Extension', description: 'Moving the thigh behind the body (e.g., back leg in a lunge)', icon: '⬇️' },
  { name: 'Abduction', description: 'Moving the leg away from midline (e.g., wide-legged poses)', icon: '↔️' },
  { name: 'Adduction', description: 'Drawing the leg toward midline (e.g., Eagle pose)', icon: '🔀' },
  { name: 'External Rotation', description: 'Turning the thigh outward (e.g., Pigeon, Warrior II front leg)', icon: '🔄' },
  { name: 'Internal Rotation', description: 'Turning the thigh inward (e.g., Eagle pose standing leg)', icon: '🔁' },
];

interface HipAnatomyProps {
  onClose: () => void;
}

export const HipAnatomy: React.FC<HipAnatomyProps> = ({ onClose }) => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);
  const [showMovements, setShowMovements] = useState(false);

  const filteredStructures = activeCategory
    ? HIP_STRUCTURES.filter(s => s.category === activeCategory)
    : HIP_STRUCTURES;

  return (
    <div className="bg-base-100 rounded-xl shadow-xl border border-base-300 overflow-hidden flex flex-col" style={{ maxHeight: '80vh' }}>
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 text-white p-3 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold flex items-center gap-2">🦴 Hip Anatomy</h2>
          <p className="text-xs opacity-80">Deep dive into the hip joint complex</p>
        </div>
        <button className="btn btn-sm btn-circle btn-ghost text-white" onClick={onClose}><X size={18} /></button>
      </div>

      <div className="overflow-y-auto flex-1 p-3 space-y-3">
        <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950/30 dark:to-orange-950/30 rounded-lg p-3 border border-red-200 dark:border-red-800">
          <h3 className="font-bold text-sm flex items-center gap-2 text-red-700 dark:text-red-400">⭐ Spotlight: The Psoas</h3>
          <p className="text-xs mt-1 opacity-80">
            The psoas major is often called the "muscle of the soul." It's the <strong>only muscle connecting your spine to your legs</strong>, running from T12–L5 vertebrae to the lesser trochanter of the femur.
          </p>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <div className="bg-white/50 dark:bg-base-300/50 rounded p-2">
              <p className="text-xs font-bold text-red-600 dark:text-red-400">When Tight:</p>
              <ul className="text-xs opacity-80 list-disc list-inside">
                <li>Pulls lumbar spine into excessive lordosis</li>
                <li>Anterior pelvic tilt</li>
                <li>Lower back compression</li>
                <li>Restricted hip extension</li>
              </ul>
            </div>
            <div className="bg-white/50 dark:bg-base-300/50 rounded p-2">
              <p className="text-xs font-bold text-green-600 dark:text-green-400">To Release:</p>
              <ul className="text-xs opacity-80 list-disc list-inside">
                <li>Low Lunge (Anjaneyasana)</li>
                <li>Supported Bridge</li>
                <li>Constructive Rest Position</li>
                <li>Reclined Hero Pose</li>
              </ul>
            </div>
          </div>
        </div>

        <button className="btn btn-sm btn-outline btn-secondary w-full gap-2" onClick={() => setShowMovements(!showMovements)}>
          {showMovements ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          6 Directions of Hip Movement
        </button>
        {showMovements && (
          <div className="grid grid-cols-2 gap-2">
            {MOVEMENTS.map(m => (
              <div key={m.name} className="bg-base-200 rounded-lg p-2">
                <p className="text-xs font-bold">{m.icon} {m.name}</p>
                <p className="text-xs opacity-70 mt-0.5">{m.description}</p>
              </div>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-1">
          <button className={`btn btn-xs ${!activeCategory ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setActiveCategory(null)}>
            All ({HIP_STRUCTURES.length})
          </button>
          {CATEGORIES.map(c => {
            const count = HIP_STRUCTURES.filter(s => s.category === c.key).length;
            return (
              <button key={c.key} className={`btn btn-xs ${activeCategory === c.key ? 'btn-primary' : 'btn-ghost'} gap-1`} onClick={() => setActiveCategory(activeCategory === c.key ? null : c.key)}>
                {c.emoji} {c.label} ({count})
              </button>
            );
          })}
        </div>

        <div className="space-y-1">
          {filteredStructures.map(s => {
            const isExpanded = expandedItem === s.name;
            const cat = CATEGORIES.find(c => c.key === s.category);
            return (
              <div key={s.name} className="bg-base-200 rounded-lg overflow-hidden">
                <button className="w-full flex items-center gap-2 p-2 text-left hover:bg-base-300 transition-colors" onClick={() => setExpandedItem(isExpanded ? null : s.name)}>
                  <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }} />
                  <span className="text-sm font-medium flex-1">{s.name}</span>
                  <span className="badge badge-xs">{cat?.emoji}</span>
                  {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
                {isExpanded && (
                  <div className="px-3 pb-3 space-y-2 text-xs">
                    <p className="opacity-80">{s.description}</p>
                    {s.origin && (
                      <div className="grid grid-cols-2 gap-2">
                        <div><p className="font-bold text-primary">Origin</p><p className="opacity-70">{s.origin}</p></div>
                        <div><p className="font-bold text-secondary">Insertion</p><p className="opacity-70">{s.insertion}</p></div>
                      </div>
                    )}
                    {s.action && <div><p className="font-bold text-accent">Action</p><p className="opacity-70">{s.action}</p></div>}
                    <div className="bg-base-300/50 rounded p-2">
                      <p className="font-bold">🧘 Yoga Connection</p>
                      <p className="opacity-80">{s.yogaConnection}</p>
                    </div>
                    {s.stretchPoses.length > 0 && (
                      <div>
                        <p className="font-bold text-green-500">Stretch Poses:</p>
                        <div className="flex flex-wrap gap-1 mt-0.5">
                          {s.stretchPoses.map(p => <span key={p} className="badge badge-xs badge-success badge-outline">{p}</span>)}
                        </div>
                      </div>
                    )}
                    {s.strengthPoses.length > 0 && (
                      <div>
                        <p className="font-bold text-blue-500">Strengthen Poses:</p>
                        <div className="flex flex-wrap gap-1 mt-0.5">
                          {s.strengthPoses.map(p => <span key={p} className="badge badge-xs badge-info badge-outline">{p}</span>)}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
