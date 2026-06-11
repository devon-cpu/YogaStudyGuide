import React, { useState } from 'react';
import { Trophy, RefreshCw, ArrowRight } from 'lucide-react';
import { YogaPose, QuizMode, QuizState, QuizQuestion } from '../types';
import { generateQuiz } from '../utils/quiz';

interface QuizProps {
  poses: YogaPose[];
}

function getQuestionText(q: QuizQuestion): string {
  switch (q.questionType) {
    case 'english-to-sanskrit': return `What is the Sanskrit name for "${q.pose.english}"?`;
    case 'sanskrit-to-english': return `What is the English name for "${q.pose.sanskrit}"?`;
    case 'cues-to-pose': return 'Which pose matches these cues?';
  }
}

export const Quiz: React.FC<QuizProps> = ({ poses }) => {
  const [mode, setMode] = useState<QuizMode>('mixed');
  const [questionCount, setQuestionCount] = useState(10);
  const [state, setState] = useState<QuizState | null>(null);

  const startQuiz = () => {
    const questions = generateQuiz(poses, mode, Math.min(questionCount, poses.length));
    setState({ questions, currentIndex: 0, score: 0, answered: false, selectedAnswer: null, finished: false });
  };

  const selectAnswer = (answer: string) => {
    if (!state || state.answered) return;
    const correct = answer === state.questions[state.currentIndex].correctAnswer;
    setState({ ...state, answered: true, selectedAnswer: answer, score: correct ? state.score + 1 : state.score });
  };

  const nextQuestion = () => {
    if (!state) return;
    const nextIndex = state.currentIndex + 1;
    if (nextIndex >= state.questions.length) {
      setState({ ...state, finished: true });
    } else {
      setState({ ...state, currentIndex: nextIndex, answered: false, selectedAnswer: null });
    }
  };

  if (!state) {
    return (
      <div className="flex flex-col items-center gap-6 p-4">
        <h2 className="text-xl font-bold">Quiz Setup</h2>
        <div className="form-control w-full max-w-xs">
          <label className="label"><span className="label-text">Quiz Mode</span></label>
          <select className="select select-bordered w-full" value={mode} onChange={(e) => setMode(e.target.value as QuizMode)}>
            <option value="mixed">Mixed (All Types)</option>
            <option value="english-to-sanskrit">English → Sanskrit</option>
            <option value="sanskrit-to-english">Sanskrit → English</option>
            <option value="cues-to-pose">Cues → Pose Name</option>
          </select>
        </div>
        <div className="form-control w-full max-w-xs">
          <label className="label"><span className="label-text">Number of Questions</span></label>
          <input type="range" min={5} max={Math.min(35, poses.length)} value={questionCount} onChange={(e) => setQuestionCount(Number(e.target.value))} className="range range-primary" />
          <div className="text-center text-sm mt-1 text-base-content/60">{questionCount} questions</div>
        </div>
        <button className="btn btn-primary btn-lg" onClick={startQuiz}>Start Quiz</button>
      </div>
    );
  }

  if (state.finished) {
    const pct = Math.round((state.score / state.questions.length) * 100);
    return (
      <div className="flex flex-col items-center gap-4 p-6">
        <Trophy size={48} className="text-warning" />
        <h2 className="text-2xl font-bold">Quiz Complete!</h2>
        <div className="text-5xl font-bold text-primary">{pct}%</div>
        <p className="text-lg">{state.score} / {state.questions.length} correct</p>
        <p className="text-base-content/60 text-sm">
          {pct >= 90 ? 'Namaste! You really know your poses!' : pct >= 70 ? 'Great work! Keep practicing!' : pct >= 50 ? "Good effort! A few more sessions and you'll nail it." : 'Keep studying — every yogi starts somewhere!'}
        </p>
        <div className="flex gap-2 mt-2">
          <button className="btn btn-primary" onClick={startQuiz}><RefreshCw size={16} /> Retry</button>
          <button className="btn btn-ghost" onClick={() => setState(null)}>Change Settings</button>
        </div>
      </div>
    );
  }

  const q = state.questions[state.currentIndex];
  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <div className="w-full max-w-md">
        <div className="flex justify-between text-sm text-base-content/60 mb-1">
          <span>Question {state.currentIndex + 1} / {state.questions.length}</span>
          <span>Score: {state.score}</span>
        </div>
        <progress className="progress progress-primary w-full" value={state.currentIndex + 1} max={state.questions.length} />
      </div>

      <div className="card bg-base-200 w-full max-w-md">
        <div className="card-body">
          <h3 className="card-title text-lg">{getQuestionText(q)}</h3>
          {q.questionType === 'cues-to-pose' && (
            <ul className="list-disc list-inside text-sm text-base-content/70 mt-2 space-y-1">
              {q.pose.cues.slice(0, 4).map((cue, i) => <li key={i}>{cue}</li>)}
            </ul>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 w-full max-w-md">
        {q.options.map((opt) => {
          let btnClass = 'btn btn-outline w-full justify-start text-left';
          if (state.answered) {
            if (opt === q.correctAnswer) btnClass = 'btn btn-success w-full justify-start text-left';
            else if (opt === state.selectedAnswer) btnClass = 'btn btn-error w-full justify-start text-left';
          }
          return (
            <button key={opt} className={btnClass} onClick={() => selectAnswer(opt)} disabled={state.answered}>
              {opt}
            </button>
          );
        })}
      </div>

      {state.answered && state.selectedAnswer !== q.correctAnswer && (
        <div className="alert alert-warning w-full max-w-md shadow-sm">
          <span className="text-lg">💡</span>
          <div><span className="font-semibold">Correct answer:</span> <span>{q.correctAnswer}</span></div>
        </div>
      )}
      {state.answered && state.selectedAnswer === q.correctAnswer && (
        <div className="alert alert-success w-full max-w-md shadow-sm">
          <span className="text-lg">✅</span>
          <span className="font-semibold">Correct! 🎉</span>
        </div>
      )}

      {state.answered && (
        <button className="btn btn-primary" onClick={nextQuestion}>
          {state.currentIndex + 1 >= state.questions.length ? 'See Results' : 'Next'}
          <ArrowRight size={16} />
        </button>
      )}
    </div>
  );
};
