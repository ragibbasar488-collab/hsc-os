import { BarChart3, CheckCircle2, Clock, Lock, Plus, Trash2, Unlock, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPoll, deletePoll, subscribeToPolls, togglePollClosed, voteInPoll } from '../lib/store';
import type { Poll, User } from '../types';

interface PollsViewProps {
  currentUser: User;
}

function formatDeadline(iso: string, isExpired: boolean): string {
  const ts = Date.parse(iso);
  if (Number.isNaN(ts)) return '';
  if (isExpired || ts <= Date.now()) {
    return `Closed ${new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}`;
  }
  const diffMin = Math.floor((ts - Date.now()) / 60000);
  if (diffMin < 60) return `${diffMin}m remaining`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 48) return `${diffHr}h remaining`;
  return `${Math.ceil(diffHr / 24)}d remaining`;
}

export function PollsView({ currentUser }: PollsViewProps) {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [votingId, setVotingId] = useState<string | null>(null);

  // Admin poll creation form
  const [showCreator, setShowCreator] = useState(false);
  const [question, setQuestion] = useState('');
  const [description, setDescription] = useState('');
  const [options, setOptions] = useState(['', '']);
  const [deadlineLocal, setDeadlineLocal] = useState(() => {
    const d = new Date(Date.now() + 72 * 3600 * 1000);
    return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  });
  const [creating, setCreating] = useState(false);

  useEffect(() => {
    setLoading(true);
    const unsub = subscribeToPolls(
      currentUser.id,
      (list) => {
        setPolls(list);
        setLoading(false);
      },
      (err) => {
        setError(err.message || 'Failed to load polls.');
        setLoading(false);
      }
    );
    return () => unsub();
  }, [currentUser.id]);

  const handleVote = async (pollId: string, optionId: string) => {
    setVotingId(pollId);
    setError('');
    try {
      await voteInPoll(pollId, currentUser.id, optionId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Vote could not be recorded.');
    } finally {
      setVotingId(null);
    }
  };

  const handleCreatePoll = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = options.map((o) => o.trim()).filter(Boolean);
    if (!question.trim() || cleaned.length < 2) {
      setError('Enter a poll question and at least 2 options.');
      return;
    }
    setCreating(true);
    setError('');
    try {
      await createPoll(currentUser, {
        question: question.trim(),
        description: description.trim(),
        options: cleaned,
        deadlineAt: new Date(deadlineLocal).toISOString(),
      });
      setQuestion('');
      setDescription('');
      setOptions(['', '']);
      setShowCreator(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create poll.');
    } finally {
      setCreating(false);
    }
  };

  const handleToggleClosed = async (poll: Poll) => {
    try {
      await togglePollClosed(poll.id, !poll.is_closed);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update poll.');
    }
  };

  const handleDeletePoll = async (pollId: string) => {
    try {
      await deletePoll(pollId);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not delete poll.');
    }
  };

  return (
    <div className="p-4 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-tight">Student Polls</h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Community voting with strict one-vote-per-student verification and admin deadlines.
          </p>
        </div>

        {currentUser.role === 'admin' && (
          <button
            type="button"
            onClick={() => setShowCreator((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 transition-colors whitespace-nowrap"
          >
            <Plus className="h-4 w-4" />
            <span>{showCreator ? 'Close Form' : 'Create Poll'}</span>
          </button>
        )}
      </div>

      {currentUser.role === 'admin' && showCreator && (
        <form
          onSubmit={handleCreatePoll}
          className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-5 space-y-4"
        >
          <div>
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">Question</label>
            <input
              type="text"
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="e.g. Which subject revision session should we prioritize this week?"
              className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                Context (optional)
              </label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief details for voters"
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                Voting Deadline
              </label>
              <input
                type="datetime-local"
                required
                value={deadlineLocal}
                onChange={(e) => setDeadlineLocal(e.target.value)}
                className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400">Options (2–8)</label>
            {options.map((opt, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <input
                  type="text"
                  required
                  value={opt}
                  onChange={(e) =>
                    setOptions((prev) => prev.map((v, i) => (i === idx ? e.target.value : v)))
                  }
                  placeholder={`Option ${idx + 1}`}
                  className="flex-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3.5 py-2 text-sm focus:border-violet-500 focus:outline-none"
                />
                {options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => setOptions((prev) => prev.filter((_, i) => i !== idx))}
                    aria-label="Remove option"
                    className="h-9 w-9 flex items-center justify-center rounded-lg text-zinc-400 hover:text-red-500"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            ))}
            {options.length < 8 && (
              <button
                type="button"
                onClick={() => setOptions((prev) => [...prev, ''])}
                className="text-xs font-medium text-violet-600 dark:text-violet-400 hover:underline"
              >
                + Add another option
              </button>
            )}
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={creating}
              className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
            >
              {creating ? 'Creating Poll...' : 'Launch Poll'}
            </button>
          </div>
        </form>
      )}

      {error && <p className="text-xs text-red-600 dark:text-red-400">{error}</p>}

      {loading ? (
        <p className="text-xs text-zinc-500 py-8 text-center">Loading community polls...</p>
      ) : polls.length === 0 ? (
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-10 text-center">
          <BarChart3 className="h-6 w-6 text-zinc-400 mx-auto mb-2" />
          <p className="text-sm font-medium">No active polls yet</p>
          <p className="text-xs text-zinc-500 mt-1">Platform Admins can launch student polls here.</p>
        </div>
      ) : (
        <div className="space-y-5">
          {polls.map((poll) => {
            const hasVoted = poll.my_option_id !== null;
            const locked = poll.is_expired || hasVoted;
            return (
              <article
                key={poll.id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-5 space-y-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {formatDeadline(poll.deadline_at, poll.is_expired)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{poll.total_votes} votes</span>
                      <span aria-hidden="true">·</span>
                      <span>By {poll.creator_name}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-zinc-950 dark:text-zinc-50">
                      {poll.question}
                    </h3>
                    {poll.description && (
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">{poll.description}</p>
                    )}
                  </div>

                  {currentUser.role === 'admin' && (
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleClosed(poll)}
                        title={poll.is_closed ? 'Reopen poll' : 'Close poll'}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-violet-600"
                      >
                        {poll.is_closed ? <Unlock className="h-4 w-4" /> : <Lock className="h-4 w-4" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeletePoll(poll.id)}
                        title="Delete poll"
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-red-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-2.5">
                  {poll.options.map((opt) => {
                    const pct =
                      poll.total_votes > 0 ? Math.round((opt.votes_count / poll.total_votes) * 100) : 0;
                    const isMine = poll.my_option_id === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        disabled={locked || votingId === poll.id}
                        onClick={() => handleVote(poll.id, opt.id)}
                        className={`relative w-full text-left rounded-xl border overflow-hidden transition-colors ${
                          isMine
                            ? 'border-violet-500 bg-violet-50/40 dark:bg-violet-950/25'
                            : 'border-zinc-200 dark:border-zinc-800 hover:border-violet-500/50 disabled:hover:border-zinc-200 dark:disabled:hover:border-zinc-800'
                        }`}
                      >
                        {(hasVoted || poll.is_expired) && (
                          <div
                            className={`absolute inset-y-0 left-0 transition-all duration-300 ${
                              isMine
                                ? 'bg-violet-500/20 dark:bg-violet-500/25'
                                : 'bg-zinc-200/60 dark:bg-zinc-800/60'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        )}
                        <div className="relative z-10 flex items-center justify-between gap-3 px-4 py-3">
                          <div className="flex items-center gap-2 min-w-0">
                            {isMine && <CheckCircle2 className="h-4 w-4 text-violet-600 dark:text-violet-400 shrink-0" />}
                            <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">
                              {opt.label}
                            </span>
                          </div>
                          {(hasVoted || poll.is_expired) && (
                            <span className="font-mono text-xs font-semibold tabular-nums text-zinc-700 dark:text-zinc-300 shrink-0">
                              {pct}% ({opt.votes_count})
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {hasVoted && !poll.is_expired && (
                  <p className="text-xs text-violet-600 dark:text-violet-400">
                    Your vote has been recorded (1 vote per student). Live results update automatically.
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
