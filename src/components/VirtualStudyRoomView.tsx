import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Coffee,
  Crown,
  Flame,
  Headphones,
  History,
  LogOut,
  Music2,
  Pause,
  Play,
  Plus,
  Radio,
  RotateCcw,
  Sparkles,
  Target,
  Users,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { formatRelativeTime } from '../lib/api';
import { tLabel, type AppLanguage } from '../lib/i18n';
import {
  checkinStudyStreak,
  closeStudyRoom,
  createStudyRoom,
  leaveStudyRoomParticipant,
  postStudyRoomCheckin,
  subscribeToActiveStudyRooms,
  subscribeToStudyRoom,
  subscribeToStudyRoomCheckins,
  subscribeToStudyRoomParticipants,
  updateStudyRoomSyncState,
  upsertStudyRoomParticipant,
} from '../lib/store';
import { STUDY_ROOM_TRACKS, studyAudioEngine } from '../lib/studyAudio';
import type {
  StudyRoom,
  StudyRoomCheckin,
  StudyRoomControlMode,
  StudyRoomFocusStatus,
  StudyRoomMode,
  StudyRoomParticipant,
  StudyRoomTrackId,
  User,
} from '../types';
import { Avatar } from './Avatar';

interface VirtualStudyRoomViewProps {
  currentUser: User;
  appLang?: AppLanguage;
  onMobileBack?: () => void;
  onViewProfile: (userId: string) => void;
}

function formatMmSs(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function VirtualStudyRoomView({
  currentUser,
  appLang = 'en',
  onMobileBack,
  onViewProfile,
}: VirtualStudyRoomViewProps) {
  const [rooms, setRooms] = useState<StudyRoom[]>([]);
  const [loadingRooms, setLoadingRooms] = useState(true);
  const [activeRoomId, setActiveRoomId] = useState<string | null>(null);
  const [room, setRoom] = useState<StudyRoom | null>(null);
  const [participants, setParticipants] = useState<StudyRoomParticipant[]>([]);
  const [checkins, setCheckins] = useState<StudyRoomCheckin[]>([]);
  const [error, setError] = useState('');

  // Room Creation Form
  const [createOpen, setCreateOpen] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomTopic, setNewRoomTopic] = useState('');
  const [newRoomMode, setNewRoomMode] = useState<StudyRoomMode>('music');
  const [newControlMode, setNewControlMode] = useState<StudyRoomControlMode>('everyone');
  const [newDurationMin, setNewDurationMin] = useState<number>(25);
  const [newTrackId, setNewTrackId] = useState<StudyRoomTrackId>('lofi_rain');
  const [creatingRoom, setCreatingRoom] = useState(false);

  // Active Room Local & Sync State
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const [localVolume, setLocalVolume] = useState<number>(0.45);
  const [localMuted, setLocalMuted] = useState<boolean>(false);
  const [audioBlocked, setAudioBlocked] = useState<boolean>(false);
  const [goalDraft, setGoalDraft] = useState<string>('');
  const [savingGoal, setSavingGoal] = useState<boolean>(false);
  const [syncingAction, setSyncingAction] = useState<boolean>(false);
  const [streakToast, setStreakToast] = useState<string>('');
  const [roomSubTab, setRoomSubTab] = useState<'live' | 'replay'>('live');
  const [replayPlaying, setReplayPlaying] = useState<boolean>(false);
  const [replaySpeed, setReplaySpeed] = useState<1 | 2 | 4>(1);
  const [replayProgress, setReplayProgress] = useState<number>(0);

  const shouldReduceMotion = useReducedMotion();
  const completedCycleKeyRef = useRef<string>('');
  const myParticipant = useMemo(
    () => participants.find((p) => p.uid === currentUser.id) || null,
    [participants, currentUser.id]
  );

  // Subscribe to all active rooms when browsing lobby
  useEffect(() => {
    setLoadingRooms(true);
    const unsub = subscribeToActiveStudyRooms(
      (list) => {
        setRooms(list);
        setLoadingRooms(false);
      },
      (err) => {
        setError(err.message || 'Could not load active study rooms.');
        setLoadingRooms(false);
      }
    );
    return () => unsub();
  }, []);

  // Subscribe to active room + participants + checkins
  useEffect(() => {
    setRoomSubTab('live');
    setReplayPlaying(false);
    setReplayProgress(0);
    if (!activeRoomId) {
      setRoom(null);
      setParticipants([]);
      setCheckins([]);
      studyAudioEngine.stop();
      return;
    }

    const unsubRoom = subscribeToStudyRoom(
      activeRoomId,
      (nextRoom) => {
        if (!nextRoom || !nextRoom.is_active) {
          setRoom(null);
          setActiveRoomId(null);
          studyAudioEngine.stop();
          setError(
            tLabel(
              appLang,
              'This study room has ended.',
              'এই স্টাডি রুমটি শেষ হয়েছে।'
            )
          );
          return;
        }
        setRoom(nextRoom);
      },
      (err) => setError(err.message)
    );

    const unsubParticipants = subscribeToStudyRoomParticipants(
      activeRoomId,
      (list) => setParticipants(list),
      (err) => setError(err.message)
    );

    const unsubCheckins = subscribeToStudyRoomCheckins(
      activeRoomId,
      (list) => setCheckins(list),
      (err) => setError(err.message)
    );

    // Heartbeat presence every 25s
    const heartbeat = window.setInterval(() => {
      void upsertStudyRoomParticipant(activeRoomId, currentUser, {}).catch(() => {});
    }, 25_000);

    return () => {
      window.clearInterval(heartbeat);
      unsubRoom();
      unsubParticipants();
      unsubCheckins();
      studyAudioEngine.stop();
    };
  }, [activeRoomId, currentUser, appLang]);

  // Pre-fill local goal input from participant doc once loaded
  useEffect(() => {
    if (myParticipant && !goalDraft) {
      setGoalDraft(myParticipant.study_goal || '');
    }
  }, [myParticipant, goalDraft]);

  // 250ms clock tick while inside a room for accurate synced countdown & audio sync
  useEffect(() => {
    if (!room) return;
    const tick = window.setInterval(() => {
      setNowMs(Date.now());
    }, 250);
    return () => window.clearInterval(tick);
  }, [room]);

  // Study Session Replay playback ticker
  useEffect(() => {
    if (roomSubTab !== 'replay' || !replayPlaying) return;
    const timer = window.setInterval(() => {
      setReplayProgress((prev) => {
        const next = prev + replaySpeed * 1.35;
        if (next >= 100) {
          setReplayPlaying(false);
          return 100;
        }
        return next;
      });
    }, 100);
    return () => window.clearInterval(timer);
  }, [roomSubTab, replayPlaying, replaySpeed]);

  const displayRemainingSec = useMemo(() => {
    if (!room) return 0;
    if (room.timer_status !== 'running' || room.timer_started_at_ms <= 0) {
      return room.timer_remaining_sec;
    }
    const elapsedSec = Math.max(0, Math.floor((nowMs - room.timer_started_at_ms) / 1000));
    return Math.max(0, room.timer_remaining_sec - elapsedSec);
  }, [room, nowMs]);

  const syncedMusicElapsedSec = useMemo(() => {
    if (!room) return 0;
    if (!room.music_is_playing || room.music_started_at_ms <= 0) {
      return room.music_offset_sec;
    }
    return room.music_offset_sec + Math.max(0, Math.floor((nowMs - room.music_started_at_ms) / 1000));
  }, [room, nowMs]);

  // Sync local Web Audio synthesizer with authoritative Firestore room playback state
  useEffect(() => {
    if (!room) return;
    const shouldPlay =
      room.room_mode === 'music' &&
      room.music_is_playing &&
      room.music_track_id !== 'silent' &&
      !localMuted;

    void studyAudioEngine
      .sync({
        playing: shouldPlay,
        trackId: room.music_track_id,
        elapsedSec: syncedMusicElapsedSec,
        volume: localMuted ? 0 : localVolume,
        allowStartAttempt: true,
      })
      .then((ok) => {
        setAudioBlocked(shouldPlay && !ok);
      });
  }, [
    room?.id,
    room?.room_mode,
    room?.music_is_playing,
    room?.music_track_id,
    localVolume,
    localMuted,
    syncedMusicElapsedSec,
  ]);

  const canControl = Boolean(
    room &&
      (room.control_mode === 'everyone' ||
        room.host_uid === currentUser.id ||
        currentUser.role === 'admin')
  );
  const isHostOrAdmin = Boolean(
    room && (room.host_uid === currentUser.id || currentUser.role === 'admin')
  );

  // Detect Pomodoro completion once per running block
  useEffect(() => {
    if (!room || room.timer_status !== 'running' || displayRemainingSec > 0) return;
    const cycleKey = `${room.id}_${room.timer_started_at_ms}_${room.timer_phase}`;
    if (completedCycleKeyRef.current === cycleKey) return;
    completedCycleKeyRef.current = cycleKey;

    studyAudioEngine.playCompletionBell();

    if (room.timer_phase === 'focus') {
      const nextCount = Math.min(500, (myParticipant?.pomodoros_completed || 0) + 1);
      void upsertStudyRoomParticipant(room.id, currentUser, {
        pomodoros_completed: nextCount,
        focus_status: 'break',
      }).catch(() => {});

      void checkinStudyStreak(currentUser, { pointsBonus: 15 })
        .then(() => {
          setStreakToast(
            tLabel(
              appLang,
              'Focus session completed! +15 XP added to your streak.',
              'ফোকাস সেশন সম্পন্ন! আপনার স্ট্রিকে +১৫ XP যুক্ত হয়েছে।'
            )
          );
          window.setTimeout(() => setStreakToast(''), 4500);
        })
        .catch(() => {});

      if (room.host_uid === currentUser.id || canControl) {
        void updateStudyRoomSyncState(room.id, {
          timer_status: 'idle',
          timer_remaining_sec: 0,
          timer_started_at_ms: 0,
        }).catch(() => {});
        void postStudyRoomCheckin(
          room.id,
          currentUser,
          'completed',
          `Completed ${Math.round(room.timer_duration_sec / 60)}m focus block!`
        ).catch(() => {});
      }
    } else if (room.host_uid === currentUser.id || canControl) {
      void updateStudyRoomSyncState(room.id, {
        timer_status: 'idle',
        timer_remaining_sec: 0,
        timer_started_at_ms: 0,
      }).catch(() => {});
    }
  }, [room, displayRemainingSec, myParticipant?.pomodoros_completed, currentUser, canControl, appLang]);

  const handleJoinRoom = async (targetRoom: StudyRoom) => {
    setError('');
    await studyAudioEngine.unlock();
    try {
      setActiveRoomId(targetRoom.id);
      await upsertStudyRoomParticipant(targetRoom.id, currentUser, {
        focus_status: targetRoom.timer_phase === 'break' ? 'break' : 'focusing',
      });
      await postStudyRoomCheckin(
        targetRoom.id,
        currentUser,
        'joined',
        `Joined ${targetRoom.room_mode === 'silent' ? 'Silent Co-Working' : 'Music Study'} room`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to join study room.');
    }
  };

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomName.trim()) {
      setError('Please enter a study room name.');
      return;
    }
    setCreatingRoom(true);
    setError('');
    await studyAudioEngine.unlock();
    try {
      const created = await createStudyRoom(currentUser, {
        name: newRoomName.trim(),
        topic: newRoomTopic.trim(),
        room_mode: newRoomMode,
        control_mode: newControlMode,
        durationMinutes: newDurationMin,
        trackId: newTrackId,
      });
      setNewRoomName('');
      setNewRoomTopic('');
      setCreateOpen(false);
      setActiveRoomId(created.id);
      await upsertStudyRoomParticipant(created.id, currentUser, {
        focus_status: 'focusing',
      });
      await postStudyRoomCheckin(
        created.id,
        currentUser,
        'joined',
        `Opened room "${created.name}" (${created.room_mode === 'silent' ? 'Silent Timer' : 'Synced Music'})`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create study room.');
    } finally {
      setCreatingRoom(false);
    }
  };

  const handleLeaveRoom = async () => {
    if (!activeRoomId) return;
    const leavingId = activeRoomId;
    studyAudioEngine.stop();
    setActiveRoomId(null);
    setGoalDraft('');
    await leaveStudyRoomParticipant(leavingId, currentUser.id);
  };

  const handleEndRoom = async () => {
    if (!room || !isHostOrAdmin) return;
    setSyncingAction(true);
    try {
      await closeStudyRoom(room.id);
      studyAudioEngine.stop();
      setActiveRoomId(null);
      setGoalDraft('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not end study room.');
    } finally {
      setSyncingAction(false);
    }
  };

  const handleTimerStartResume = async () => {
    if (!room || !canControl || syncingAction) return;
    setSyncingAction(true);
    setError('');
    await studyAudioEngine.unlock();
    try {
      const rem = displayRemainingSec > 0 ? displayRemainingSec : room.timer_duration_sec;
      await updateStudyRoomSyncState(room.id, {
        timer_status: 'running',
        timer_remaining_sec: rem,
        timer_started_at_ms: Date.now(),
      });
      await postStudyRoomCheckin(
        room.id,
        currentUser,
        'timer',
        `Started ${Math.ceil(rem / 60)}m ${room.timer_phase === 'break' ? 'break' : 'focus'} timer`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not start timer.');
    } finally {
      setSyncingAction(false);
    }
  };

  const handleTimerPause = async () => {
    if (!room || !canControl || syncingAction) return;
    setSyncingAction(true);
    setError('');
    try {
      await updateStudyRoomSyncState(room.id, {
        timer_status: 'paused',
        timer_remaining_sec: displayRemainingSec,
        timer_started_at_ms: 0,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not pause timer.');
    } finally {
      setSyncingAction(false);
    }
  };

  const handleTimerPreset = async (phase: 'focus' | 'break', minutes: number, autoStart = false) => {
    if (!room || !canControl || syncingAction) return;
    setSyncingAction(true);
    setError('');
    if (autoStart) await studyAudioEngine.unlock();
    try {
      const durationSec = minutes * 60;
      await updateStudyRoomSyncState(room.id, {
        timer_phase: phase,
        timer_duration_sec: durationSec,
        timer_remaining_sec: durationSec,
        timer_status: autoStart ? 'running' : 'idle',
        timer_started_at_ms: autoStart ? Date.now() : 0,
      });
      await postStudyRoomCheckin(
        room.id,
        currentUser,
        'timer',
        `Set timer to ${minutes}m ${phase === 'break' ? 'Break' : 'Focus'}`
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not update timer preset.');
    } finally {
      setSyncingAction(false);
    }
  };

  const handleToggleRoomMode = async (nextMode: StudyRoomMode) => {
    if (!room || !canControl || syncingAction) return;
    setSyncingAction(true);
    setError('');
    if (nextMode === 'music') await studyAudioEngine.unlock();
    try {
      const nextTrack =
        nextMode === 'silent'
          ? 'silent'
          : room.music_track_id === 'silent'
            ? 'lofi_rain'
            : room.music_track_id;
      await updateStudyRoomSyncState(room.id, {
        room_mode: nextMode,
        music_track_id: nextTrack,
        music_is_playing: nextMode === 'music',
        music_started_at_ms: nextMode === 'music' ? Date.now() : 0,
        music_offset_sec: 0,
      });
      await postStudyRoomCheckin(
        room.id,
        currentUser,
        'music',
        nextMode === 'silent'
          ? 'Switched room to Silent Co-Working mode'
          : 'Enabled Synchronized Music mode'
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not switch room mode.');
    } finally {
      setSyncingAction(false);
    }
  };

  const handleToggleRoomMusicPlayback = async () => {
    if (!room || !canControl || syncingAction) return;
    setSyncingAction(true);
    setError('');
    await studyAudioEngine.unlock();
    try {
      const nextPlaying = !room.music_is_playing;
      const nextTrack: StudyRoomTrackId =
        room.music_track_id === 'silent' ? 'lofi_rain' : room.music_track_id;
      await updateStudyRoomSyncState(room.id, {
        room_mode: 'music',
        music_track_id: nextTrack,
        music_is_playing: nextPlaying,
        music_started_at_ms: nextPlaying ? Date.now() : 0,
        music_offset_sec: nextPlaying ? syncedMusicElapsedSec : syncedMusicElapsedSec,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not toggle shared music.');
    } finally {
      setSyncingAction(false);
    }
  };

  const handleSelectTrack = async (trackId: StudyRoomTrackId) => {
    if (!room || !canControl || syncingAction) return;
    setSyncingAction(true);
    setError('');
    await studyAudioEngine.unlock();
    try {
      const isSilentTrack = trackId === 'silent';
      await updateStudyRoomSyncState(room.id, {
        room_mode: isSilentTrack ? 'silent' : 'music',
        music_track_id: trackId,
        music_is_playing: !isSilentTrack,
        music_started_at_ms: !isSilentTrack ? Date.now() : 0,
        music_offset_sec: 0,
      });
      const meta = STUDY_ROOM_TRACKS.find((t) => t.id === trackId);
      if (meta) {
        await postStudyRoomCheckin(
          room.id,
          currentUser,
          'music',
          isSilentTrack ? 'Muted room to Silent mode' : `Synced track: ${meta.title}`
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not switch track.');
    } finally {
      setSyncingAction(false);
    }
  };

  const handleSaveGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!room) return;
    const clean = goalDraft.trim().slice(0, 160);
    setSavingGoal(true);
    setError('');
    try {
      await upsertStudyRoomParticipant(room.id, currentUser, {
        study_goal: clean,
        focus_status: 'focusing',
      });
      if (clean) {
        await postStudyRoomCheckin(room.id, currentUser, 'goal', `Goal: ${clean}`);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update study goal.');
    } finally {
      setSavingGoal(false);
    }
  };

  const handleChangeMyStatus = async (status: StudyRoomFocusStatus) => {
    if (!room) return;
    try {
      await upsertStudyRoomParticipant(room.id, currentUser, { focus_status: status });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status.');
    }
  };

  const handleCompleteGoalMilestone = async () => {
    if (!room) return;
    const nextCount = Math.min(500, (myParticipant?.pomodoros_completed || 0) + 1);
    const label = myParticipant?.study_goal
      ? `Finished goal: "${myParticipant.study_goal}"`
      : 'Completed a focused study milestone!';
    try {
      await upsertStudyRoomParticipant(room.id, currentUser, {
        pomodoros_completed: nextCount,
      });
      await postStudyRoomCheckin(room.id, currentUser, 'completed', label);
      await checkinStudyStreak(currentUser, { pointsBonus: 10 });
      setStreakToast(
        tLabel(
          appLang,
          'Goal milestone logged! +10 XP added to your study streak.',
          'লক্ষ্য সম্পন্ন! আপনার স্টাডি স্ট্রিকে +১০ XP যুক্ত হয়েছে।'
        )
      );
      window.setTimeout(() => setStreakToast(''), 4000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not log milestone.');
    }
  };

  const timerFraction =
    room && room.timer_duration_sec > 0
      ? Math.max(0, Math.min(1, displayRemainingSec / room.timer_duration_sec))
      : 1;
  const activeTrackMeta =
    STUDY_ROOM_TRACKS.find((t) => t.id === (room?.music_track_id || 'lofi_rain')) ||
    STUDY_ROOM_TRACKS[0];

  const replayFrames = useMemo(() => {
    if (!room) return [];

    interface SnapshotActor {
      uid: string;
      name: string;
      avatar: string;
      goal: string;
      score: number;
      status: StudyRoomFocusStatus;
    }

    const baseStartMs = Date.parse(room.created_at) || Date.now();
    const actorMap = new Map<string, SnapshotActor>();

    for (const p of participants) {
      actorMap.set(p.uid, {
        uid: p.uid,
        name: p.student_name,
        avatar: p.student_avatar,
        goal: '',
        score: 0,
        status: 'focusing',
      });
    }

    const sortedCheckins = [...checkins].sort(
      (a, b) => (Date.parse(a.created_at) || 0) - (Date.parse(b.created_at) || 0)
    );

    const buildSnapshot = () =>
      Array.from(actorMap.values())
        .map((item) => ({ ...item }))
        .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));

    const formatOffsetLabel = (tsMs: number) => {
      const diffMin = Math.max(0, Math.round((tsMs - baseStartMs) / 60000));
      return `+${diffMin}m`;
    };

    const frames: Array<{
      id: string;
      timestampMs: number;
      timeLabel: string;
      kind: StudyRoomCheckin['kind'] | 'start';
      actorName: string;
      headline: string;
      phase: 'focus' | 'break';
      snapshots: SnapshotActor[];
      totalMilestones: number;
    }> = [];

    let currentPhase: 'focus' | 'break' = 'focus';
    let totalMilestones = 0;

    frames.push({
      id: 'session_start',
      timestampMs: baseStartMs,
      timeLabel: '+0m',
      kind: 'start',
      actorName: room.host_name,
      headline: `Opened "${room.name}" (${room.room_mode === 'silent' ? 'Silent Co-Working' : 'Synced Music'})`,
      phase: 'focus',
      snapshots: buildSnapshot(),
      totalMilestones: 0,
    });

    for (const item of sortedCheckins) {
      const tsMs = Date.parse(item.created_at) || baseStartMs;
      const existing = actorMap.get(item.user_id) || {
        uid: item.user_id,
        name: item.user_name,
        avatar: '',
        goal: '',
        score: 0,
        status: 'focusing' as StudyRoomFocusStatus,
      };

      if (item.kind === 'goal') {
        existing.goal = item.message.replace(/^Goal:\s*/i, '');
        existing.status = 'focusing';
      } else if (item.kind === 'completed') {
        existing.score += 1;
        totalMilestones += 1;
      } else if (item.kind === 'timer') {
        if (/break/i.test(item.message)) {
          currentPhase = 'break';
          existing.status = 'break';
        } else {
          currentPhase = 'focus';
          existing.status = 'focusing';
        }
      }

      actorMap.set(item.user_id, existing);

      frames.push({
        id: item.id,
        timestampMs: tsMs,
        timeLabel: formatOffsetLabel(tsMs),
        kind: item.kind,
        actorName: item.user_name,
        headline: item.message,
        phase: currentPhase,
        snapshots: buildSnapshot(),
        totalMilestones,
      });
    }

    // Ensure final live totals match participant state cleanly
    let adjustedFinal = false;
    for (const p of participants) {
      const existing = actorMap.get(p.uid);
      if (existing) {
        if (p.pomodoros_completed > existing.score) {
          totalMilestones += p.pomodoros_completed - existing.score;
          existing.score = p.pomodoros_completed;
          adjustedFinal = true;
        }
        if (p.study_goal && !existing.goal) {
          existing.goal = p.study_goal;
          adjustedFinal = true;
        }
        existing.status = p.focus_status;
      }
    }

    if (adjustedFinal || frames.length === 1) {
      const latestMs = Date.now();
      frames.push({
        id: 'live_checkpoint',
        timestampMs: latestMs,
        timeLabel: formatOffsetLabel(latestMs),
        kind: 'completed',
        actorName: room.name,
        headline:
          totalMilestones > 0
            ? `Group reached ${totalMilestones} completed focus ${totalMilestones === 1 ? 'milestone' : 'milestones'}`
            : `${participants.length} co-worker${participants.length === 1 ? '' : 's'} actively studying`,
        phase: room.timer_phase,
        snapshots: buildSnapshot(),
        totalMilestones,
      });
    }

    return frames;
  }, [room, checkins, participants]);

  const activeReplayIndex =
    replayFrames.length <= 1
      ? 0
      : Math.min(
          replayFrames.length - 1,
          Math.floor((replayProgress / 100) * (replayFrames.length - 0.0001))
        );
  const activeReplayFrame = replayFrames[activeReplayIndex] || null;
  const maxParticipantScore = Math.max(
    3,
    ...((activeReplayFrame?.snapshots || []).map((s) => s.score))
  );

  const handleToggleReplayPlay = () => {
    if (replayProgress >= 100) {
      setReplayProgress(0);
      setReplayPlaying(true);
      return;
    }
    setReplayPlaying((p) => !p);
  };

  const handleSeekReplayFrame = (index: number) => {
    if (replayFrames.length <= 1) {
      setReplayProgress(0);
      return;
    }
    setReplayPlaying(false);
    setReplayProgress((index / (replayFrames.length - 1)) * 100);
  };

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Header */}
      <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          {onMobileBack && !room && (
            <button
              type="button"
              onClick={onMobileBack}
              aria-label="Back to conversations"
              className="md:hidden flex h-9 w-9 items-center justify-center rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-900"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          )}
          {room && (
            <button
              type="button"
              onClick={() => void handleLeaveRoom()}
              className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 px-2.5 py-1.5 text-xs font-medium hover:border-violet-400"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span>{tLabel(appLang, 'Leave', 'বের হন')}</span>
            </button>
          )}
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 text-white flex items-center justify-center shrink-0">
            <Headphones className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-sm font-bold truncate">
              {room
                ? room.name
                : tLabel(appLang, 'Virtual Study Rooms', 'ভার্চুয়াল স্টাডি রুম')}
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
              {room
                ? `${room.topic || 'Focused co-working'} · ${participants.length} ${tLabel(
                    appLang,
                    'studying',
                    'জন পড়ছে'
                  )}`
                : tLabel(
                    appLang,
                    'Sync a shared Lo-Fi music player or silent Pomodoro timer with classmates',
                    'সহপাঠীদের সাথে রিয়েল-টাইম মিউজিক প্লেয়ার বা নীরব পোমোডোরো টাইমারে পড়ুন'
                  )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {!room ? (
            <button
              type="button"
              onClick={() => {
                setError('');
                setCreateOpen((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500"
            >
              {createOpen ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
              <span>
                {createOpen
                  ? tLabel(appLang, 'Cancel', 'বাতিল')
                  : tLabel(appLang, 'New Study Room', 'নতুন স্টাডি রুম')}
              </span>
            </button>
          ) : (
            <>
              <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => {
                    setRoomSubTab('live');
                    setReplayPlaying(false);
                  }}
                  className={`rounded-lg px-2.5 py-1 font-semibold transition-colors ${
                    roomSubTab === 'live'
                      ? 'bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  {tLabel(appLang, 'Live Room', 'লাইভ রুম')}
                </button>
                <button
                  type="button"
                  onClick={() => setRoomSubTab('replay')}
                  className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-semibold transition-colors ${
                    roomSubTab === 'replay'
                      ? 'bg-violet-600 text-white'
                      : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                  }`}
                >
                  <History className="h-3 w-3" />
                  <span>{tLabel(appLang, 'Session Replay', 'সেশন রিপ্লে')}</span>
                </button>
              </div>

              <span
                className={`hidden sm:inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                  room.room_mode === 'silent'
                    ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                    : 'bg-violet-500/15 text-violet-700 dark:text-violet-300'
                }`}
              >
                {room.room_mode === 'silent' ? (
                  <VolumeX className="h-3 w-3" />
                ) : (
                  <Music2 className="h-3 w-3" />
                )}
                <span>
                  {room.room_mode === 'silent'
                    ? tLabel(appLang, 'Silent Co-Working', 'নীরব কো-ওয়ার্কিং')
                    : tLabel(appLang, 'Synced Music', 'সিঙ্কড মিউজিক')}
                </span>
              </span>

              {isHostOrAdmin && (
                <button
                  type="button"
                  disabled={syncingAction}
                  onClick={() => void handleEndRoom()}
                  className="rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-rose-700 dark:text-rose-300 hover:bg-rose-500/20 disabled:opacity-50"
                >
                  {tLabel(appLang, 'End Room', 'রুম শেষ করুন')}
                </button>
              )}
            </>
          )}
        </div>
      </div>

      {/* Main Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {error && (
          <div className="rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-950/30 px-4 py-2.5 text-xs text-red-700 dark:text-red-300">
            {error}
          </div>
        )}

        {streakToast && (
          <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-500/10 px-4 py-2.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
            <Sparkles className="h-4 w-4 shrink-0" />
            <span>{streakToast}</span>
          </div>
        )}

        {!room ? (
          /* ================= LOBBY VIEW ================= */
          <div className="space-y-4">
            {createOpen && (
              <form
                onSubmit={handleCreateRoom}
                className="rounded-2xl border border-violet-300 dark:border-violet-800/70 bg-violet-50/40 dark:bg-violet-950/20 p-4 sm:p-5 space-y-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                    {tLabel(appLang, 'Start a Virtual Study Room', 'ভার্চুয়াল স্টাডি রুম শুরু করুন')}
                  </h4>
                  <Radio className="h-4 w-4 text-violet-500" />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                      Room Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={80}
                      value={newRoomName}
                      onChange={(e) => setNewRoomName(e.target.value)}
                      placeholder="e.g. Physics Night Grind / HSC Bio Revision"
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                      Session Focus Topic (optional)
                    </label>
                    <input
                      type="text"
                      maxLength={140}
                      value={newRoomTopic}
                      onChange={(e) => setNewRoomTopic(e.target.value)}
                      placeholder="e.g. Solve 2024 Board CQ & MCQ"
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                      Room Mode
                    </label>
                    <select
                      value={newRoomMode}
                      onChange={(e) => setNewRoomMode(e.target.value === 'silent' ? 'silent' : 'music')}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                    >
                      <option value="music">Synced Music + Timer</option>
                      <option value="silent">Silent Co-Working Timer</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                      Focus Block Length
                    </label>
                    <select
                      value={newDurationMin}
                      onChange={(e) => setNewDurationMin(Number(e.target.value))}
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                    >
                      <option value={25}>25 min (Classic Pomodoro)</option>
                      <option value={45}>45 min (Deep Sprint)</option>
                      <option value={50}>50 min (Board Paper Set)</option>
                      <option value={60}>60 min (Full Hour)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                      Timer &amp; Music Controls
                    </label>
                    <select
                      value={newControlMode}
                      onChange={(e) =>
                        setNewControlMode(e.target.value === 'host' ? 'host' : 'everyone')
                      }
                      className="w-full rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                    >
                      <option value="everyone">Collaborative (Anyone)</option>
                      <option value="host">Host Only</option>
                    </select>
                  </div>
                </div>

                {newRoomMode === 'music' && (
                  <div>
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                      Default Soundscape
                    </label>
                    <div className="grid gap-2 sm:grid-cols-2">
                      {STUDY_ROOM_TRACKS.filter((t) => t.id !== 'silent').map((track) => (
                        <button
                          key={track.id}
                          type="button"
                          onClick={() => setNewTrackId(track.id)}
                          className={`rounded-xl border p-2.5 text-left text-xs transition-colors ${
                            newTrackId === track.id
                              ? 'border-violet-500 bg-violet-500/10 text-violet-800 dark:text-violet-200'
                              : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-violet-400'
                          }`}
                        >
                          <p className="font-semibold">
                            {tLabel(appLang, track.title, track.titleBn)}
                          </p>
                          <p className="text-[11px] text-zinc-500 mt-0.5">
                            {tLabel(appLang, track.subtitle, track.subtitleBn)}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setCreateOpen(false)}
                    className="rounded-xl px-3.5 py-2 text-xs font-medium text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-900"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={creatingRoom}
                    className="rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
                  >
                    {creatingRoom ? 'Launching...' : 'Launch Study Room'}
                  </button>
                </div>
              </form>
            )}

            {loadingRooms ? (
              <p className="py-10 text-center text-xs text-zinc-500">
                Loading active virtual study rooms...
              </p>
            ) : rooms.length === 0 ? (
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 text-center space-y-3">
                <Headphones className="h-8 w-8 text-violet-500 mx-auto" />
                <div>
                  <p className="text-sm font-bold text-zinc-900 dark:text-zinc-100">
                    {tLabel(appLang, 'No live study rooms yet', 'এখন কোনো সক্রিয় স্টাডি রুম নেই')}
                  </p>
                  <p className="text-xs text-zinc-500 mt-1 max-w-md mx-auto">
                    {tLabel(
                      appLang,
                      'Start a room with synchronized Lo-Fi ambient music or a silent Pomodoro co-working clock and invite classmates to study together.',
                      'সিঙ্কড লো-ফাই মিউজিক বা নীরব পোমোডোরো টাইমারসহ একটি রুম শুরু করে সহপাঠীদের সাথে একসাথে পড়াশোনা করুন।'
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCreateOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{tLabel(appLang, 'Create First Study Room', 'প্রথম স্টাডি রুম চালু করুন')}</span>
                </button>
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2">
                {rooms.map((r) => {
                  const trackInfo = STUDY_ROOM_TRACKS.find((t) => t.id === r.music_track_id);
                  return (
                    <article
                      key={r.id}
                      className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-between gap-3 hover:border-violet-400 transition-colors"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1 rounded-lg px-2 py-0.5 text-[11px] font-semibold ${
                              r.room_mode === 'silent'
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                : 'bg-violet-500/15 text-violet-700 dark:text-violet-300'
                            }`}
                          >
                            {r.room_mode === 'silent' ? (
                              <VolumeX className="h-3 w-3" />
                            ) : (
                              <Music2 className="h-3 w-3" />
                            )}
                            <span>
                              {r.room_mode === 'silent' ? 'Silent Co-Working' : trackInfo?.title || 'Synced Music'}
                            </span>
                          </span>
                          <span className="font-mono text-[11px] text-zinc-500 tabular-nums">
                            {r.timer_status === 'running'
                              ? 'Timer Live'
                              : `${Math.round(r.timer_duration_sec / 60)}m Pomodoro`}
                          </span>
                        </div>

                        <h4 className="font-display text-base font-bold text-zinc-950 dark:text-zinc-50 truncate">
                          {r.name}
                        </h4>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2">
                          {r.topic || `Hosted by ${r.host_name}`}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-900">
                        <span className="text-[11px] text-zinc-400 truncate">
                          Host: {r.host_name}
                        </span>
                        <button
                          type="button"
                          onClick={() => void handleJoinRoom(r)}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-violet-500 shrink-0"
                        >
                          <Users className="h-3.5 w-3.5" />
                          <span>{tLabel(appLang, 'Join Room', 'যোগ দিন')}</span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        ) : roomSubTab === 'replay' && activeReplayFrame ? (
          /* ================= STUDY SESSION REPLAY (FRAMER MOTION) ================= */
          <div className="space-y-4">
            {/* Replay Transport Controls */}
            <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-violet-50/70 via-white to-indigo-50/40 dark:from-violet-950/30 dark:via-zinc-950 dark:to-slate-950 p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <History className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                  <div>
                    <h4 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                      {tLabel(appLang, 'Study Session Replay', 'স্টাডি সেশন রিপ্লে')}
                    </h4>
                    <p className="text-[11px] text-zinc-500">
                      {tLabel(
                        appLang,
                        'Synchronized timeline of group milestones, focus shifts, and study progress',
                        'দলীয় মাইলফলক ও ফোকাস অগ্রগতির সিঙ্কড ভিজ্যুয়াল টাইমলাইন'
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {([1, 2, 4] as const).map((spd) => (
                    <button
                      key={spd}
                      type="button"
                      onClick={() => setReplaySpeed(spd)}
                      className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                        replaySpeed === spd
                          ? 'bg-violet-600 text-white'
                          : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-violet-400'
                      }`}
                    >
                      {spd}x
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleToggleReplayPlay}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-500 shrink-0"
                >
                  {replayPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>
                    {replayPlaying
                      ? tLabel(appLang, 'Pause', 'থামান')
                      : replayProgress >= 100
                        ? tLabel(appLang, 'Replay', 'আবার চালান')
                        : tLabel(appLang, 'Play Replay', 'রিপ্লে চালান')}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setReplayPlaying(false);
                    setReplayProgress(0);
                  }}
                  aria-label="Restart replay"
                  className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-medium hover:border-violet-400 shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>

                <div className="flex-1 min-w-[180px] space-y-1">
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={0.5}
                    value={replayProgress}
                    onChange={(e) => {
                      setReplayPlaying(false);
                      setReplayProgress(Number(e.target.value));
                    }}
                    aria-label="Study session replay timeline scrubber"
                    className="w-full accent-violet-600 h-1.5 cursor-pointer"
                  />
                  <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500 tabular-nums">
                    <span>
                      Step {activeReplayIndex + 1} / {replayFrames.length} · {activeReplayFrame.timeLabel}
                    </span>
                    <span>{Math.round(replayProgress)}%</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Synchronized Stage: Animated Ring + Event Banner + Participant Lanes */}
            <div className="grid gap-4 lg:grid-cols-12">
              <div className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-5 flex flex-col items-center justify-between gap-4">
                <div className="w-full flex items-center justify-between text-xs">
                  <span className="font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                    {activeReplayFrame.phase === 'break' ? 'Break Window' : 'Focus Window'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono font-bold text-amber-600 dark:text-amber-400">
                    <Flame className="h-3.5 w-3.5" />
                    {activeReplayFrame.totalMilestones} milestones
                  </span>
                </div>

                <div className="relative flex h-44 w-44 items-center justify-center">
                  {!shouldReduceMotion && replayPlaying && (
                    <motion.div
                      aria-hidden="true"
                      className={`absolute inset-2 rounded-full ${
                        activeReplayFrame.phase === 'break'
                          ? 'bg-emerald-500/15'
                          : 'bg-violet-500/15'
                      }`}
                      animate={{ scale: [1, 1.07, 1], opacity: [0.55, 0.25, 0.55] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                    />
                  )}
                  <svg className="h-full w-full -rotate-90 relative z-10" viewBox="0 0 120 120">
                    <circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="7"
                      className="text-zinc-200 dark:text-zinc-800"
                    />
                    <motion.circle
                      cx="60"
                      cy="60"
                      r="52"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={326.73}
                      animate={{
                        strokeDashoffset: 326.73 * (1 - Math.max(0.04, replayProgress / 100)),
                      }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.25, ease: 'easeOut' }}
                      className={
                        activeReplayFrame.phase === 'break'
                          ? 'text-emerald-500'
                          : 'text-violet-600 dark:text-violet-400'
                      }
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center z-10 text-center px-3">
                    <span className="font-mono text-3xl font-bold tabular-nums text-zinc-950 dark:text-zinc-50">
                      {activeReplayFrame.timeLabel}
                    </span>
                    <span className="text-[11px] font-medium text-zinc-500 mt-1">
                      {activeReplayFrame.snapshots.length} active
                    </span>
                  </div>
                </div>

                <div className="w-full min-h-[74px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeReplayFrame.id}
                      initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }}
                      transition={{ duration: shouldReduceMotion ? 0 : 0.22 }}
                      className="rounded-xl border border-violet-200 dark:border-violet-800/60 bg-violet-50/70 dark:bg-violet-950/25 p-3"
                    >
                      <p className="text-[11px] font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                        {activeReplayFrame.actorName}
                      </p>
                      <p className="text-xs font-medium text-zinc-900 dark:text-zinc-100 mt-0.5 line-clamp-2">
                        {activeReplayFrame.headline}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Animated Group Progress Lanes */}
              <div className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-3.5">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-sm font-bold flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-violet-500" />
                    <span>Synchronized Group Progress</span>
                  </h4>
                  <span className="text-[11px] text-zinc-500">Live rank &amp; milestone animation</span>
                </div>

                <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                  {activeReplayFrame.snapshots.map((actor) => {
                    const widthPct = Math.min(100, Math.round((actor.score / maxParticipantScore) * 100));
                    return (
                      <motion.div
                        key={actor.uid}
                        layout={!shouldReduceMotion}
                        transition={{ type: 'spring', stiffness: 180, damping: 24 }}
                        className="rounded-xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50/70 dark:bg-zinc-900/40 p-3 space-y-2"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <Avatar name={actor.name} src={actor.avatar} size="xs" />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-zinc-950 dark:text-zinc-50 truncate">
                                {actor.name}
                              </p>
                              <p className="text-[11px] text-zinc-500 truncate">
                                {actor.goal || 'Co-working in study session'}
                              </p>
                            </div>
                          </div>
                          <span className="font-mono text-xs font-bold text-amber-600 dark:text-amber-400 shrink-0 tabular-nums">
                            {actor.score} {actor.score === 1 ? 'block' : 'blocks'}
                          </span>
                        </div>
                        <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                          <motion.div
                            className="h-full rounded-full bg-gradient-to-r from-violet-600 to-emerald-500"
                            initial={false}
                            animate={{ width: `${Math.max(actor.score > 0 ? 10 : 4, widthPct)}%` }}
                            transition={{
                              duration: shouldReduceMotion ? 0 : 0.35,
                              ease: 'easeOut',
                            }}
                          />
                        </div>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Clickable Frame Milestones */}
                {replayFrames.length > 1 && (
                  <div className="pt-2 border-t border-zinc-100 dark:border-zinc-900">
                    <p className="text-[11px] font-medium text-zinc-500 mb-2">
                      Jump to Session Event:
                    </p>
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      {replayFrames.map((frame, idx) => (
                        <button
                          key={frame.id}
                          type="button"
                          onClick={() => handleSeekReplayFrame(idx)}
                          className={`rounded-lg px-2.5 py-1 text-[11px] whitespace-nowrap transition-colors ${
                            idx === activeReplayIndex
                              ? 'bg-violet-600 text-white font-semibold'
                              : 'border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:border-violet-400'
                          }`}
                        >
                          {frame.timeLabel} · {frame.actorName.split(' ')[0]}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          /* ================= ACTIVE STUDY ROOM STAGE ================= */
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Left Stage: Synchronized Timer + Synchronized Music Player */}
            <div className="lg:col-span-7 space-y-4">
              {/* Shared Pomodoro Timer Card */}
              <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-gradient-to-br from-violet-50/70 via-white to-sky-50/40 dark:from-violet-950/25 dark:via-zinc-950 dark:to-slate-950 p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-violet-600 dark:text-violet-400" />
                    <span className="text-xs font-bold uppercase tracking-wider text-violet-600 dark:text-violet-400">
                      {room.timer_phase === 'break'
                        ? tLabel(appLang, 'Synchronized Break', 'সিঙ্কড বিরতি')
                        : tLabel(appLang, 'Synchronized Focus Clock', 'সিঙ্কড ফোকাস টাইমার')}
                    </span>
                  </div>

                  {/* Quick Mode Switch: Music vs Silent */}
                  {canControl && (
                    <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-0.5 text-[11px]">
                      <button
                        type="button"
                        disabled={syncingAction}
                        onClick={() => void handleToggleRoomMode('music')}
                        className={`rounded-lg px-2.5 py-1 font-semibold transition-colors ${
                          room.room_mode === 'music'
                            ? 'bg-violet-600 text-white'
                            : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                        }`}
                      >
                        Music Room
                      </button>
                      <button
                        type="button"
                        disabled={syncingAction}
                        onClick={() => void handleToggleRoomMode('silent')}
                        className={`rounded-lg px-2.5 py-1 font-semibold transition-colors ${
                          room.room_mode === 'silent'
                            ? 'bg-emerald-600 text-white'
                            : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                        }`}
                      >
                        Silent Timer
                      </button>
                    </div>
                  )}
                </div>

                {/* Circular Countdown Display */}
                <div className="flex flex-col items-center py-2 space-y-3">
                  <div className="relative flex h-44 w-44 items-center justify-center">
                    <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120">
                      <circle
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="7"
                        className="text-zinc-200 dark:text-zinc-800"
                      />
                      <circle
                        cx="60"
                        cy="60"
                        r="52"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeDasharray={326.73}
                        strokeDashoffset={326.73 * (1 - timerFraction)}
                        className={
                          room.timer_phase === 'break'
                            ? 'text-emerald-500 transition-all duration-300'
                            : 'text-violet-600 dark:text-violet-400 transition-all duration-300'
                        }
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="font-mono text-4xl font-bold tracking-tight tabular-nums text-zinc-950 dark:text-zinc-50">
                        {formatMmSs(displayRemainingSec)}
                      </span>
                      <span className="mt-1 text-[11px] font-medium uppercase tracking-wider text-zinc-500">
                        {room.timer_status === 'running'
                          ? tLabel(appLang, 'Running Live', 'লাইভ চলছে')
                          : room.timer_status === 'paused'
                            ? tLabel(appLang, 'Paused', 'বিরতি')
                            : tLabel(appLang, 'Ready', 'প্রস্তুত')}
                      </span>
                    </div>
                  </div>

                  {/* Primary Timer Controls */}
                  {canControl ? (
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      {room.timer_status === 'running' ? (
                        <button
                          type="button"
                          disabled={syncingAction}
                          onClick={() => void handleTimerPause()}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-400 disabled:opacity-50"
                        >
                          <Pause className="h-3.5 w-3.5" />
                          <span>Pause for All</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          disabled={syncingAction}
                          onClick={() => void handleTimerStartResume()}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-5 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
                        >
                          <Play className="h-3.5 w-3.5" />
                          <span>
                            {room.timer_status === 'paused' ? 'Resume Synced' : 'Start Synced Timer'}
                          </span>
                        </button>
                      )}

                      <button
                        type="button"
                        disabled={syncingAction}
                        onClick={() =>
                          void handleTimerPreset(
                            room.timer_phase,
                            Math.round(room.timer_duration_sec / 60),
                            false
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 py-2 text-xs font-medium hover:border-violet-400 disabled:opacity-50"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Reset</span>
                      </button>
                    </div>
                  ) : (
                    <p className="text-[11px] text-zinc-500">
                      Timer &amp; music synced by host ({room.host_name})
                    </p>
                  )}

                  {/* Quick Focus/Break Presets */}
                  {canControl && (
                    <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                      <button
                        type="button"
                        disabled={syncingAction}
                        onClick={() => void handleTimerPreset('focus', 25, true)}
                        className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-medium hover:border-violet-400"
                      >
                        25m Focus
                      </button>
                      <button
                        type="button"
                        disabled={syncingAction}
                        onClick={() => void handleTimerPreset('focus', 50, true)}
                        className="rounded-lg border border-zinc-200 dark:border-zinc-800 px-2.5 py-1 text-[11px] font-medium hover:border-violet-400"
                      >
                        50m Deep
                      </button>
                      <button
                        type="button"
                        disabled={syncingAction}
                        onClick={() => void handleTimerPreset('break', 5, true)}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300"
                      >
                        <Coffee className="h-3 w-3" />
                        <span>5m Break</span>
                      </button>
                      <button
                        type="button"
                        disabled={syncingAction}
                        onClick={() => void handleTimerPreset('break', 10, true)}
                        className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 dark:border-emerald-900/60 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300"
                      >
                        <Coffee className="h-3 w-3" />
                        <span>10m Break</span>
                      </button>
                    </div>
                  )}
                </div>
              </section>

              {/* Shared Synchronized Music Deck */}
              <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 sm:p-5 space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                        room.room_mode === 'silent'
                          ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                          : 'bg-violet-500/15 text-violet-600 dark:text-violet-400'
                      }`}
                    >
                      {room.room_mode === 'silent' ? (
                        <VolumeX className="h-4 w-4" />
                      ) : (
                        <Music2 className="h-4 w-4" />
                      )}
                    </span>
                    <div>
                      <h4 className="font-display text-sm font-bold text-zinc-950 dark:text-zinc-50">
                        {room.room_mode === 'silent'
                          ? tLabel(appLang, 'Silent Co-Working Mode', 'নীরব কো-ওয়ার্কিং মোড')
                          : tLabel(appLang, activeTrackMeta.title, activeTrackMeta.titleBn)}
                      </h4>
                      <p className="text-[11px] text-zinc-500">
                        {room.room_mode === 'silent'
                          ? tLabel(
                              appLang,
                              'Audio is muted room-wide for distraction-free revision.',
                              'পূর্ণ মনোযোগের জন্য রুমের সবার অডিও নীরব রাখা হয়েছে।'
                            )
                          : `${
                              room.music_is_playing ? 'Playing synced' : 'Paused'
                            } · ${formatMmSs(syncedMusicElapsedSec)}`}
                      </p>
                    </div>
                  </div>

                  {room.room_mode === 'music' && canControl && (
                    <button
                      type="button"
                      disabled={syncingAction}
                      onClick={() => void handleToggleRoomMusicPlayback()}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50"
                    >
                      {room.music_is_playing ? (
                        <>
                          <Pause className="h-3.5 w-3.5" />
                          <span>Pause Music</span>
                        </>
                      ) : (
                        <>
                          <Play className="h-3.5 w-3.5" />
                          <span>Play Synced</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* Browser Autoplay Unlock Prompt */}
                {audioBlocked && !localMuted && room.room_mode === 'music' && room.music_is_playing && (
                  <button
                    type="button"
                    onClick={async () => {
                      const ok = await studyAudioEngine.unlock();
                      if (ok) {
                        setAudioBlocked(false);
                        void studyAudioEngine.sync({
                          playing: true,
                          trackId: room.music_track_id,
                          elapsedSec: syncedMusicElapsedSec,
                          volume: localVolume,
                          allowStartAttempt: true,
                        });
                      }
                    }}
                    className="w-full rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-500/15 px-3 py-2 text-xs font-semibold text-amber-800 dark:text-amber-200 hover:bg-amber-500/25"
                  >
                    Tap here to enable synced room audio in your browser
                  </button>
                )}

                {/* Track Selector */}
                {canControl && (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {STUDY_ROOM_TRACKS.map((t) => {
                      const selected =
                        room.room_mode === 'silent' ? t.id === 'silent' : room.music_track_id === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          disabled={syncingAction}
                          onClick={() => void handleSelectTrack(t.id)}
                          className={`rounded-xl border px-2.5 py-2 text-left text-[11px] transition-colors ${
                            selected
                              ? 'border-violet-500 bg-violet-500/10 text-violet-700 dark:text-violet-300 font-semibold'
                              : 'border-zinc-200 dark:border-zinc-800 hover:border-violet-400 text-zinc-600 dark:text-zinc-300'
                          }`}
                        >
                          <span className="block truncate">{tLabel(appLang, t.title, t.titleBn)}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Personal Volume & Local Mute */}
                <div className="flex items-center gap-3 pt-2 border-t border-zinc-100 dark:border-zinc-900">
                  <button
                    type="button"
                    onClick={() => setLocalMuted((m) => !m)}
                    aria-label={localMuted ? 'Unmute local audio' : 'Mute local audio'}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300 hover:border-violet-400"
                  >
                    {localMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                  </button>
                  <div className="flex-1">
                    <div className="flex items-center justify-between text-[11px] text-zinc-500 mb-1">
                      <span>{tLabel(appLang, 'My Local Volume', 'আমার ভলিউম')}</span>
                      <span className="font-mono tabular-nums">
                        {localMuted ? 'Muted' : `${Math.round(localVolume * 100)}%`}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={localMuted ? 0 : Math.round(localVolume * 100)}
                      onChange={(e) => {
                        const v = Number(e.target.value) / 100;
                        setLocalVolume(v);
                        if (v > 0 && localMuted) setLocalMuted(false);
                      }}
                      className="w-full accent-violet-600 h-1.5"
                    />
                  </div>
                </div>
              </section>
            </div>

            {/* Right Column: Accountability Goals, Co-Workers & Activity Feed */}
            <div className="lg:col-span-5 space-y-4">
              {/* My Study Goal & Status */}
              <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Target className="h-4 w-4 text-violet-500" />
                    <h4 className="font-display text-sm font-bold">
                      {tLabel(appLang, 'My Study Goal', 'আমার স্টাডি লক্ষ্য')}
                    </h4>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-amber-600 dark:text-amber-400">
                    <Flame className="h-3.5 w-3.5" />
                    {myParticipant?.pomodoros_completed || 0} done
                  </span>
                </div>

                <form onSubmit={handleSaveGoal} className="flex gap-2">
                  <input
                    type="text"
                    maxLength={160}
                    value={goalDraft}
                    onChange={(e) => setGoalDraft(e.target.value)}
                    placeholder="e.g. Finish Chemistry Ch.3 formulas"
                    className="flex-1 min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 px-3 py-2 text-xs focus:border-violet-500 focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={savingGoal}
                    className="rounded-xl bg-violet-600 px-3 py-2 text-xs font-semibold text-white hover:bg-violet-500 disabled:opacity-50 shrink-0"
                  >
                    {savingGoal ? '...' : 'Set'}
                  </button>
                </form>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-800 p-0.5 text-[11px]">
                    {(
                      [
                        { id: 'focusing' as const, label: 'Focusing' },
                        { id: 'break' as const, label: 'Break' },
                        { id: 'away' as const, label: 'Away' },
                      ] as const
                    ).map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => void handleChangeMyStatus(st.id)}
                        className={`rounded-lg px-2.5 py-1 font-medium transition-colors ${
                          (myParticipant?.focus_status || 'focusing') === st.id
                            ? 'bg-violet-600 text-white'
                            : 'text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleCompleteGoalMilestone()}
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-500"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>Goal Done!</span>
                  </button>
                </div>
              </section>

              {/* Co-Workers List */}
              <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="font-display text-sm font-bold flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-violet-500" />
                    <span>{tLabel(appLang, 'Co-Workers Here', 'সহপাঠী সদস্য')}</span>
                  </h4>
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {participants.length}
                  </span>
                </div>

                <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                  {participants.map((p) => (
                    <div
                      key={p.uid}
                      className="flex items-start gap-2.5 rounded-xl border border-zinc-100 dark:border-zinc-900 bg-zinc-50/70 dark:bg-zinc-900/40 p-2.5"
                    >
                      <Avatar
                        name={p.student_name}
                        src={p.student_avatar}
                        size="sm"
                        online={p.focus_status === 'focusing'}
                        onClick={() => onViewProfile(p.uid)}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onViewProfile(p.uid)}
                            className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 truncate hover:underline flex items-center gap-1"
                          >
                            <span>{p.student_name}</span>
                            {p.uid === room.host_uid && (
                              <Crown className="h-3 w-3 text-amber-500 shrink-0" />
                            )}
                          </button>
                          <span
                            className={`rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${
                              p.focus_status === 'focusing'
                                ? 'bg-violet-500/15 text-violet-700 dark:text-violet-300'
                                : p.focus_status === 'break'
                                  ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                                  : 'bg-zinc-200 dark:bg-zinc-800 text-zinc-500'
                            }`}
                          >
                            {p.focus_status}
                          </span>
                        </div>
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate mt-0.5">
                          {p.study_goal || `${p.student_section} · Studying quietly`}
                        </p>
                      </div>
                      {p.pomodoros_completed > 0 && (
                        <span className="font-mono text-[10px] font-bold text-amber-600 dark:text-amber-400 shrink-0">
                          🔥{p.pomodoros_completed}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              {/* Accountability Check-Ins Log */}
              <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 p-4 space-y-2.5">
                <h4 className="font-display text-sm font-bold">
                  {tLabel(appLang, 'Accountability Log', 'অ্যাকাউন্টেবিলিটি লগ')}
                </h4>
                {checkins.length === 0 ? (
                  <p className="text-xs text-zinc-400 py-3 text-center">
                    No milestones logged yet. Set your study goal above!
                  </p>
                ) : (
                  <div className="space-y-2 max-h-44 overflow-y-auto pr-1">
                    {checkins.map((item) => (
                      <div key={item.id} className="text-xs flex items-start justify-between gap-2">
                        <p className="text-zinc-700 dark:text-zinc-300 leading-snug">
                          <span className="font-semibold text-zinc-950 dark:text-zinc-50">
                            {item.user_name}:
                          </span>{' '}
                          {item.message}
                        </p>
                        <span className="text-[10px] text-zinc-400 shrink-0 tabular-nums">
                          {item.created_at ? formatRelativeTime(item.created_at) : ''}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
