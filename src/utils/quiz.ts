import { YogaPose, QuizQuestion, QuizMode } from '../types';
import { shuffleArray } from './poses';

function pickOptions(correct: string, allOptions: string[], count = 4): string[] {
  const others = allOptions.filter((o) => o !== correct);
  const shuffledOthers = shuffleArray(others).slice(0, count - 1);
  return shuffleArray([correct, ...shuffledOthers]);
}

export function generateQuiz(
  poses: YogaPose[],
  mode: QuizMode,
  count: number = 10,
): QuizQuestion[] {
  const allEnglish = poses.map((p) => p.english);
  const allSanskrit = poses.map((p) => p.sanskrit);
  const shuffledPoses = shuffleArray(poses).slice(0, count);

  return shuffledPoses.map((pose) => {
    let questionType: QuizQuestion['questionType'];

    if (mode === 'mixed') {
      const types: QuizQuestion['questionType'][] = [
        'english-to-sanskrit',
        'sanskrit-to-english',
        'cues-to-pose',
      ];
      questionType = types[Math.floor(Math.random() * types.length)];
    } else {
      questionType = mode;
    }

    let options: string[];
    let correctAnswer: string;

    switch (questionType) {
      case 'english-to-sanskrit':
        correctAnswer = pose.sanskrit;
        options = pickOptions(correctAnswer, allSanskrit);
        break;
      case 'sanskrit-to-english':
        correctAnswer = pose.english;
        options = pickOptions(correctAnswer, allEnglish);
        break;
      case 'cues-to-pose':
        correctAnswer = pose.english;
        options = pickOptions(correctAnswer, allEnglish);
        break;
    }

    return { pose, questionType, options, correctAnswer };
  });
}
