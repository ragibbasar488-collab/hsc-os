-- RAGVERSE 27 — Supabase PostgreSQL Schema, RLS Policies, Storage & Realtime
-- Run this migration in your Supabase SQL Editor or via `supabase db push`.

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Profiles (linked to Supabase Auth users)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  full_name TEXT NOT NULL,
  nickname TEXT NOT NULL DEFAULT '',
  section TEXT NOT NULL DEFAULT '',
  bio TEXT NOT NULL DEFAULT '',
  avatar_url TEXT NOT NULL DEFAULT '',
  tshirt_size TEXT NOT NULL DEFAULT '',
  role TEXT NOT NULL DEFAULT 'student' CHECK (role IN ('student', 'admin')),
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'suspended', 'rejected')),
  profile_completed BOOLEAN NOT NULL DEFAULT FALSE,
  last_seen_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Helper functions for RLS (SECURITY DEFINER avoids recursive RLS reads)
CREATE OR REPLACE FUNCTION public.is_approved_member()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND status = 'approved'
  );
$$;

CREATE OR REPLACE FUNCTION public.is_batch_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles
    WHERE id = auth.uid() AND role = 'admin' AND status = 'approved'
  );
$$;

-- 2. Invitation Codes
CREATE TABLE IF NOT EXISTS public.invite_codes (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  label TEXT NOT NULL DEFAULT 'Batch 27 Invite',
  max_uses INT NOT NULL DEFAULT 50,
  uses_count INT NOT NULL DEFAULT 0,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. Social Feed
CREATE TABLE IF NOT EXISTS public.posts (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  voice_url TEXT NOT NULL DEFAULT '',
  voice_duration INT NOT NULL DEFAULT 0,
  shares_count INT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.post_likes (
  post_id BIGINT NOT NULL REFERENCES public.posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (post_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.post_comments (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  post_id BIGINT NOT NULL REFERENCES public.posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Messaging (Batch Group Chat + Protected 1:1 DMs)
CREATE TABLE IF NOT EXISTS public.messages (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  recipient_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  room TEXT NOT NULL DEFAULT 'batch' CHECK (room IN ('batch', 'dm')),
  content TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL DEFAULT '',
  voice_url TEXT NOT NULL DEFAULT '',
  voice_duration INT NOT NULL DEFAULT 0,
  read_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 5. Official Announcements
CREATE TABLE IF NOT EXISTS public.notices (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  author_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('T-Shirt Collection', 'Event Schedule', 'Rag Day Instructions', 'General Notice')),
  pinned BOOLEAN NOT NULL DEFAULT FALSE,
  image_url TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 6. Polling System (1 vote per student)
CREATE TABLE IF NOT EXISTS public.polls (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  created_by UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  deadline_at TIMESTAMPTZ NOT NULL,
  is_closed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.poll_options (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  poll_id BIGINT NOT NULL REFERENCES public.polls(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS public.poll_votes (
  poll_id BIGINT NOT NULL REFERENCES public.polls(id) ON DELETE CASCADE,
  option_id BIGINT NOT NULL REFERENCES public.poll_options(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (poll_id, user_id)
);

-- 7. Rag Day Memories
CREATE TABLE IF NOT EXISTS public.memory_albums (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL DEFAULT '',
  cover_url TEXT NOT NULL DEFAULT '',
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.memories (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  album_id BIGINT NOT NULL REFERENCES public.memory_albums(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  caption TEXT NOT NULL DEFAULT '',
  image_url TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.memory_likes (
  memory_id BIGINT NOT NULL REFERENCES public.memories(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (memory_id, user_id)
);

-- 8. Reports & Audit Logs
CREATE TABLE IF NOT EXISTS public.reports (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  reporter_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  target_type TEXT NOT NULL CHECK (target_type IN ('post', 'comment', 'message', 'memory')),
  target_id BIGINT NOT NULL,
  reason TEXT NOT NULL,
  details TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'resolved_removed', 'dismissed')),
  reviewed_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  reviewed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.audit_logs (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  actor_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  target_type TEXT NOT NULL DEFAULT '',
  target_id BIGINT,
  metadata TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security across ALL tables
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invite_codes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.polls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.poll_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.poll_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memory_albums ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.memory_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "profiles_select" ON public.profiles FOR SELECT
  USING (id = auth.uid() OR public.is_approved_member() OR public.is_batch_admin());

CREATE POLICY "profiles_insert_self" ON public.profiles FOR INSERT
  WITH CHECK (id = auth.uid() AND role = 'student');

CREATE POLICY "profiles_update_self" ON public.profiles FOR UPDATE
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid() AND role = (SELECT role FROM public.profiles WHERE id = auth.uid()));

CREATE POLICY "profiles_admin_update" ON public.profiles FOR UPDATE
  USING (public.is_batch_admin());

CREATE POLICY "invites_admin_all" ON public.invite_codes FOR ALL
  USING (public.is_batch_admin());

CREATE POLICY "posts_select_approved" ON public.posts FOR SELECT
  USING (public.is_approved_member());
CREATE POLICY "posts_insert_approved" ON public.posts FOR INSERT
  WITH CHECK (public.is_approved_member() AND user_id = auth.uid());
CREATE POLICY "posts_delete_owner_or_admin" ON public.posts FOR DELETE
  USING (user_id = auth.uid() OR public.is_batch_admin());

CREATE POLICY "post_likes_select" ON public.post_likes FOR SELECT USING (public.is_approved_member());
CREATE POLICY "post_likes_insert" ON public.post_likes FOR INSERT WITH CHECK (public.is_approved_member() AND user_id = auth.uid());
CREATE POLICY "post_likes_delete" ON public.post_likes FOR DELETE USING (user_id = auth.uid());

CREATE POLICY "comments_select" ON public.post_comments FOR SELECT USING (public.is_approved_member());
CREATE POLICY "comments_insert" ON public.post_comments FOR INSERT WITH CHECK (public.is_approved_member() AND user_id = auth.uid());
CREATE POLICY "comments_delete" ON public.post_comments FOR DELETE USING (user_id = auth.uid() OR public.is_batch_admin());

-- Protected Private Messages: Batch messages visible to approved students; DMs strictly scoped to sender/recipient
CREATE POLICY "messages_select_scoped" ON public.messages FOR SELECT
  USING (
    public.is_approved_member() AND (
      room = 'batch' OR sender_id = auth.uid() OR recipient_id = auth.uid()
    )
  );
CREATE POLICY "messages_insert_scoped" ON public.messages FOR INSERT
  WITH CHECK (public.is_approved_member() AND sender_id = auth.uid());
CREATE POLICY "messages_update_read" ON public.messages FOR UPDATE
  USING (room = 'dm' AND recipient_id = auth.uid());
CREATE POLICY "messages_delete_owner_or_admin" ON public.messages FOR DELETE
  USING (sender_id = auth.uid() OR public.is_batch_admin());

-- Official Announcements: Approved members read, Admin only write
CREATE POLICY "notices_select" ON public.notices FOR SELECT USING (public.is_approved_member());
CREATE POLICY "notices_admin_write" ON public.notices FOR ALL USING (public.is_batch_admin());

-- Polls & Votes
CREATE POLICY "polls_select" ON public.polls FOR SELECT USING (public.is_approved_member());
CREATE POLICY "polls_admin_write" ON public.polls FOR ALL USING (public.is_batch_admin());
CREATE POLICY "poll_options_select" ON public.poll_options FOR SELECT USING (public.is_approved_member());
CREATE POLICY "poll_options_admin_write" ON public.poll_options FOR ALL USING (public.is_batch_admin());
CREATE POLICY "poll_votes_select" ON public.poll_votes FOR SELECT USING (public.is_approved_member());
CREATE POLICY "poll_votes_insert_once" ON public.poll_votes FOR INSERT
  WITH CHECK (
    public.is_approved_member() AND user_id = auth.uid() AND
    EXISTS (
      SELECT 1 FROM public.polls p
      WHERE p.id = poll_id AND NOT p.is_closed AND p.deadline_at > NOW()
    )
  );

-- Memories
CREATE POLICY "albums_select" ON public.memory_albums FOR SELECT USING (public.is_approved_member());
CREATE POLICY "albums_admin_write" ON public.memory_albums FOR ALL USING (public.is_batch_admin());
CREATE POLICY "memories_select" ON public.memories FOR SELECT USING (public.is_approved_member());
CREATE POLICY "memories_insert" ON public.memories FOR INSERT WITH CHECK (public.is_approved_member() AND user_id = auth.uid());
CREATE POLICY "memories_delete" ON public.memories FOR DELETE USING (user_id = auth.uid() OR public.is_batch_admin());
CREATE POLICY "memory_likes_all" ON public.memory_likes FOR ALL USING (public.is_approved_member() AND user_id = auth.uid());

-- Reports & Audit Logs
CREATE POLICY "reports_insert" ON public.reports FOR INSERT WITH CHECK (public.is_approved_member() AND reporter_id = auth.uid());
CREATE POLICY "reports_admin_all" ON public.reports FOR ALL USING (public.is_batch_admin());
CREATE POLICY "audit_logs_admin_read" ON public.audit_logs FOR SELECT USING (public.is_batch_admin());

-- 9. Official Rag Day Event Settings
CREATE TABLE IF NOT EXISTS public.event_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE public.event_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "event_settings_select" ON public.event_settings FOR SELECT USING (public.is_approved_member());
CREATE POLICY "event_settings_admin_write" ON public.event_settings FOR ALL USING (public.is_batch_admin());

-- Storage Bucket for Ragverse Media
INSERT INTO storage.buckets (id, name, public)
VALUES ('ragverse-media', 'ragverse-media', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "ragverse_media_read" ON storage.objects FOR SELECT
  USING (bucket_id = 'ragverse-media');
CREATE POLICY "ragverse_media_upload" ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'ragverse-media' AND auth.role() = 'authenticated');

-- Realtime Publication
ALTER PUBLICATION supabase_realtime ADD TABLE public.messages;
ALTER PUBLICATION supabase_realtime ADD TABLE public.posts;
ALTER PUBLICATION supabase_realtime ADD TABLE public.poll_votes;
ALTER PUBLICATION supabase_realtime ADD TABLE public.notices;
ALTER PUBLICATION supabase_realtime ADD TABLE public.event_settings;
