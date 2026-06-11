import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Mic, MicOff, Trash2, Clock, FileText } from 'lucide-react';

interface Recording {
  id: number;
  transcript: string;
  duration: number;
  created_at: string;
}

const STORAGE_KEY = 'yoga_voice_recordings';

function loadRecordings(): Recording[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch { return []; }
}

function saveRecordings(recs: Recording[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recs));
}

const formatDuration = (seconds: number): string => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}m ${s.toString().padStart(2, '0')}s` : `${s}s`;
};

const formatTimestamp = (iso: string): string => {
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
};

export const VoiceRecorder: React.FC = () => {
  const [recordings, setRecordings] = useState<Recording[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [liveTranscript, setLiveTranscript] = useState('');
  const [interimText, setInterimText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const transcriptRef = useRef('');
  const startTimeRef = useRef<number>(0);

  useEffect(() => {
    setRecordings(loadRecordings());
    setLoaded(true);
  }, []);

  const startRecording = useCallback(() => {
    setError(null);
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setError('Speech recognition is not supported in this browser. Try Chrome.');
      return;
    }

    const recognition = new SR();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    transcriptRef.current = '';
    setLiveTranscript('');
    setInterimText('');
    setElapsed(0);

    recognition.onresult = (event: any) => {
      let final = '';
      let interim = '';
      for (let i = 0; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          final += result[0].transcript + ' ';
        } else {
          interim += result[0].transcript;
        }
      }
      if (final) {
        transcriptRef.current = final.trim();
        setLiveTranscript(final.trim());
      }
      setInterimText(interim);
    };

    recognition.onerror = (event: any) => {
      if (event.error === 'no-speech') return;
      if (event.error === 'not-allowed') {
        setError('Microphone access denied. Please allow mic access and try again.');
      }
    };

    recognition.onend = () => {
      if (recognitionRef.current) {
        try { recognition.start(); } catch (_e) { /* ignore */ }
      }
    };

    recognition.start();
    recognitionRef.current = recognition;
    startTimeRef.current = Date.now();
    setIsRecording(true);

    timerRef.current = setInterval(() => {
      setElapsed(Math.floor((Date.now() - startTimeRef.current) / 1000));
    }, 1000);
  }, []);

  const stopRecording = useCallback(async () => {
    if (recognitionRef.current) {
      const rec = recognitionRef.current;
      recognitionRef.current = null;
      rec.stop();
    }
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    const duration = Math.floor((Date.now() - startTimeRef.current) / 1000);
    const transcript = (transcriptRef.current + ' ' + interimText).trim();
    setIsRecording(false);
    setInterimText('');

    if (transcript.length === 0) {
      setError('No speech detected. Make sure your microphone is working.');
      return;
    }

    const newRec: Recording = {
      id: Date.now(),
      transcript,
      duration,
      created_at: new Date().toISOString(),
    };
    const updated = [newRec, ...recordings];
    setRecordings(updated);
    saveRecordings(updated);
    setLiveTranscript('');
  }, [interimText, recordings]);

  const deleteRecording = (id: number) => {
    const updated = recordings.filter(r => r.id !== id);
    setRecordings(updated);
    saveRecordings(updated);
    if (expandedId === id) setExpandedId(null);
  };

  return (
    <div className="p-4 space-y-6">
      <div className="text-center space-y-1">
        <h2 className="text-xl font-bold">🎙️ Voice Recorder</h2>
        <p className="text-sm text-base-content/60">Record yourself and get a transcript</p>
      </div>

      <div className="flex flex-col items-center gap-4">
        {isRecording && (
          <div className="flex items-center gap-2 text-2xl font-mono font-bold text-error">
            <span className="animate-pulse">●</span>
            {formatDuration(elapsed)}
          </div>
        )}

        <button
          className={`btn btn-circle btn-lg w-20 h-20 shadow-lg transition-all ${
            isRecording
              ? 'btn-error animate-pulse scale-110'
              : 'btn-primary hover:scale-105'
          }`}
          onClick={isRecording ? stopRecording : startRecording}
        >
          {isRecording ? <MicOff size={32} /> : <Mic size={32} />}
        </button>

        <p className="text-sm text-base-content/50">
          {isRecording ? 'Tap to stop recording' : 'Tap to start recording'}
        </p>
      </div>

      {error && (
        <div className="alert alert-error text-sm">
          <span>{error}</span>
        </div>
      )}

      {isRecording && (liveTranscript || interimText) && (
        <div className="card bg-base-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <FileText size={14} className="text-primary" />
            <span className="text-xs font-semibold uppercase tracking-wide text-primary">Live Transcript</span>
          </div>
          <p className="text-sm leading-relaxed">
            {liveTranscript}
            {interimText && <span className="text-base-content/40 italic"> {interimText}</span>}
          </p>
        </div>
      )}

      {loaded && (
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-base-content/70">
              Saved Recordings ({recordings.length})
            </h3>
          </div>

          {recordings.length === 0 && !isRecording && (
            <div className="text-center py-8 text-base-content/40">
              <Mic size={32} className="mx-auto mb-2 opacity-30" />
              <p className="text-sm">No recordings yet. Hit the mic to get started!</p>
            </div>
          )}

          <div className="space-y-2">
            {recordings.map((rec) => {
              const isExpanded = expandedId === rec.id;
              const preview = rec.transcript.length > 100 && !isExpanded
                ? rec.transcript.slice(0, 100) + '…'
                : rec.transcript;

              return (
                <div
                  key={rec.id}
                  className="card bg-base-200 cursor-pointer hover:bg-base-300 transition-colors"
                  onClick={() => setExpandedId(isExpanded ? null : rec.id)}
                >
                  <div className="card-body p-3 gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-base-content/50">
                        {formatTimestamp(rec.created_at)}
                      </span>
                      <div className="flex items-center gap-2">
                        <span className="badge badge-sm badge-ghost gap-1">
                          <Clock size={10} />
                          {formatDuration(rec.duration)}
                        </span>
                        <button
                          className="btn btn-ghost btn-xs text-error/60 hover:text-error"
                          onClick={(e) => { e.stopPropagation(); deleteRecording(rec.id); }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed">{preview}</p>
                    {rec.transcript.length > 100 && (
                      <span className="text-xs text-primary">
                        {isExpanded ? 'Show less' : 'Show more'}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
