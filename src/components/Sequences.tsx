import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  Heart, Plus, Trash2, ChevronUp, ChevronDown, Search, Layers,
  GripVertical, Play, Edit3, Check, X, ArrowLeft, Repeat, Bookmark, Tag
} from 'lucide-react';

const MARKER_REPEAT_LEFT = -1;
import { YogaPose, Sequence, SequencePose } from '../types';
import { getPoseImage } from '../utils/pose-images';

interface SequencesProps {
  poses: YogaPose[];
}

type View = 'home' | 'edit-sequence' | 'add-poses';

// ─── localStorage helpers ───────────────────────────────────────────────────

function loadPins(): Set<number> {
  try { return new Set(JSON.parse(localStorage.getItem('yoga_pinned_poses') || '[]')); }
  catch { return new Set(); }
}
function savePins(pins: Set<number>) {
  localStorage.setItem('yoga_pinned_poses', JSON.stringify([...pins]));
}
function loadSequences(): Sequence[] {
  try { return JSON.parse(localStorage.getItem('yoga_sequences') || '[]'); }
  catch { return []; }
}
function saveSequences(seqs: Sequence[]) {
  localStorage.setItem('yoga_sequences', JSON.stringify(seqs));
}
function loadSequencePoses(): SequencePose[] {
  try { return JSON.parse(localStorage.getItem('yoga_sequence_poses') || '[]'); }
  catch { return []; }
}
function saveSequencePoses(sps: SequencePose[]) {
  localStorage.setItem('yoga_sequence_poses', JSON.stringify(sps));
}

// ────────────────────────────────────────────────────────────────────────────

export const Sequences: React.FC<SequencesProps> = ({ poses }) => {
  const [pins, setPins] = useState<Set<number>>(new Set());
  const [sequences, setSequences] = useState<Sequence[]>([]);
  const [sequencePoses, setSequencePoses] = useState<SequencePose[]>([]);
  const [view, setView] = useState<View>('home');
  const [activeSeqId, setActiveSeqId] = useState<number | null>(null);
  const [newSeqName, setNewSeqName] = useState('');
  const [editingNameId, setEditingNameId] = useState<number | null>(null);
  const [editNameValue, setEditNameValue] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedPosition, setSelectedPosition] = useState<number | null>(null);
  const [editingSectionPos, setEditingSectionPos] = useState<number | null>(null);
  const [sectionLabelValue, setSectionLabelValue] = useState('');

  useEffect(() => {
    setPins(loadPins());
    setSequences(loadSequences());
    setSequencePoses(loadSequencePoses());
    setLoading(false);
  }, []);

  const togglePin = useCallback((poseId: number) => {
    const isPinned = pins.has(poseId);
    const next = new Set(pins);
    if (isPinned) { next.delete(poseId); } else { next.add(poseId); }
    setPins(next);
    savePins(next);
  }, [pins]);

  const createSequence = useCallback(() => {
    if (!newSeqName.trim()) return;
    const newSeq: Sequence = {
      id: Date.now(),
      name: newSeqName.trim(),
      description: '',
      created_at: new Date().toISOString(),
    };
    const updated = [newSeq, ...sequences];
    setSequences(updated);
    saveSequences(updated);
    setNewSeqName('');
  }, [newSeqName, sequences]);

  const deleteSequence = useCallback((seqId: number) => {
    const updatedSeqs = sequences.filter(s => s.id !== seqId);
    const updatedSPs = sequencePoses.filter(sp => sp.sequence_id !== seqId);
    setSequences(updatedSeqs);
    setSequencePoses(updatedSPs);
    saveSequences(updatedSeqs);
    saveSequencePoses(updatedSPs);
    if (activeSeqId === seqId) { setActiveSeqId(null); setView('home'); }
  }, [sequences, sequencePoses, activeSeqId]);

  const renameSequence = useCallback((seqId: number) => {
    if (!editNameValue.trim()) return;
    const updated = sequences.map(s => s.id === seqId ? { ...s, name: editNameValue.trim() } : s);
    setSequences(updated);
    saveSequences(updated);
    setEditingNameId(null);
  }, [editNameValue, sequences]);

  const addPoseToSequence = useCallback((seqId: number, poseId: number, afterPosition?: number | null) => {
    const existing = sequencePoses.filter(sp => sp.sequence_id === seqId).sort((a, b) => a.position - b.position);

    let newSPs: SequencePose[];
    let newPos: number;

    if (afterPosition != null) {
      const insertPos = afterPosition + 1;
      const shifted = sequencePoses.map(sp => {
        if (sp.sequence_id === seqId && sp.position >= insertPos) return { ...sp, position: sp.position + 1 };
        return sp;
      });
      newPos = insertPos;
      newSPs = [...shifted, { sequence_id: seqId, pose_id: poseId, position: insertPos, section_label: null }];
      setSelectedPosition(insertPos);
    } else {
      newPos = existing.length > 0 ? Math.max(...existing.map(sp => sp.position)) + 1 : 0;
      newSPs = [...sequencePoses, { sequence_id: seqId, pose_id: poseId, position: newPos, section_label: null }];
    }
    setSequencePoses(newSPs);
    saveSequencePoses(newSPs);
  }, [sequencePoses]);

  const removePoseFromSequence = useCallback((seqId: number, position: number) => {
    const updated = sequencePoses.filter(sp => !(sp.sequence_id === seqId && sp.position === position));
    setSequencePoses(updated);
    saveSequencePoses(updated);
  }, [sequencePoses]);

  const movePose = useCallback((seqId: number, fromPos: number, direction: 'up' | 'down') => {
    const seqPoses = sequencePoses.filter(sp => sp.sequence_id === seqId).sort((a, b) => a.position - b.position);
    const idx = seqPoses.findIndex(sp => sp.position === fromPos);
    if (idx < 0) return;
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= seqPoses.length) return;
    const posA = seqPoses[idx].position;
    const posB = seqPoses[swapIdx].position;
    const poseIdA = seqPoses[idx].pose_id;
    const poseIdB = seqPoses[swapIdx].pose_id;
    const updated = sequencePoses.map(sp => {
      if (sp.sequence_id === seqId && sp.position === posA) return { ...sp, position: posB, pose_id: poseIdA };
      if (sp.sequence_id === seqId && sp.position === posB) return { ...sp, position: posA, pose_id: poseIdB };
      return sp;
    });
    setSequencePoses(updated);
    saveSequencePoses(updated);
  }, [sequencePoses]);

  const setSectionLabel = useCallback((seqId: number, position: number, label: string | null) => {
    const updated = sequencePoses.map(sp => {
      if (sp.sequence_id === seqId && sp.position === position) return { ...sp, section_label: label };
      return sp;
    });
    setSequencePoses(updated);
    saveSequencePoses(updated);
    setEditingSectionPos(null);
  }, [sequencePoses]);

  const pinnedPoses = useMemo(() => poses.filter(p => pins.has(p.id)), [poses, pins]);
  const activeSequence = useMemo(() => sequences.find(s => s.id === activeSeqId), [sequences, activeSeqId]);

  const activeSeqPoses = useMemo(() => {
    if (!activeSeqId) return [];
    return sequencePoses
      .filter(sp => sp.sequence_id === activeSeqId)
      .sort((a, b) => a.position - b.position)
      .map(sp => ({ ...sp, pose: sp.pose_id === MARKER_REPEAT_LEFT ? undefined : poses.find(p => p.id === sp.pose_id) }))
      .filter(sp => sp.pose || sp.pose_id === MARKER_REPEAT_LEFT);
  }, [activeSeqId, sequencePoses, poses]);

  const filteredPoses = useMemo(() => {
    if (!searchQuery) return poses;
    const q = searchQuery.toLowerCase();
    return poses.filter(p =>
      p.english.toLowerCase().includes(q) || p.sanskrit.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)
    );
  }, [poses, searchQuery]);

  const getPose = (id: number) => poses.find(p => p.id === id);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <span className="loading loading-spinner loading-lg text-primary" />
      </div>
    );
  }

  // Add poses view
  if (view === 'add-poses' && activeSeqId) {
    return (
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-center gap-2">
          <button className="btn btn-ghost btn-sm" onClick={() => setView('edit-sequence')}>
            <ArrowLeft size={16} /> Back
          </button>
          <h2 className="font-semibold">Add Poses to "{activeSequence?.name}"</h2>
        </div>

        {pinnedPoses.length > 0 && (
          <div className="mb-2">
            <h3 className="text-sm font-semibold text-base-content/70 mb-2">⭐ Pinned Poses</h3>
            <div className="flex flex-wrap gap-2">
              {pinnedPoses.map(pose => (
                <button
                  key={pose.id}
                  className="btn btn-sm btn-outline btn-primary"
                  onClick={() => addPoseToSequence(activeSeqId, pose.id, selectedPosition)}
                >
                  {pose.english} +
                </button>
              ))}
            </div>
          </div>
        )}

        {selectedPosition != null && (
          <div className="alert alert-info py-2 text-sm">
            <span>Inserting after selected pose. <button className="link font-semibold" onClick={() => setSelectedPosition(null)}>Clear selection</button> to append at end.</span>
          </div>
        )}

        <label className="input input-bordered flex items-center gap-2">
          <Search className="h-[1em] opacity-50" />
          <input
            type="search"
            className="grow"
            placeholder="Search all poses..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </label>

        <div className="flex flex-col gap-1">
          {filteredPoses.map(pose => (
            <div key={pose.id} className="flex items-center gap-2 p-2 rounded-lg hover:bg-base-200">
              {getPoseImage(pose.id) && (
                <img src={getPoseImage(pose.id)} alt="" className="w-8 h-8 rounded object-cover flex-shrink-0" />
              )}
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm truncate">{pose.english}</div>
                <div className="text-xs text-primary truncate">{pose.sanskrit}</div>
              </div>
              <span className="badge badge-sm">{pose.category}</span>
              <button
                className="btn btn-sm btn-primary btn-outline"
                onClick={() => addPoseToSequence(activeSeqId, pose.id, selectedPosition)}
              >
                <Plus size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Edit sequence view
  if (view === 'edit-sequence' && activeSeqId && activeSequence) {
    return (
      <div className="flex flex-col gap-3 p-4">
        <div className="flex items-center gap-2">
          <button className="btn btn-ghost btn-sm" onClick={() => { setView('home'); setActiveSeqId(null); setSelectedPosition(null); }}>
            <ArrowLeft size={16} /> Back
          </button>
          {editingNameId === activeSeqId ? (
            <div className="flex items-center gap-1 flex-1">
              <input
                className="input input-bordered input-sm flex-1"
                value={editNameValue}
                onChange={(e) => setEditNameValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && renameSequence(activeSeqId)}
                autoFocus
              />
              <button className="btn btn-ghost btn-sm" onClick={() => renameSequence(activeSeqId)}><Check size={14} /></button>
              <button className="btn btn-ghost btn-sm" onClick={() => setEditingNameId(null)}><X size={14} /></button>
            </div>
          ) : (
            <div className="flex items-center gap-2 flex-1">
              <h2 className="font-bold text-lg">{activeSequence.name}</h2>
              <button className="btn btn-ghost btn-xs" onClick={() => { setEditingNameId(activeSeqId); setEditNameValue(activeSequence.name); }}>
                <Edit3 size={12} />
              </button>
            </div>
          )}
        </div>

        {selectedPosition != null && (() => {
          const selSp = activeSeqPoses.find(sp => sp.position === selectedPosition);
          const selName = selSp ? (selSp.pose_id === MARKER_REPEAT_LEFT ? '🔄 Left Side' : selSp.pose?.english || 'pose') : 'pose';
          return (
            <div className="alert alert-info py-2 text-sm flex items-center justify-between">
              <span>📍 Inserting after <strong>{selName}</strong></span>
              <button className="btn btn-ghost btn-xs" onClick={() => setSelectedPosition(null)}>Clear</button>
            </div>
          );
        })()}

        <div className="flex items-center justify-between">
          <span className="text-sm text-base-content/60">{activeSeqPoses.filter(sp => sp.pose_id !== MARKER_REPEAT_LEFT).length} pose{activeSeqPoses.filter(sp => sp.pose_id !== MARKER_REPEAT_LEFT).length !== 1 ? 's' : ''}</span>
          <div className="flex gap-1">
            <button className="btn btn-sm btn-accent btn-outline" onClick={() => addPoseToSequence(activeSeqId, MARKER_REPEAT_LEFT, selectedPosition)}>
              <Repeat size={14} /> Left Side
            </button>
            <button className="btn btn-primary btn-sm" onClick={() => { setView('add-poses'); setSearchQuery(''); }}>
              <Plus size={14} /> Add Poses
            </button>
          </div>
        </div>

        {activeSeqPoses.length === 0 ? (
          <div className="text-center py-12 text-base-content/50">
            <Layers size={40} className="mx-auto mb-3 opacity-30" />
            <p>No poses yet — tap "Add Poses" to build your sequence!</p>
          </div>
        ) : (
          <div className="flex flex-col gap-1">
            {activeSeqPoses.map((sp, idx) => {
              const isSelected = selectedPosition === sp.position;
              const selBorder = isSelected ? 'ring-2 ring-primary ring-offset-1' : '';
              let poseNum = 0;
              for (let i = 0; i <= idx; i++) {
                if (activeSeqPoses[i].pose_id !== MARKER_REPEAT_LEFT) poseNum++;
              }

              return (
                <React.Fragment key={sp.position}>
                  {(sp.section_label || editingSectionPos === sp.position) && (
                    <div className="flex items-center gap-2 mt-3 mb-1 first:mt-0">
                      <Bookmark size={14} className="text-secondary flex-shrink-0" />
                      {editingSectionPos === sp.position ? (
                        <div className="flex items-center gap-1 flex-1">
                          <input
                            className="input input-bordered input-xs flex-1"
                            value={sectionLabelValue}
                            onChange={(e) => setSectionLabelValue(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') setSectionLabel(activeSeqId, sp.position, sectionLabelValue.trim() || null);
                              if (e.key === 'Escape') setEditingSectionPos(null);
                            }}
                            autoFocus
                          />
                          <button className="btn btn-ghost btn-xs" onClick={() => setSectionLabel(activeSeqId, sp.position, sectionLabelValue.trim() || null)}><Check size={12} /></button>
                          <button className="btn btn-ghost btn-xs" onClick={() => setEditingSectionPos(null)}><X size={12} /></button>
                        </div>
                      ) : (
                        <>
                          <span className="font-bold text-sm text-secondary uppercase tracking-wide">{sp.section_label}</span>
                          <button className="btn btn-ghost btn-xs opacity-40 hover:opacity-100" onClick={() => { setEditingSectionPos(sp.position); setSectionLabelValue(sp.section_label || ''); }}>
                            <Edit3 size={10} />
                          </button>
                          <button className="btn btn-ghost btn-xs opacity-40 hover:opacity-100 text-error" onClick={() => setSectionLabel(activeSeqId, sp.position, null)}>
                            <X size={10} />
                          </button>
                          <div className="flex-1 border-t border-secondary/20" />
                        </>
                      )}
                    </div>
                  )}

                  {sp.pose_id === MARKER_REPEAT_LEFT ? (
                    <div
                      className={`flex items-center gap-2 p-2 rounded-lg bg-accent/15 border border-accent/30 cursor-pointer ${selBorder}`}
                      onClick={() => setSelectedPosition(isSelected ? null : sp.position)}
                    >
                      <Repeat size={14} className="text-accent flex-shrink-0" />
                      <div className="flex-1 text-center">
                        <span className="text-sm font-semibold text-accent">🔄 Repeat on Left Side</span>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0" onClick={e => e.stopPropagation()}>
                        {!sp.section_label && (
                          <button className="btn btn-ghost btn-xs opacity-40 hover:opacity-100" onClick={() => { setEditingSectionPos(sp.position); setSectionLabelValue(''); }}>
                            <Tag size={12} />
                          </button>
                        )}
                        <button className="btn btn-ghost btn-xs" disabled={idx === 0} onClick={() => movePose(activeSeqId, sp.position, 'up')}><ChevronUp size={14} /></button>
                        <button className="btn btn-ghost btn-xs" disabled={idx === activeSeqPoses.length - 1} onClick={() => movePose(activeSeqId, sp.position, 'down')}><ChevronDown size={14} /></button>
                        <button className="btn btn-ghost btn-xs text-error" onClick={() => removePoseFromSequence(activeSeqId, sp.position)}><Trash2 size={14} /></button>
                      </div>
                    </div>
                  ) : (
                    <div
                      className={`flex items-center gap-2 p-2 bg-base-200 rounded-lg cursor-pointer ${selBorder}`}
                      onClick={() => setSelectedPosition(isSelected ? null : sp.position)}
                    >
                      <GripVertical size={14} className="opacity-30 flex-shrink-0" />
                      <span className="text-xs font-mono text-base-content/40 w-5 text-center">{poseNum}</span>
                      {sp.pose && getPoseImage(sp.pose.id) && (
                        <img src={getPoseImage(sp.pose.id)} alt="" className="w-8 h-8 rounded object-cover flex-shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="font-medium text-sm truncate">{sp.pose?.english}</div>
                        <div className="text-xs text-primary truncate">{sp.pose?.sanskrit}</div>
                      </div>
                      <div className="flex items-center gap-1 flex-shrink-0" onClick={e => e.stopPropagation()}>
                        {!sp.section_label && (
                          <button className="btn btn-ghost btn-xs opacity-40 hover:opacity-100" onClick={() => { setEditingSectionPos(sp.position); setSectionLabelValue(''); }}>
                            <Tag size={12} />
                          </button>
                        )}
                        <button className="btn btn-ghost btn-xs" disabled={idx === 0} onClick={() => movePose(activeSeqId, sp.position, 'up')}><ChevronUp size={14} /></button>
                        <button className="btn btn-ghost btn-xs" disabled={idx === activeSeqPoses.length - 1} onClick={() => movePose(activeSeqId, sp.position, 'down')}><ChevronDown size={14} /></button>
                        <button className="btn btn-ghost btn-xs text-error" onClick={() => removePoseFromSequence(activeSeqId, sp.position)}><Trash2 size={14} /></button>
                      </div>
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}

        {activeSeqPoses.length > 0 && (() => {
          const sections: { label: string; items: string[] }[] = [];
          let cur: { label: string; items: string[] } = { label: '', items: [] };
          activeSeqPoses.forEach(sp => {
            if (sp.section_label) {
              if (cur.items.length > 0 || cur.label) sections.push(cur);
              cur = { label: sp.section_label, items: [] };
            }
            cur.items.push(sp.pose_id === MARKER_REPEAT_LEFT ? '🔄 Left Side' : (sp.pose?.english || ''));
          });
          if (cur.items.length > 0 || cur.label) sections.push(cur);
          const hasSections = sections.some(s => s.label);
          return (
            <div className="card bg-base-200 mt-2">
              <div className="card-body p-3">
                <h3 className="text-sm font-semibold mb-1">Sequence Flow</h3>
                {hasSections ? (
                  <div className="flex flex-col gap-2">
                    {sections.map((sec, i) => (
                      <div key={i}>
                        {sec.label && <div className="text-xs font-bold text-secondary uppercase mb-0.5">{sec.label}</div>}
                        <p className="text-sm text-base-content/70">{sec.items.join(' → ')}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-base-content/70">
                    {activeSeqPoses.map(sp => sp.pose_id === MARKER_REPEAT_LEFT ? '🔄 Left Side' : sp.pose?.english).join(' → ')}
                  </p>
                )}
              </div>
            </div>
          );
        })()}
      </div>
    );
  }

  // Home view
  return (
    <div className="flex flex-col gap-4 p-4">
      <div>
        <h2 className="font-bold text-lg mb-2 flex items-center gap-2">
          <Heart size={18} className="text-error" /> Pinned Poses
          <span className="badge badge-sm">{pinnedPoses.length}</span>
        </h2>
        {pinnedPoses.length === 0 ? (
          <div className="text-center py-6 text-base-content/50 bg-base-200 rounded-lg">
            <Heart size={24} className="mx-auto mb-2 opacity-30" />
            <p className="text-sm">No pinned poses yet. Use the Browse tab to pin your favorites!</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            {pinnedPoses.map(pose => (
              <div key={pose.id} className="card bg-base-200 p-2.5 flex flex-row items-center gap-2">
                {getPoseImage(pose.id) && (
                  <img src={getPoseImage(pose.id)} alt="" className="w-10 h-10 rounded object-cover flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-sm truncate">{pose.english}</div>
                  <div className="text-xs text-primary truncate">{pose.sanskrit}</div>
                </div>
                <button className="btn btn-ghost btn-xs" onClick={() => togglePin(pose.id)}>
                  <Heart size={14} className="fill-error text-error" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="divider my-0" />

      <div>
        <h2 className="font-bold text-lg mb-2 flex items-center gap-2">
          <Layers size={18} className="text-primary" /> My Sequences
          <span className="badge badge-sm">{sequences.length}</span>
        </h2>

        <div className="flex gap-2 mb-3">
          <input
            className="input input-bordered input-sm flex-1"
            placeholder="New sequence name (e.g., Morning Flow)..."
            value={newSeqName}
            onChange={(e) => setNewSeqName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && createSequence()}
          />
          <button className="btn btn-primary btn-sm" onClick={createSequence} disabled={!newSeqName.trim()}>
            <Plus size={14} /> Create
          </button>
        </div>

        {sequences.length === 0 ? (
          <div className="text-center py-6 text-base-content/50 bg-base-200 rounded-lg">
            <Layers size={24} className="mx-auto mb-2 opacity-30" />
            <p className="text-sm">No sequences yet. Create one to build your first class flow!</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {sequences.map(seq => {
              const seqPoseList = sequencePoses
                .filter(sp => sp.sequence_id === seq.id)
                .sort((a, b) => a.position - b.position);
              const poseNames = seqPoseList
                .map(sp => sp.pose_id === MARKER_REPEAT_LEFT ? '🔄 Left Side' : getPose(sp.pose_id)?.english)
                .filter(Boolean);

              return (
                <div key={seq.id} className="card bg-base-200 cursor-pointer hover:bg-base-300 transition-colors"
                  onClick={() => { setActiveSeqId(seq.id); setView('edit-sequence'); }}
                >
                  <div className="card-body p-3">
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold">{seq.name}</h3>
                        <p className="text-sm text-base-content/60">
                          {seqPoseList.filter(sp => sp.pose_id !== MARKER_REPEAT_LEFT).length} pose{seqPoseList.filter(sp => sp.pose_id !== MARKER_REPEAT_LEFT).length !== 1 ? 's' : ''}
                          {poseNames.length > 0 && (
                            <span className="ml-1">· {poseNames.slice(0, 3).join(', ')}{poseNames.length > 3 ? '...' : ''}</span>
                          )}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          className="btn btn-ghost btn-xs text-error"
                          onClick={(e) => { e.stopPropagation(); deleteSequence(seq.id); }}
                        >
                          <Trash2 size={14} />
                        </button>
                        <Play size={16} className="opacity-40" />
                      </div>
                    </div>
                    {seqPoseList.length > 0 && (
                      <div className="flex gap-1.5 mt-1 overflow-x-auto">
                        {seqPoseList.slice(0, 8).map((sp, i) => {
                          if (sp.pose_id === MARKER_REPEAT_LEFT) {
                            return (
                              <div key={i} className="flex flex-col items-center flex-shrink-0">
                                <div className="w-7 h-7 rounded bg-accent/20 flex items-center justify-center text-xs">🔄</div>
                              </div>
                            );
                          }
                          const p = getPose(sp.pose_id);
                          const img = p ? getPoseImage(p.id) : null;
                          return (
                            <div key={i} className="flex flex-col items-center flex-shrink-0">
                              {img ? (
                                <img src={img} alt="" className="w-7 h-7 rounded object-cover" />
                              ) : (
                                <div className="w-7 h-7 rounded bg-base-300 flex items-center justify-center text-xs">
                                  {(p?.english || '?')[0]}
                                </div>
                              )}
                            </div>
                          );
                        })}
                        {seqPoseList.length > 8 && (
                          <div className="flex items-center text-xs text-base-content/40">+{seqPoseList.length - 8}</div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
