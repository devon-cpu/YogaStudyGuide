import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Search, ChevronDown, ChevronUp, Heart } from 'lucide-react';
import { YogaPose } from '../types';
import { getCategories, getDifficulties } from '../utils/poses';
import { highlightCue, countOppositionalCues } from '../utils/cue-highlighter';
import { getPoseImage } from '../utils/pose-images';

interface BrowseProps {
  poses: YogaPose[];
}

function loadPins(): Set<number> {
  try {
    const stored = localStorage.getItem('yoga_pinned_poses');
    return stored ? new Set(JSON.parse(stored)) : new Set();
  } catch { return new Set(); }
}

function savePins(pins: Set<number>) {
  localStorage.setItem('yoga_pinned_poses', JSON.stringify([...pins]));
}

export const Browse: React.FC<BrowseProps> = ({ poses }) => {
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [difficultyFilter, setDifficultyFilter] = useState('All');
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [pins, setPins] = useState<Set<number>>(new Set());

  useEffect(() => {
    setPins(loadPins());
  }, []);

  const togglePin = useCallback((e: React.MouseEvent, poseId: number) => {
    e.stopPropagation();
    const isPinned = pins.has(poseId);
    const next = new Set(pins);
    if (isPinned) { next.delete(poseId); } else { next.add(poseId); }
    setPins(next);
    savePins(next);
  }, [pins]);

  const categories = useMemo(() => ['All', ...getCategories()], []);
  const difficulties = useMemo(() => ['All', ...getDifficulties()], []);

  const filtered = useMemo(() => {
    return poses.filter((p) => {
      const matchesSearch =
        !search ||
        p.english.toLowerCase().includes(search.toLowerCase()) ||
        p.sanskrit.toLowerCase().includes(search.toLowerCase());
      const matchesCat = categoryFilter === 'All' || p.category === categoryFilter;
      const matchesDiff = difficultyFilter === 'All' || p.difficulty === difficultyFilter;
      return matchesSearch && matchesCat && matchesDiff;
    });
  }, [poses, search, categoryFilter, difficultyFilter]);

  return (
    <div className="flex flex-col gap-3 p-4">
      <label className="input input-bordered flex items-center gap-2">
        <Search className="h-[1em] opacity-50" />
        <input
          type="search"
          className="grow"
          placeholder="Search poses..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </label>

      <div className="flex gap-2 flex-wrap">
        <select
          className="select select-bordered select-sm"
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <select
          className="select select-bordered select-sm"
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
        >
          {difficulties.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        <span className="text-sm text-base-content/60 self-center ml-auto">
          {filtered.length} pose{filtered.length !== 1 ? 's' : ''}
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {filtered.map((pose) => {
          const isOpen = expandedId === pose.id;
          return (
            <div
              key={pose.id}
              className="card bg-base-200 cursor-pointer"
              onClick={() => setExpandedId(isOpen ? null : pose.id)}
            >
              <div className="card-body p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {getPoseImage(pose.id) && (
                      <img
                        src={getPoseImage(pose.id)}
                        alt={pose.english}
                        className="w-10 h-10 rounded object-cover flex-shrink-0"
                      />
                    )}
                    <div>
                      <h3 className="font-semibold">{pose.english}</h3>
                      <p className="text-primary text-sm">{pose.sanskrit}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      className="btn btn-ghost btn-xs"
                      onClick={(e) => togglePin(e, pose.id)}
                      title={pins.has(pose.id) ? 'Unpin' : 'Pin'}
                    >
                      <Heart size={14} className={pins.has(pose.id) ? 'fill-error text-error' : 'opacity-40'} />
                    </button>
                    <span className="badge badge-sm">{pose.category}</span>
                    <span className={`badge badge-sm ${
                      pose.difficulty === 'Beginner' ? 'badge-success' :
                      pose.difficulty === 'Intermediate' ? 'badge-warning' :
                      'badge-error'
                    }`}>
                      {pose.difficulty}
                    </span>
                    <span className="badge badge-ghost badge-sm">{pose.cues.length}</span>
                    {isOpen ? <ChevronUp size={16} className="opacity-60" /> : <ChevronDown size={16} className="opacity-60" />}
                  </div>
                </div>

                {isOpen && (
                  <div className="mt-3 pt-3 border-t border-base-300">
                    {getPoseImage(pose.id) && (
                      <div className="flex justify-center mb-3">
                        <img
                          src={getPoseImage(pose.id)}
                          alt={pose.english}
                          className="rounded-lg max-h-40 object-contain"
                        />
                      </div>
                    )}
                    <p className="text-sm text-base-content/70 mb-3">{pose.benefits}</p>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-sm font-semibold">Alignment Cues:</h4>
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
                )}
              </div>
            </div>
          );
        })}

        {filtered.length === 0 && (
          <div className="text-center text-base-content/50 py-8">
            No poses match your search.
          </div>
        )}
      </div>
    </div>
  );
};
