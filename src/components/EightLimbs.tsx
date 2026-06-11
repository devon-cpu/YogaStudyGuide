import React, { useState } from 'react';

interface Limb {
  number: number;
  sanskrit: string;
  english: string;
  description: string;
  emoji: string;
  color: string;
  items?: { sanskrit: string; english: string; description: string }[];
  details?: string;
}

const LIMBS: Limb[] = [
  {
    number: 1, sanskrit: 'Yama', english: 'Ethical Restraints',
    description: 'Universal moral disciplines — how we relate to the world around us.',
    emoji: '⚖️', color: '#ef4444',
    items: [
      { sanskrit: 'Ahiṃsā', english: 'Non-violence', description: 'Non-harming in thought, word, and deed toward all living beings, including oneself.' },
      { sanskrit: 'Satya', english: 'Truthfulness', description: 'Commitment to truth in speech and action, balanced with compassion.' },
      { sanskrit: 'Asteya', english: 'Non-stealing', description: 'Not taking what is not freely given — including time, energy, ideas, and material possessions.' },
      { sanskrit: 'Brahmacharya', english: 'Right use of energy', description: 'Wise use of vital energy; often interpreted as moderation and directing energy toward spiritual growth.' },
      { sanskrit: 'Aparigraha', english: 'Non-possessiveness', description: 'Letting go of greed and attachment; taking only what is necessary and releasing the rest.' },
    ],
  },
  {
    number: 2, sanskrit: 'Niyama', english: 'Personal Observances',
    description: 'Inner disciplines and self-care practices — how we relate to ourselves.',
    emoji: '✨', color: '#f97316',
    items: [
      { sanskrit: 'Śaucha', english: 'Cleanliness / Purity', description: 'Purity of body, mind, and environment.' },
      { sanskrit: 'Santoṣa', english: 'Contentment', description: 'Finding peace and gratitude with what is, without craving more or different circumstances.' },
      { sanskrit: 'Tapas', english: 'Discipline / Heat', description: 'Self-discipline, burning enthusiasm, and the willingness to do the work that leads to transformation.' },
      { sanskrit: 'Svādhyāya', english: 'Self-study', description: "Study of sacred texts and self-reflection; turning awareness inward to understand one's true nature." },
      { sanskrit: 'Īśvara Praṇidhāna', english: 'Surrender to a higher power', description: 'Devotion, humility, and letting go of the ego; trusting the process and something greater than oneself.' },
    ],
  },
  {
    number: 3, sanskrit: 'Āsana', english: 'Physical Postures',
    description: 'The physical practice of yoga poses — preparing the body to sit comfortably in meditation.',
    emoji: '🧘', color: '#eab308',
    details: "In Patañjali's Yoga Sūtras, Āsana is described as \"sthira sukham āsanam\" — the posture should be steady (sthira) and comfortable (sukha). Originally referring to a seated meditation position, Āsana has evolved into the diverse physical practice we know today.",
  },
  {
    number: 4, sanskrit: 'Prāṇāyāma', english: 'Breath Control',
    description: 'Regulation and extension of the breath — the bridge between body and mind.',
    emoji: '🌬️', color: '#22c55e',
    details: 'Prāṇa means life force or vital energy; āyāma means extension or expansion. Through conscious breathing techniques, practitioners learn to control the flow of prāṇa. Common practices include Ujjāyī, Nāḍī Śodhana, and Kapālabhāti.',
  },
  {
    number: 5, sanskrit: 'Pratyāhāra', english: 'Withdrawal of the Senses',
    description: 'Turning the senses inward — detaching from external stimuli to cultivate inner awareness.',
    emoji: '🐢', color: '#14b8a6',
    details: "Pratyāhāra is the pivotal limb between the outer practices and the inner practices. Like a turtle drawing its limbs into its shell, the practitioner withdraws attention from external distractions. It is the gateway to meditation.",
  },
  {
    number: 6, sanskrit: 'Dhāraṇā', english: 'Concentration',
    description: 'Single-pointed focus — fixing the mind on one object, thought, or point of awareness.',
    emoji: '🎯', color: '#3b82f6',
    details: 'Dhāraṇā is the practice of binding the mind to a single point of focus — a candle flame, the breath, a mantra, a chakra, or any chosen object. This sustained effort strengthens the "muscle" of attention.',
  },
  {
    number: 7, sanskrit: 'Dhyāna', english: 'Meditation',
    description: 'Unbroken flow of awareness — when concentration becomes effortless and continuous.',
    emoji: '🌕', color: '#8b5cf6',
    details: 'Dhyāna is the natural deepening of dhāraṇā. Where concentration requires effort, meditation is an uninterrupted stream of awareness toward the object of focus. The meditator becomes absorbed in the present moment.',
  },
  {
    number: 8, sanskrit: 'Samādhi', english: 'Enlightenment / Union',
    description: 'Complete absorption — the merging of the self with the object of meditation; pure awareness.',
    emoji: '⭐', color: '#d946ef',
    details: "Samādhi is the culmination of the yogic path — a state of complete absorption where the distinction between the meditator, the act of meditation, and the object of meditation dissolves. Patañjali describes levels of samādhi, from savikalpa (with thought) to nirvikalpa (beyond thought).",
  },
];

export const EightLimbs: React.FC = () => {
  const [expandedLimb, setExpandedLimb] = useState<number | null>(null);
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  const toggleLimb = (num: number) => {
    setExpandedLimb(expandedLimb === num ? null : num);
    setExpandedItem(null);
  };

  return (
    <div className="p-4">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold">Aṣṭāṅga: The Eight Limbs of Yoga</h1>
        <p className="text-base-content/60 mt-1">From Patañjali's Yoga Sūtras — the eightfold path to liberation</p>
      </div>

      <div className="flex justify-center mb-8 overflow-x-auto">
        <div className="flex items-center gap-1 px-2">
          {LIMBS.map((limb, i) => (
            <React.Fragment key={limb.number}>
              <button
                onClick={() => toggleLimb(limb.number)}
                className="flex flex-col items-center gap-1 p-2 rounded-lg transition-all hover:bg-base-200 min-w-[60px]"
                style={{ outline: expandedLimb === limb.number ? `2px solid ${limb.color}` : 'none', outlineOffset: '2px' }}
              >
                <span className="text-xl">{limb.emoji}</span>
                <span className="text-[10px] font-medium text-base-content/70 leading-tight text-center">{limb.sanskrit}</span>
              </button>
              {i < LIMBS.length - 1 && <span className="text-base-content/20 text-xs">→</span>}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="flex gap-4 mb-4 text-xs text-base-content/50 font-medium px-1">
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-warning"></span> Outer practices (Bahiraṅga) — Limbs 1–4</div>
        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-info"></span> Inner practices (Antaraṅga) — Limbs 5–8</div>
      </div>

      <div className="space-y-3">
        {LIMBS.map((limb) => {
          const isOpen = expandedLimb === limb.number;
          const isOuter = limb.number <= 4;
          return (
            <div key={limb.number} className="rounded-xl border border-base-300 overflow-hidden transition-all" style={{ borderLeftWidth: '4px', borderLeftColor: limb.color }}>
              <button onClick={() => toggleLimb(limb.number)} className="w-full flex items-center gap-3 p-4 text-left hover:bg-base-200 transition-colors">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0" style={{ background: limb.color }}>
                  {limb.number}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-lg">{limb.sanskrit}</span>
                    <span className="text-base-content/50">—</span>
                    <span className="text-base-content/70">{limb.english}</span>
                    <span className={`badge badge-xs ${isOuter ? 'badge-warning' : 'badge-info'} badge-outline`}>{isOuter ? 'outer' : 'inner'}</span>
                  </div>
                  <p className="text-sm text-base-content/60 mt-0.5">{limb.description}</p>
                </div>
                <span className="text-base-content/30 text-xl shrink-0">{isOpen ? '−' : '+'}</span>
              </button>

              {isOpen && (
                <div className="px-4 pb-4 pt-0">
                  {limb.items && (
                    <div className="space-y-2 ml-11">
                      {limb.items.map((item, idx) => {
                        const itemKey = `${limb.number}-${idx}`;
                        const itemOpen = expandedItem === itemKey;
                        return (
                          <div key={idx} className="rounded-lg bg-base-200/50 overflow-hidden">
                            <button onClick={() => setExpandedItem(itemOpen ? null : itemKey)} className="w-full flex items-start gap-2 p-3 text-left hover:bg-base-200 transition-colors">
                              <span className="text-base-content/40 text-sm font-mono mt-0.5">{idx + 1}.</span>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="font-semibold" style={{ color: limb.color }}>{item.sanskrit}</span>
                                  <span className="text-base-content/40">·</span>
                                  <span className="text-base-content/70 text-sm">{item.english}</span>
                                </div>
                              </div>
                              <span className="text-base-content/30 text-sm shrink-0">{itemOpen ? '−' : '+'}</span>
                            </button>
                            {itemOpen && (
                              <div className="px-3 pb-3 ml-6">
                                <p className="text-sm text-base-content/70 leading-relaxed">{item.description}</p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                  {limb.details && (
                    <div className="ml-11 bg-base-200/50 rounded-lg p-4">
                      <p className="text-sm text-base-content/70 leading-relaxed">{limb.details}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-8 p-4 bg-base-200/50 rounded-xl text-center">
        <p className="text-sm text-base-content/60 italic">"Yogaś citta-vṛtti-nirodhaḥ" — Yoga is the cessation of the fluctuations of the mind.</p>
        <p className="text-xs text-base-content/40 mt-1">— Yoga Sūtra 1.2</p>
      </div>
    </div>
  );
};
