export interface AnatomyPart {
  name: string;
  description: string;
  position: [number, number, number];
  scale?: [number, number, number];
  rotation?: [number, number, number];
  color: string;
  geometry: 'sphere' | 'cylinder' | 'box' | 'torus';
  yogaRelevance?: string;
  labelOffset?: [number, number, number];
}

export interface ChakraInfo {
  name: string;
  sanskrit: string;
  meaning: string;
  color: string;
  position: [number, number, number];
  element: string;
  description: string;
  yogaPoses: string[];
}

export const CHAKRAS: ChakraInfo[] = [
  { name: 'Root Chakra', sanskrit: 'Muladhara', meaning: 'Root Support', color: '#FF0000', position: [0, -1.2, 0], element: 'Earth', description: 'Foundation, grounding, survival, stability. Located at base of spine.', yogaPoses: ['Warrior I', 'Mountain Pose', 'Tree Pose', 'Garland Pose'] },
  { name: 'Sacral Chakra', sanskrit: 'Svadhisthana', meaning: "One's Own Place", color: '#FF7F00', position: [0, -0.85, 0], element: 'Water', description: 'Creativity, pleasure, emotions, sexuality. Located below the navel.', yogaPoses: ['Bound Angle Pose', 'Pigeon Pose', 'Goddess Pose'] },
  { name: 'Solar Plexus Chakra', sanskrit: 'Manipura', meaning: 'City of Jewels', color: '#FFFF00', position: [0, -0.35, 0], element: 'Fire', description: 'Personal power, confidence, self-esteem, will. Located at the navel center.', yogaPoses: ['Boat Pose', 'Warrior III', 'Plank Pose', 'Revolved Triangle'] },
  { name: 'Heart Chakra', sanskrit: 'Anahata', meaning: 'Unstruck', color: '#00FF00', position: [0, 0.25, 0], element: 'Air', description: 'Love, compassion, connection, acceptance. Located at the heart center.', yogaPoses: ['Camel Pose', 'Bridge Pose', 'Fish Pose', 'Cobra Pose'] },
  { name: 'Throat Chakra', sanskrit: 'Vishuddha', meaning: 'Purification', color: '#00BFFF', position: [0, 0.75, 0], element: 'Ether/Space', description: 'Communication, self-expression, truth. Located at the throat.', yogaPoses: ['Shoulderstand', 'Plow Pose', 'Fish Pose', 'Lion Pose'] },
  { name: 'Third Eye Chakra', sanskrit: 'Ajna', meaning: 'Command/Perception', color: '#4B0082', position: [0, 1.15, 0.08], element: 'Light', description: 'Intuition, insight, imagination, wisdom. Located between the eyebrows.', yogaPoses: ["Child's Pose", 'Eagle Pose', 'Seated Forward Bend'] },
  { name: 'Crown Chakra', sanskrit: 'Sahasrara', meaning: 'Thousand-Petaled', color: '#8B00FF', position: [0, 1.4, 0], element: 'Consciousness', description: 'Spiritual connection, enlightenment, universal consciousness. Located at crown of head.', yogaPoses: ['Headstand', 'Corpse Pose', 'Lotus Pose'] },
];

export const BONES: AnatomyPart[] = [
  { name: 'Cervical Spine', description: '7 vertebrae supporting the head and neck', position: [0, 0.85, 0], scale: [0.06, 0.2, 0.06], color: '#E8DCC8', geometry: 'cylinder', yogaRelevance: 'Neck alignment in all poses', labelOffset: [0.15, 0, 0] },
  { name: 'Thoracic Spine', description: '12 vertebrae of the upper/mid back, connected to ribs', position: [0, 0.35, 0], scale: [0.07, 0.35, 0.07], color: '#E8DCC8', geometry: 'cylinder', yogaRelevance: 'Spinal extension and rotation', labelOffset: [0.2, 0, 0] },
  { name: 'Lumbar Spine', description: '5 large vertebrae of the lower back', position: [0, -0.25, 0], scale: [0.08, 0.25, 0.08], color: '#E8DCC8', geometry: 'cylinder', yogaRelevance: 'Core support, forward folds, backbends', labelOffset: [0.2, 0, 0] },
  { name: 'Sacrum & Coccyx', description: 'Fused vertebrae at base of spine', position: [0, -0.6, 0], scale: [0.12, 0.15, 0.08], color: '#D4C4A8', geometry: 'box', yogaRelevance: 'Grounding in seated poses' },
  { name: 'Skull', description: 'Cranium protecting the brain', position: [0, 1.2, 0], scale: [0.17, 0.2, 0.19], color: '#F0E6D0', geometry: 'sphere', yogaRelevance: 'Crown of head alignment' },
  { name: 'Ribcage', description: '12 pairs of ribs protecting heart and lungs', position: [0, 0.3, 0], scale: [0.28, 0.35, 0.18], color: '#E0D4BE', geometry: 'sphere', yogaRelevance: 'Breath expansion, side bends' },
  { name: 'Pelvis', description: 'Hip bones — the foundation of the torso', position: [0, -0.75, 0], scale: [0.3, 0.2, 0.18], color: '#D4C4A8', geometry: 'sphere', yogaRelevance: 'Hip openers, standing poses, seated alignment' },
  { name: 'L. Clavicle', description: 'Collarbone connecting shoulder to sternum', position: [-0.2, 0.65, 0.05], scale: [0.04, 0.2, 0.04], rotation: [0, 0, -1.2], color: '#E8DCC8', geometry: 'cylinder' },
  { name: 'R. Clavicle', description: 'Collarbone connecting shoulder to sternum', position: [0.2, 0.65, 0.05], scale: [0.04, 0.2, 0.04], rotation: [0, 0, 1.2], color: '#E8DCC8', geometry: 'cylinder' },
  { name: 'L. Scapula', description: 'Shoulder blade on upper back', position: [-0.2, 0.5, -0.08], scale: [0.12, 0.15, 0.03], color: '#D4C4A8', geometry: 'box', yogaRelevance: 'Shoulder integration, chaturanga' },
  { name: 'R. Scapula', description: 'Shoulder blade on upper back', position: [0.2, 0.5, -0.08], scale: [0.12, 0.15, 0.03], color: '#D4C4A8', geometry: 'box' },
  { name: 'L. Humerus', description: 'Upper arm bone', position: [-0.42, 0.35, 0], scale: [0.04, 0.3, 0.04], color: '#E0D4BE', geometry: 'cylinder', yogaRelevance: 'Arm balances, downward dog', labelOffset: [-0.12, 0, 0] },
  { name: 'R. Humerus', description: 'Upper arm bone', position: [0.42, 0.35, 0], scale: [0.04, 0.3, 0.04], color: '#E0D4BE', geometry: 'cylinder', labelOffset: [0.12, 0, 0] },
  { name: 'L. Radius/Ulna', description: 'Forearm bones', position: [-0.42, 0.0, 0], scale: [0.03, 0.28, 0.03], color: '#E0D4BE', geometry: 'cylinder', labelOffset: [-0.12, 0, 0] },
  { name: 'R. Radius/Ulna', description: 'Forearm bones', position: [0.42, 0.0, 0], scale: [0.03, 0.28, 0.03], color: '#E0D4BE', geometry: 'cylinder', labelOffset: [0.12, 0, 0] },
  { name: 'L. Femur', description: 'Thigh bone — longest bone in the body', position: [-0.15, -1.15, 0], scale: [0.05, 0.38, 0.05], color: '#E0D4BE', geometry: 'cylinder', yogaRelevance: 'Standing poses, hip rotation', labelOffset: [-0.15, 0, 0] },
  { name: 'R. Femur', description: 'Thigh bone — longest bone in the body', position: [0.15, -1.15, 0], scale: [0.05, 0.38, 0.05], color: '#E0D4BE', geometry: 'cylinder', labelOffset: [0.15, 0, 0] },
  { name: 'L. Tibia/Fibula', description: 'Shin bones', position: [-0.15, -1.75, 0], scale: [0.04, 0.35, 0.04], color: '#E0D4BE', geometry: 'cylinder', labelOffset: [-0.12, 0, 0] },
  { name: 'R. Tibia/Fibula', description: 'Shin bones', position: [0.15, -1.75, 0], scale: [0.04, 0.35, 0.04], color: '#E0D4BE', geometry: 'cylinder', labelOffset: [0.12, 0, 0] },
];

export const MUSCLES: AnatomyPart[] = [
  { name: 'L. Deltoid', description: 'Shoulder muscles — abduction, flexion, extension of arm', position: [-0.38, 0.55, 0], scale: [0.1, 0.1, 0.09], color: '#C24B4B', geometry: 'sphere', yogaRelevance: 'Downward Dog, Plank, arm balances', labelOffset: [-0.15, 0.05, 0] },
  { name: 'R. Deltoid', description: 'Shoulder muscles — abduction, flexion, extension of arm', position: [0.38, 0.55, 0], scale: [0.1, 0.1, 0.09], color: '#C24B4B', geometry: 'sphere', labelOffset: [0.15, 0.05, 0] },
  { name: 'Pectoralis Major', description: 'Chest muscles — arm adduction, medial rotation', position: [0, 0.45, 0.1], scale: [0.28, 0.15, 0.08], color: '#B53A3A', geometry: 'box', yogaRelevance: 'Chest openers, push-ups, chaturanga' },
  { name: 'Rectus Abdominis', description: '"Six-pack" — trunk flexion, core stability', position: [0, -0.15, 0.1], scale: [0.16, 0.3, 0.05], color: '#A83232', geometry: 'box', yogaRelevance: 'Core engagement in all poses, boat pose' },
  { name: 'L. Obliques', description: 'Side abdominals — rotation and lateral flexion', position: [-0.18, -0.15, 0.05], scale: [0.08, 0.25, 0.08], color: '#9E2E2E', geometry: 'box', yogaRelevance: 'Twists, side bends, revolved poses', labelOffset: [-0.15, 0, 0] },
  { name: 'R. Obliques', description: 'Side abdominals — rotation and lateral flexion', position: [0.18, -0.15, 0.05], scale: [0.08, 0.25, 0.08], color: '#9E2E2E', geometry: 'box', labelOffset: [0.15, 0, 0] },
  { name: 'Trapezius', description: 'Upper back/neck — scapular movement, head extension', position: [0, 0.55, -0.08], scale: [0.32, 0.2, 0.05], color: '#B8413F', geometry: 'box', yogaRelevance: 'Shoulder draws down and back' },
  { name: 'Latissimus Dorsi', description: 'Large back muscle — arm extension, adduction', position: [0, 0.15, -0.1], scale: [0.3, 0.3, 0.05], color: '#A03838', geometry: 'box', yogaRelevance: 'Downward Dog, pull-up motions' },
  { name: 'Erector Spinae', description: 'Deep back muscles along spine — extension, posture', position: [0, 0.05, -0.06], scale: [0.1, 0.5, 0.05], color: '#8B2E2E', geometry: 'box', yogaRelevance: 'Backbends, spinal integrity' },
  { name: 'L. Gluteus Max.', description: 'Largest muscle — hip extension, external rotation', position: [-0.12, -0.75, -0.08], scale: [0.14, 0.15, 0.1], color: '#C04040', geometry: 'sphere', yogaRelevance: 'Standing poses, bridge, warrior', labelOffset: [-0.18, 0, 0] },
  { name: 'R. Gluteus Max.', description: 'Largest muscle — hip extension, external rotation', position: [0.12, -0.75, -0.08], scale: [0.14, 0.15, 0.1], color: '#C04040', geometry: 'sphere', labelOffset: [0.18, 0, 0] },
  { name: 'L. Quadriceps', description: 'Front thigh — knee extension, hip flexion', position: [-0.15, -1.1, 0.05], scale: [0.09, 0.3, 0.09], color: '#C84848', geometry: 'cylinder', yogaRelevance: 'Warriors, chair pose, lunges', labelOffset: [-0.15, 0, 0] },
  { name: 'R. Quadriceps', description: 'Front thigh — knee extension, hip flexion', position: [0.15, -1.1, 0.05], scale: [0.09, 0.3, 0.09], color: '#C84848', geometry: 'cylinder', labelOffset: [0.15, 0, 0] },
  { name: 'L. Hamstrings', description: 'Back thigh — knee flexion, hip extension', position: [-0.15, -1.15, -0.05], scale: [0.08, 0.3, 0.07], color: '#A83838', geometry: 'cylinder', yogaRelevance: 'Forward folds, splits', labelOffset: [-0.15, 0, 0] },
  { name: 'R. Hamstrings', description: 'Back thigh — knee flexion, hip extension', position: [0.15, -1.15, -0.05], scale: [0.08, 0.3, 0.07], color: '#A83838', geometry: 'cylinder', labelOffset: [0.15, 0, 0] },
  { name: 'L. Psoas', description: 'Deep hip flexor connecting spine to femur', position: [-0.08, -0.55, 0.05], scale: [0.04, 0.25, 0.04], color: '#8B2828', geometry: 'cylinder', yogaRelevance: 'Hip flexion, low lunge, crescent', labelOffset: [-0.12, 0, 0] },
  { name: 'R. Psoas', description: 'Deep hip flexor connecting spine to femur', position: [0.08, -0.55, 0.05], scale: [0.04, 0.25, 0.04], color: '#8B2828', geometry: 'cylinder', labelOffset: [0.12, 0, 0] },
  { name: 'L. Biceps', description: 'Front upper arm — elbow flexion, supination', position: [-0.42, 0.35, 0.03], scale: [0.06, 0.14, 0.06], color: '#C04848', geometry: 'sphere', labelOffset: [-0.12, 0, 0] },
  { name: 'R. Biceps', description: 'Front upper arm — elbow flexion, supination', position: [0.42, 0.35, 0.03], scale: [0.06, 0.14, 0.06], color: '#C04848', geometry: 'sphere', labelOffset: [0.12, 0, 0] },
  { name: 'L. Calves', description: 'Gastrocnemius/soleus — plantar flexion', position: [-0.15, -1.7, -0.03], scale: [0.06, 0.2, 0.06], color: '#B84040', geometry: 'cylinder', yogaRelevance: 'Downward Dog heel press, balance', labelOffset: [-0.12, 0, 0] },
  { name: 'R. Calves', description: 'Gastrocnemius/soleus — plantar flexion', position: [0.15, -1.7, -0.03], scale: [0.06, 0.2, 0.06], color: '#B84040', geometry: 'cylinder', labelOffset: [0.12, 0, 0] },
  { name: 'L. Adductors', description: 'Inner thigh — hip adduction, stabilization', position: [-0.1, -1.05, 0.02], scale: [0.06, 0.25, 0.06], color: '#A04040', geometry: 'cylinder', yogaRelevance: 'Wide-legged poses, side lunges', labelOffset: [-0.12, 0, 0] },
  { name: 'R. Adductors', description: 'Inner thigh — hip adduction, stabilization', position: [0.1, -1.05, 0.02], scale: [0.06, 0.25, 0.06], color: '#A04040', geometry: 'cylinder', labelOffset: [0.12, 0, 0] },
  { name: 'Transverse Abdominis', description: 'Deepest core layer — "corset muscle", spinal stability', position: [0, -0.2, 0.06], scale: [0.22, 0.2, 0.03], color: '#882828', geometry: 'box', yogaRelevance: 'Uddiyana bandha, core engagement' },
  { name: 'L. Piriformis', description: 'Deep hip rotator under glutes', position: [-0.1, -0.78, -0.04], scale: [0.08, 0.04, 0.05], color: '#882828', geometry: 'sphere', yogaRelevance: 'Pigeon pose, hip openers', labelOffset: [-0.14, 0, 0] },
  { name: 'R. Piriformis', description: 'Deep hip rotator under glutes', position: [0.1, -0.78, -0.04], scale: [0.08, 0.04, 0.05], color: '#882828', geometry: 'sphere', labelOffset: [0.14, 0, 0] },
];

export const ORGANS: AnatomyPart[] = [
  { name: 'Brain', description: 'Central nervous system control center', position: [0, 1.2, 0], scale: [0.13, 0.12, 0.14], color: '#E8A0B0', geometry: 'sphere', yogaRelevance: 'Inversions increase blood flow to brain' },
  { name: 'Heart', description: 'Pumps blood through the body — about the size of a fist', position: [-0.05, 0.35, 0.05], scale: [0.08, 0.08, 0.07], color: '#CC1133', geometry: 'sphere', yogaRelevance: 'Heart openers, backbends, pranayama' },
  { name: 'Left Lung', description: 'Gas exchange — smaller (2 lobes) to make room for heart', position: [-0.13, 0.35, 0], scale: [0.1, 0.18, 0.1], color: '#E8A8B8', geometry: 'sphere', yogaRelevance: 'Pranayama, rib expansion, side bends' },
  { name: 'Right Lung', description: 'Gas exchange — larger (3 lobes)', position: [0.13, 0.35, 0], scale: [0.11, 0.18, 0.1], color: '#E8A8B8', geometry: 'sphere' },
  { name: 'Liver', description: 'Largest internal organ — detoxification, bile production', position: [0.12, 0.0, 0.05], scale: [0.14, 0.08, 0.08], color: '#7A3B1E', geometry: 'sphere', yogaRelevance: 'Twists stimulate and "wring out" organs' },
  { name: 'Stomach', description: 'Digestion — breaks down food with acid and enzymes', position: [-0.08, -0.05, 0.05], scale: [0.1, 0.08, 0.07], color: '#E8956E', geometry: 'sphere', yogaRelevance: 'Twists aid digestion, agni stoke' },
  { name: 'Left Kidney', description: 'Filters blood, produces urine, regulates fluid balance', position: [-0.1, -0.15, -0.05], scale: [0.05, 0.07, 0.04], color: '#7B1818', geometry: 'sphere' },
  { name: 'Right Kidney', description: 'Filters blood, produces urine, regulates fluid balance', position: [0.1, -0.18, -0.05], scale: [0.05, 0.07, 0.04], color: '#7B1818', geometry: 'sphere' },
  { name: 'Intestines', description: 'Small and large intestine — nutrient absorption and waste', position: [0, -0.45, 0.05], scale: [0.18, 0.15, 0.08], color: '#CDA882', geometry: 'sphere', yogaRelevance: 'Twists, forward folds aid digestion' },
  { name: 'Bladder', description: 'Stores urine produced by the kidneys', position: [0, -0.7, 0.08], scale: [0.06, 0.05, 0.05], color: '#D4AA30', geometry: 'sphere' },
  { name: 'Thyroid', description: 'Butterfly-shaped gland — metabolism, growth hormones', position: [0, 0.75, 0.06], scale: [0.06, 0.03, 0.03], color: '#D44030', geometry: 'sphere', yogaRelevance: 'Shoulderstand stimulates thyroid' },
  { name: 'Diaphragm', description: 'Primary breathing muscle — dome-shaped sheet below lungs', position: [0, 0.1, 0], scale: [0.22, 0.03, 0.14], color: '#D47050', geometry: 'cylinder', yogaRelevance: 'Foundation of pranayama and breath work' },
];

export const CIRCULATORY: AnatomyPart[] = [
  { name: 'Aorta', description: 'Largest artery — carries oxygenated blood from heart', position: [0.02, 0.1, 0], scale: [0.025, 0.45, 0.025], color: '#DD2020', geometry: 'cylinder' },
  { name: 'Abdominal Aorta', description: 'Aorta descending through abdomen', position: [0.02, -0.5, 0], scale: [0.02, 0.3, 0.02], color: '#DD2020', geometry: 'cylinder' },
  { name: 'Vena Cava', description: 'Largest vein — returns deoxygenated blood to heart', position: [-0.02, 0.1, -0.02], scale: [0.025, 0.45, 0.025], color: '#2244AA', geometry: 'cylinder' },
  { name: 'L. Carotid Artery', description: 'Supplies blood to the brain', position: [-0.06, 0.85, 0.03], scale: [0.015, 0.2, 0.015], color: '#DD2020', geometry: 'cylinder' },
  { name: 'R. Carotid Artery', description: 'Supplies blood to the brain', position: [0.06, 0.85, 0.03], scale: [0.015, 0.2, 0.015], color: '#DD2020', geometry: 'cylinder' },
  { name: 'L. Femoral Artery', description: 'Major artery supplying the leg', position: [-0.1, -1.15, 0.03], scale: [0.015, 0.4, 0.015], color: '#DD2020', geometry: 'cylinder' },
  { name: 'R. Femoral Artery', description: 'Major artery supplying the leg', position: [0.1, -1.15, 0.03], scale: [0.015, 0.4, 0.015], color: '#DD2020', geometry: 'cylinder' },
  { name: 'L. Brachial Artery', description: 'Main artery of the upper arm', position: [-0.4, 0.3, 0.02], scale: [0.012, 0.25, 0.012], color: '#DD2020', geometry: 'cylinder' },
  { name: 'R. Brachial Artery', description: 'Main artery of the upper arm', position: [0.4, 0.3, 0.02], scale: [0.012, 0.25, 0.012], color: '#DD2020', geometry: 'cylinder' },
  { name: 'Pulmonary Arteries', description: 'Carry deoxygenated blood from heart to lungs', position: [0, 0.4, 0.04], scale: [0.1, 0.015, 0.015], color: '#2244AA', geometry: 'cylinder', rotation: [0, 0, Math.PI / 2] },
  { name: 'L. Jugular Vein', description: 'Returns blood from head to heart', position: [-0.08, 0.85, -0.02], scale: [0.012, 0.2, 0.012], color: '#2244AA', geometry: 'cylinder' },
  { name: 'R. Jugular Vein', description: 'Returns blood from head to heart', position: [0.08, 0.85, -0.02], scale: [0.012, 0.2, 0.012], color: '#2244AA', geometry: 'cylinder' },
];

export const FASCIA: AnatomyPart[] = [
  { name: 'Thoracolumbar Fascia', description: 'Diamond-shaped sheet connecting lats, glutes, and core — critical for load transfer between upper and lower body', position: [0, -0.1, -0.08], scale: [0.28, 0.35, 0.02], color: '#D4CCE0', geometry: 'box', yogaRelevance: 'Engaged in all twists, forward folds, and backbends', labelOffset: [0.2, 0, 0] },
  { name: 'Plantar Fascia (L)', description: 'Thick band along sole of foot — maintains arch, absorbs shock', position: [-0.15, -2.25, 0.03], scale: [0.05, 0.08, 0.01], color: '#C8BCD8', geometry: 'box', labelOffset: [-0.12, 0, 0] },
  { name: 'Plantar Fascia (R)', description: 'Thick band along sole of foot — maintains arch, absorbs shock', position: [0.15, -2.25, 0.03], scale: [0.05, 0.08, 0.01], color: '#C8BCD8', geometry: 'box', labelOffset: [0.12, 0, 0] },
  { name: 'IT Band (L)', description: 'Iliotibial band — thick lateral thigh fascia from hip to knee, stabilizes leg', position: [-0.22, -1.15, 0], scale: [0.02, 0.45, 0.04], color: '#D0C4E0', geometry: 'box', yogaRelevance: 'Warrior poses, side stretches, pigeon', labelOffset: [-0.15, 0, 0] },
  { name: 'IT Band (R)', description: 'Iliotibial band — thick lateral thigh fascia from hip to knee', position: [0.22, -1.15, 0], scale: [0.02, 0.45, 0.04], color: '#D0C4E0', geometry: 'box', labelOffset: [0.15, 0, 0] },
  { name: 'Abdominal Fascia', description: 'Layered sheets encasing the abdominal muscles and protecting organs', position: [0, -0.35, 0.1], scale: [0.22, 0.25, 0.01], color: '#C8BCD8', geometry: 'box', yogaRelevance: 'Core engagement, uddiyana bandha' },
  { name: 'Pectoral Fascia', description: 'Thin sheet over the chest muscles', position: [0, 0.38, 0.1], scale: [0.26, 0.14, 0.01], color: '#D4CCE0', geometry: 'box', yogaRelevance: 'Heart openers, backbends, chaturanga' },
  { name: 'Cervical Fascia', description: 'Multi-layered wrapping of the neck — surrounds muscles, vessels, thyroid', position: [0, 0.82, 0.02], scale: [0.1, 0.12, 0.1], color: '#C8BCD8', geometry: 'sphere', yogaRelevance: 'Neck releases, shoulderstand, fish pose' },
  { name: 'Fascia Lata (L)', description: 'Deep fascia of the thigh — stocking-like wrap enclosing all thigh muscles', position: [-0.15, -1.1, 0], scale: [0.1, 0.4, 0.1], color: '#D0C4E0', geometry: 'cylinder', labelOffset: [-0.14, 0, 0] },
  { name: 'Fascia Lata (R)', description: 'Deep fascia of the thigh', position: [0.15, -1.1, 0], scale: [0.1, 0.4, 0.1], color: '#D0C4E0', geometry: 'cylinder', labelOffset: [0.14, 0, 0] },
  { name: 'Brachial Fascia (L)', description: 'Deep fascia of upper arm — separates biceps and triceps compartments', position: [-0.42, 0.35, 0], scale: [0.07, 0.18, 0.07], color: '#C8BCD8', geometry: 'cylinder', labelOffset: [-0.12, 0, 0] },
  { name: 'Brachial Fascia (R)', description: 'Deep fascia of upper arm', position: [0.42, 0.35, 0], scale: [0.07, 0.18, 0.07], color: '#C8BCD8', geometry: 'cylinder', labelOffset: [0.12, 0, 0] },
];
