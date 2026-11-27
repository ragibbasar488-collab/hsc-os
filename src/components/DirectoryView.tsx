import { MessageSquare, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { BATCH_SECTIONS, normalizeAcademicGroup } from '../lib/api';
import { subscribeToApprovedStudents } from '../lib/store';
import type { User } from '../types';
import { Avatar } from './Avatar';

interface DirectoryViewProps {
  currentUser: User;
  onlineUserIds: string[];
  onViewProfile: (userId: string) => void;
  onMessageUser: (userId: string) => void;
}

export function DirectoryView({
  currentUser,
  onlineUserIds,
  onViewProfile,
  onMessageUser,
}: DirectoryViewProps) {
  const [allStudents, setAllStudents] = useState<User[]>([]);
  const [section, setSection] = useState('All');
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const unsub = subscribeToApprovedStudents((list) => {
      setAllStudents(list);
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const students = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allStudents.filter((s) => {
      const normalized = normalizeAcademicGroup(s.section);
      if (section !== 'All' && normalized !== section) return false;
      if (!q) return true;
      return (
        s.full_name.toLowerCase().includes(q) ||
        s.nickname.toLowerCase().includes(q) ||
        normalized.toLowerCase().includes(q)
      );
    });
  }, [allStudents, section, query]);

  return (
    <div className="p-4 sm:p-6 space-y-5">
      <div>
        <h2 className="font-display text-xl font-bold tracking-tight">Bangladesh HSC Student Directory</h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          Verified students across Science, Arts / Humanities, and Commerce. Tap a profile or start a private DM.
        </p>
      </div>

      <div className="relative">
        <Search className="h-4 w-4 text-zinc-400 absolute left-3.5 top-3" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name, nickname, or academic group..."
          className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 pl-10 pr-4 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
        />
      </div>

      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {['All', ...BATCH_SECTIONS].map((sec) => (
          <button
            key={sec}
            type="button"
            onClick={() => setSection(sec)}
            className={`rounded-xl px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
              section === sec
                ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                : 'bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
            }`}
          >
            {sec}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-xs text-zinc-500 py-8 text-center">Loading students...</p>
      ) : students.length === 0 ? (
        <p className="text-xs text-zinc-500 py-8 text-center">No students match this filter.</p>
      ) : (
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800 border-y border-zinc-200 dark:border-zinc-800">
          {students.map((s) => {
            const isOnline = onlineUserIds.includes(s.id);
            const displayGroup = normalizeAcademicGroup(s.section) || 'HSC Student';
            return (
              <div key={s.id} className="py-3.5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onViewProfile(s.id)}
                  className="flex items-center gap-3 min-w-0 text-left group"
                >
                  <Avatar name={s.full_name} src={s.avatar_url} size="md" online={isOnline} />
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-zinc-950 dark:text-zinc-50 group-hover:underline truncate">
                      {s.full_name}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                      {s.nickname ? `@${s.nickname} · ` : ''}
                      {displayGroup}
                      {s.role === 'admin' ? ' · Admin' : ''}
                    </p>
                  </div>
                </button>

                {s.id !== currentUser.id && (
                  <button
                    type="button"
                    onClick={() => onMessageUser(s.id)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-200 dark:border-zinc-800 px-3 py-1.5 text-xs font-medium hover:border-violet-500 hover:text-violet-600 dark:hover:text-violet-400 shrink-0"
                  >
                    <MessageSquare className="h-3.5 w-3.5" />
                    <span>Message</span>
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
