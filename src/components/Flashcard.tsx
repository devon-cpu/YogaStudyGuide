import React, { useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Shuffle } from 'lucide-react';
import { YogaPose } from '../types';
import { shuffleArray } from '../utils/poses';
import { highlightCue, countOppositionalCues } from '../utils/cue-highlighter';
import { getPoseImage } from '../utils/pose-images';

interface FlashcardProps {
  poses: YogaPose[];
}

export const Flashcard: React.FC<FlashcardProps> = ({ poses }) => {
  const [deck, setDeck] = useState<YogaPose[]>(poses);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showCues, setShowCues] = useState(false);

  const pose = deck[index];

  const next = useCallback(() => {
    setFlipped(false);
    setShowCues(false);
    setIndex((i) => (i + 1) % deck.length);
  }, [deck.length]);

  const prev = useCallback(() => {
    setFlipped(false);
    setShowCues(false);
    setIndex((i) => (i - 1 + deck.length) % deck.length);
  }, [deck.length]);

  const shuffle = useCallback(() => {
    setDeck(shuffleArray(poses));
    setIndex(0);
    setFlipped(false);
    setShowCues(false);
  }, [poses]);

  return (
    <div className="flex flex-col items-center gap-4 p-4">
      <div className="flex items-center gap-2 text-sm text-base-content/60">
        <span>{index + 1} / {deck.length}</span>
        <button className="btn btn-ghost btn-xs" onClick={shuffle}>
          <Shuffle size={14} /> Shuffle
        </button>
      </div>

      <div
        className="card bg-base-200 w-full max-w-md cursor-pointer select-none shadow-lg transition-all duration-300 hover:shadow-xl"
        onClick={() => setFlipped(!flipped)}
      >
        <div className="card-body items-center text-center">
          <div className="flex gap-2 mb-2 flex-wrap justify-center">
            <span className="badge badge-primary badge-sm">{pose.category}</span>
            <span className="badge badge-secondary badge-sm">{pose.difficulty}</span>
            <span className="badge badge-ghost badge-sm">{pose.cues.length} cue{pose.cues.length !== 1 ? 's' : ''}</span>
          </div>

          {getPoseImage(pose.id) && (
            <div className="mb-3">
              <img
                src={getPoseImage(pose.id)}
                alt={pose.english}
                className="rounded-lg max-h-48 object-contain"
              />
            </div>
          )}

          {!flipped ? (
            <>
              <h2 className="card-title text-2xl mb-1">{pose.english}</h2>
              <p className="text-base-content/50 text-sm">Tap to reveal Sanskrit</p>
            </>
          ) : (
            <>
              <p className="text-base-content/60 text-sm mb-1">{pose.english}</p>
              <h2 className="card-title text-2xl text-primary">{pose.sanskrit}</h2>
              <p className="text-sm text-base-content/60 mt-2">{pose.benefits}</p>
            </>
          )}
        </div>
      </div>

      <button className="btn btn-outline btn-sm" onClick={() => setShowCues(!showCues)}>
        {showCues ? 'Hide Cues' : 'Show Cues'}
      </button>

      {showCues && (
        <div className="card bg-base-200 w-full max-w-md">
          <div className="card-body p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-sm">Alignment Cues:</h3>
              {countOppositionalCues(pose.cues) > 0 && (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-info font-semibold">↑ action A</span>
                  <span className="text-base-content/40">/</span>
                  <span className="text-warning font-semibold">↓ action B</span>
                </div>
              )}
            </div>
            <ol className="list-decimal list-inside space-y-1.5 text-sm text-base-content/80">
              {pose.cues.map((cue, i) => (
                <li key={i}>{highlightCue(cue)}</li>
              ))}
            </ol>
          </div>
        </div>
      )}

      <div className="flex gap-2">
        <button className="btn btn-ghost" onClick={prev}>
          <ChevronLeft size={20} /> Prev
        </button>
        <button className="btn btn-ghost" onClick={() => { setFlipped(false); setShowCues(false); setIndex(0); }}>
          <RotateCcw size={16} /> Reset
        </button>
        <button className="btn btn-ghost" onClick={next}>
          Next <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};
