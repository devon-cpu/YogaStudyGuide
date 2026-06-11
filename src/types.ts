export interface YogaPose {
  id: number;
  english: string;
  sanskrit: string;
  category: string;
  cues: string[];
  benefits: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

export type QuizMode = 'english-to-sanskrit' | 'sanskrit-to-english' | 'cues-to-pose' | 'mixed';
export type StudyMode = 'flashcards' | 'quiz' | 'browse' | 'sequences' | 'videolab' | 'recorder' | 'anatomy' | 'eightlimbs';

export interface Sequence {
  id: number;
  name: string;
  description: string;
  created_at: string;
}

export interface SequencePose {
  sequence_id: number;
  pose_id: number;
  position: number;
  section_label?: string | null;
}

export interface VideoJob {
  id: string;
  filename: string;
  status: 'uploading' | 'processing' | 'done' | 'error';
  transcript?: string;
  overview?: string;
  error_message?: string;
  created_at: string;
}

export interface QuizQuestion {
  pose: YogaPose;
  questionType: 'english-to-sanskrit' | 'sanskrit-to-english' | 'cues-to-pose';
  options: string[];
  correctAnswer: string;
}

export interface QuizState {
  questions: QuizQuestion[];
  currentIndex: number;
  score: number;
  answered: boolean;
  selectedAnswer: string | null;
  finished: boolean;
}
