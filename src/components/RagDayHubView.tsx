import { CalendarClock, Flag, MapPin, PenTool, Plus, Search, Send, Trash2 } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { formatRelativeTime } from '../lib/api';
import {
  createFarewellNote,
  createScheduleItem,
  deleteFarewellNote,
  deleteScheduleItem,
  subscribeToFarewellNotes,
  subscribeToSchedule,
} from '../lib/store';
import type { FarewellNote, ScheduleItem, User } from '../types';
import { Avatar } from './Avatar';
import { ReportModal } from './ReportModal';

interface RagDayHubViewProps {
  currentUser: User;
  onViewProfile: (userId: string) => void;
}

export function RagDayHubView({ currentUser, onViewProfile }: RagDayHubViewProps) {
  const [subTab, setSubTab] = useState<'schedule' | 'farewell'>('schedule');

  // Schedule state
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [schedLoading, setSchedLoading] = useState(true);
  const [showAddSched, setShowAddSched] = useState(false);
  const [timeLabel, setTimeLabel] = useState('');
  const [schedTitle, setSchedTitle] = useState('');
  const [schedLocation, setSchedLocation] = useState('');
  const [schedDesc, setSchedDesc] = useState('');

  // Farewell wall state
  const [allNotes, setAllNotes] = useState<FarewellNote[]>([]);
  const [notesLoading, setNotesLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [recipientName, setRecipientName] = useState('All Batch 27');
  const [noteMessage, setNoteMessage] = useState('');
  const [postingNote, setPostingNote] = useState(false);
  const [reportTarget, setReportTarget] = useState<{ id: string; preview: string } | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const unsubSched = subscribeToSchedule(
      (items) => {
        setSchedule(items);
        setSchedLoading(false);
      },
      (err) => {
        setError(err.message);
        setSchedLoading(false);
      }
    );
    const unsubNotes = subscribeToFarewellNotes(
      (items) => {
        setAllNotes(items);
        setNotesLoading(false);
      },
      (err) => {
        setError(err.message);
        setNotesLoading(false);
      }
    );
    return () => {
      unsubSched();
      unsubNotes();
    };
  }, []);

  const notes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allNotes;
    return allNotes.filter(
      (n) =>
        n.recipient_name.toLowerCase().includes(q) ||
        n.message.toLowerCase().includes(q) ||
        n.author_name.toLowerCase().includes(q) ||
        n.author_section.toLowerCase().includes(q)
    );
  }, [allNotes, searchQuery]);

  const handleAddSchedule = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    try {
      await createScheduleItem(currentUser, {
        timeLabel: timeLabel.trim(),
        title: schedTitle.trim(),
        location: schedLocation.trim(),
        description: schedDesc.trim(),
        sortOrder: schedule.length + 1,
      });
      setTimeLabel('');
      setSchedTitle('');
      setSchedLocation('');
      setSchedDesc('');
      setShowAddSched(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not add schedule slot.');
    }
  };

  const handleDeleteSchedule = async (id: string) => {
    setError('');
    try {
      await deleteScheduleItem(currentUser, id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not remove schedule slot.');
    }
  };

  const handlePostNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteMessage.trim()) return;
    setPostingNote(true);
    setError('');
    try {
      await createFarewellNote(currentUser, {
        recipientName: recipientName.trim() || 'All Batch 27',
        message: noteMessage.trim(),
      });
      setNoteMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not post farewell quote.');
    } finally {
      setPostingNote(false);
    }
  };

  const handleDeleteNote = async (id: string) => {
    setError('');
    try {
      await deleteFarewellNote(id);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete note.');
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight">Rag Day Hub</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Official Rag Day itinerary &amp; Batch 27 digital shirt signing wall.
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 p-1 bg-zinc-50 dark:bg-zinc-900">
          <button
            type="button"
            onClick={() => setSubTab('schedule')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              subTab === 'schedule'
                ? 'bg-violet-600 text-white'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            <CalendarClock className="h-3.5 w-3.5" />
            <span>Schedule</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab('farewell')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
              subTab === 'farewell'
                ? 'bg-violet-600 text-white'
                : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            <PenTool className="h-3.5 w-3.5" />
            <span>Farewell Wall</span>
          </button>
        </div>
      </div>

      {error && (
        <p className="text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900/50 rounded-xl px-3.5 py-2.5">
          {error}
        </p>
      )}

      {subTab === 'schedule' ? (
        <div className="space-y-4">
          {currentUser.role === 'admin' && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setShowAddSched((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>{showAddSched ? 'Close Editor' : 'Add Schedule Slot'}</span>
              </button>
            </div>
          )}

          {showAddSched && currentUser.role === 'admin' && (
            <form
              onSubmit={handleAddSchedule}
              className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4 space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={timeLabel}
                  onChange={(e) => setTimeLabel(e.target.value)}
                  placeholder="Time (e.g. 02:30 PM)"
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={schedLocation}
                  onChange={(e) => setSchedLocation(e.target.value)}
                  placeholder="Location (e.g. Central Ground)"
                  className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
                />
              </div>
              <input
                type="text"
                required
                value={schedTitle}
                onChange={(e) => setSchedTitle(e.target.value)}
                placeholder="Event title (e.g. Batch 27 Flash Mob)"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
              />
              <textarea
                rows={2}
                value={schedDesc}
                onChange={(e) => setSchedDesc(e.target.value)}
                placeholder="Short instructions for students..."
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                >
                  Save to Timeline
                </button>
              </div>
            </form>
          )}

          {schedLoading ? (
            <p className="text-xs text-zinc-500 py-8 text-center">Loading Rag Day itinerary...</p>
          ) : schedule.length === 0 ? (
            <p className="text-xs text-zinc-500 py-8 text-center">No schedule slots posted yet.</p>
          ) : (
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 divide-y divide-zinc-200 dark:divide-zinc-800 overflow-hidden">
              {schedule.map((item) => (
                <div key={item.id} className="p-4 sm:p-5 flex items-start justify-between gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-2 sm:gap-5 min-w-0">
                    <span className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400 tabular-nums shrink-0 pt-0.5">
                      {item.time_label}
                    </span>
                    <div className="space-y-1 min-w-0">
                      <h3 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                        {item.title}
                      </h3>
                      {item.location && (
                        <p className="text-xs text-zinc-500 flex items-center gap-1">
                          <MapPin className="h-3 w-3 shrink-0" />
                          <span>{item.location}</span>
                        </p>
                      )}
                      {item.description && (
                        <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed pt-0.5">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>
                  {currentUser.role === 'admin' && (
                    <button
                      type="button"
                      onClick={() => handleDeleteSchedule(item.id)}
                      aria-label={`Remove ${item.title}`}
                      className="text-zinc-400 hover:text-red-500 shrink-0"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-5">
          {/* Sign the Digital Farewell Shirt */}
          <form
            onSubmit={handlePostNote}
            className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 p-4 space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-display text-sm font-bold">Leave a Farewell Shirt Signature</span>
              <span className="text-[11px] text-zinc-500">{noteMessage.length}/400</span>
            </div>
            <input
              type="text"
              maxLength={80}
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              placeholder="To (e.g. All Batch 27, Science - ALPHA, or a friend's name)"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
            />
            <textarea
              rows={3}
              maxLength={400}
              required
              value={noteMessage}
              onChange={(e) => setNoteMessage(e.target.value)}
              placeholder="Write your favorite Batch 27 memory, inside joke, or farewell quote..."
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
            />
            <div className="flex justify-end">
              <button
                type="submit"
                disabled={postingNote}
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{postingNote ? 'Signing...' : 'Sign Farewell Wall'}</span>
              </button>
            </div>
          </form>

          {/* Search Farewell Wall */}
          <div className="relative">
            <Search className="h-4 w-4 text-zinc-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search farewell notes by friend name, section, or quote..."
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-10 pr-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
            />
          </div>

          {notesLoading ? (
            <p className="text-xs text-zinc-500 py-8 text-center">Loading farewell wall...</p>
          ) : notes.length === 0 ? (
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center text-xs text-zinc-500">
              No farewell notes yet. Be the first from Batch 27 to sign the shirt wall.
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {notes.map((n) => (
                <article
                  key={n.id}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-4 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-violet-600 dark:text-violet-400 truncate">
                        To: {n.recipient_name}
                      </span>
                      <div className="flex items-center gap-2 shrink-0">
                        {(n.author_id === currentUser.id || currentUser.role === 'admin') && (
                          <button
                            type="button"
                            onClick={() => handleDeleteNote(n.id)}
                            aria-label="Delete farewell note"
                            className="text-zinc-400 hover:text-red-500"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                        {n.author_id !== currentUser.id && (
                          <button
                            type="button"
                            onClick={() =>
                              setReportTarget({
                                id: n.id,
                                preview: `To ${n.recipient_name}: ${n.message}`,
                              })
                            }
                            aria-label="Report farewell note"
                            className="text-zinc-400 hover:text-violet-500"
                          >
                            <Flag className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed whitespace-pre-wrap">
                      “{n.message}”
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onViewProfile(n.author_id)}
                    className="flex items-center gap-2.5 pt-2 border-t border-zinc-100 dark:border-zinc-900 text-left hover:opacity-80"
                  >
                    <Avatar name={n.author_name} src={n.author_avatar} size="xs" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                        {n.author_name}
                      </p>
                      <p className="text-[11px] text-zinc-500 truncate">
                        {n.author_section} · {formatRelativeTime(n.created_at)}
                      </p>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {reportTarget !== null && (
        <ReportModal
          currentUser={currentUser}
          targetType="farewell"
          targetId={reportTarget.id}
          targetPreview={reportTarget.preview}
          onClose={() => setReportTarget(null)}
          onSubmitted={() => setReportTarget(null)}
        />
      )}
    </div>
  );
}
