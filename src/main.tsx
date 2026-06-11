import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { BookOpen, Brain, List, Layers, Video, Mic, Activity } from 'lucide-react';
import { StudyMode } from './types';
import { YOGA_POSES } from './utils/poses';
import { Flashcard } from './components/Flashcard';
import { Quiz } from './components/Quiz';
import { Browse } from './components/Browse';
import { Sequences } from './components/Sequences';
import { VideoLab } from './components/VideoLab';
import { VoiceRecorder } from './components/VoiceRecorder';
import { Anatomy3D } from './components/Anatomy3D';
import { EightLimbs } from './components/EightLimbs';

const TABS: { mode: StudyMode; label: string; icon: React.ReactNode }[] = [
  { mode: 'flashcards', label: 'Flashcards', icon: <BookOpen size={16} /> },
  { mode: 'quiz', label: 'Quiz', icon: <Brain size={16} /> },
  { mode: 'browse', label: 'Browse', icon: <List size={16} /> },
  { mode: 'sequences', label: 'Sequences', icon: <Layers size={16} /> },
  { mode: 'videolab', label: 'Video Lab', icon: <Video size={16} /> },
  { mode: 'recorder', label: 'Record', icon: <Mic size={16} /> },
  { mode: 'anatomy', label: 'Anatomy', icon: <Activity size={16} /> },
  { mode: 'eightlimbs', label: '8 Limbs', icon: <BookOpen size={16} /> },
];

const App: React.FC = () => {
  const [mode, setMode] = useState<StudyMode>('flashcards');

  return (
    <div className="min-h-screen bg-base-100">
      {/* Tab bar */}
      <div className="flex justify-center border-b border-base-300 bg-base-100 sticky top-0 z-10">
        <div role="tablist" className="tabs tabs-bordered">
          {TABS.map((tab) => (
            <button
              key={tab.mode}
              role="tab"
              className={`tab gap-1.5 ${mode === tab.mode ? 'tab-active' : ''}`}
              onClick={() => setMode(tab.mode)}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className={mode === 'anatomy' ? '' : 'max-w-2xl mx-auto pb-8'}>
        {mode === 'flashcards' && <Flashcard poses={YOGA_POSES} />}
        {mode === 'quiz' && <Quiz poses={YOGA_POSES} />}
        {mode === 'browse' && <Browse poses={YOGA_POSES} />}
        {mode === 'sequences' && <Sequences poses={YOGA_POSES} />}
        {mode === 'videolab' && <VideoLab />}
        {mode === 'recorder' && <VoiceRecorder />}
        {mode === 'anatomy' && <Anatomy3D />}
        {mode === 'eightlimbs' && <EightLimbs />}
      </div>
    </div>
  );
};

createRoot(document.getElementById('root')!).render(<App />);
