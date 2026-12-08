export type UserRole = 'student' | 'admin';
export type UserStatus = 'pending' | 'approved' | 'suspended' | 'banned' | 'rejected';

export interface User {
  id: string;
  email: string;
  full_name: string;
  nickname: string;
  section: string;
  bio: string;
  avatar_url: string;
  tshirt_size: string;
  role: UserRole;
  status: UserStatus;
  status_reason?: string;
  is_permanent_admin?: boolean;
  profile_completed: number;
  last_seen_at: string;
  created_at: string;
  is_online?: boolean;
  posts_count?: number;
  memories_count?: number;
}

export interface Post {
  id: string;
  user_id: string;
  content: string;
  image_url: string;
  voice_url: string;
  voice_duration: number;
  shares_count: number;
  created_at: string;
  author_name: string;
  author_nickname: string;
  author_section: string;
  author_avatar: string;
  author_role: UserRole;
  likes_count: number;
  comments_count: number;
  liked_by_me: boolean;
}

export interface PostComment {
  id: string;
  post_id: string;
  user_id: string;
  content: string;
  created_at: string;
  author_name: string;
  author_nickname: string;
  author_section: string;
  author_avatar: string;
  author_role: UserRole;
}

export interface ChatMessage {
  id: string;
  sender_id: string;
  recipient_id: string | null;
  room: 'batch' | 'dm';
  content: string;
  image_url: string;
  voice_url: string;
  voice_duration: number;
  attachment_url: string;
  attachment_name: string;
  attachment_type: string;
  attachment_size: number;
  read_at: string | null;
  created_at: string;
  sender_name: string;
  sender_nickname: string;
  sender_section: string;
  sender_avatar: string;
  sender_role: UserRole;
}

export interface ConversationPeer {
  id: string;
  full_name: string;
  nickname: string;
  section: string;
  avatar_url: string;
  role: UserRole;
  last_seen_at: string;
  is_online: boolean;
  unread_count: number;
  last_message: {
    id: string;
    sender_id: string;
    recipient_id: string;
    content: string;
    image_url: string;
    voice_url: string;
    read_at: string | null;
    created_at: string;
  } | null;
}

export type NoticeCategory = 'Academic Update' | 'Exam & Routine' | 'Study Resources' | 'General Notice';

export interface Notice {
  id: string;
  author_id: string;
  title: string;
  content: string;
  category: NoticeCategory;
  pinned: boolean;
  image_url: string;
  created_at: string;
  updated_at: string;
  author_name: string;
  author_avatar: string;
}

export interface PollOption {
  id: string;
  label: string;
  sort_order: number;
  votes_count: number;
}

export interface Poll {
  id: string;
  created_by: string;
  creator_name: string;
  question: string;
  description: string;
  deadline_at: string;
  is_closed: boolean;
  created_at: string;
  options: PollOption[];
  total_votes: number;
  my_option_id: string | null;
  is_expired: boolean;
}

export interface MemoryAlbum {
  id: string;
  title: string;
  description: string;
  cover_url: string;
  photos_count: number;
  created_at: string;
}

export interface MemoryItem {
  id: string;
  album_id: string;
  album_title: string;
  user_id: string;
  caption: string;
  image_url: string;
  created_at: string;
  author_name: string;
  author_nickname: string;
  author_section: string;
  author_avatar: string;
  likes_count: number;
  liked_by_me: boolean;
}

export interface ReportItem {
  id: string;
  reporter_id: string;
  reporter_name: string;
  target_type: 'post' | 'comment' | 'message' | 'memory' | 'farewell';
  target_id: string;
  target_parent_id?: string;
  target_preview: string;
  reason: string;
  details: string;
  status: 'open' | 'resolved_removed' | 'dismissed';
  reviewer_name: string | null;
  reviewed_at: string | null;
  created_at: string;
}

export interface InviteCode {
  id: string;
  code: string;
  label: string;
  max_uses: number;
  uses_count: number;
  active: boolean;
  creator_name: string | null;
  created_at: string;
}

export interface AuditLogItem {
  id: string;
  actor_id: string | null;
  actor_name: string | null;
  actor_email: string | null;
  action: string;
  target_type: string;
  target_id: string | null;
  metadata: string;
  created_at: string;
}

export interface AdminStats {
  totalStudents: number;
  pendingApprovals: number;
  activeLast24h: number;
  onlineNow: number;
  openReports: number;
  totalPosts: number;
  totalMessages: number;
  totalMemories: number;
}

export interface RagDayEventConfig {
  title: string;
  eventDate: string;
}

export interface ScheduleItem {
  id: string;
  time_label: string;
  title: string;
  location: string;
  description: string;
  sort_order: number;
  created_at: string;
}

export interface FarewellNote {
  id: string;
  author_id: string;
  recipient_name: string;
  message: string;
  created_at: string;
  author_name: string;
  author_nickname: string;
  author_section: string;
  author_avatar: string;
}

export interface TShirtSummaryRow {
  section: string;
  S: number;
  M: number;
  L: number;
  XL: number;
  XXL: number;
  Unset: number;
  total: number;
}

export interface ModerationBundle {
  posts: Array<{
    id: string;
    user_id: string;
    content: string;
    image_url: string;
    voice_url: string;
    created_at: string;
    author_name: string;
    author_section: string;
    author_status: UserStatus;
    author_is_permanent: boolean;
  }>;
  comments: Array<{
    id: string;
    post_id: string;
    user_id: string;
    content: string;
    created_at: string;
    author_name: string;
    author_section: string;
    author_status: UserStatus;
    author_is_permanent: boolean;
  }>;
  messages: Array<{
    id: string;
    sender_id: string;
    room: string;
    content: string;
    image_url: string;
    voice_url: string;
    created_at: string;
    sender_name: string;
    sender_section: string;
    sender_status: UserStatus;
    author_is_permanent: boolean;
  }>;
  memories: Array<{
    id: string;
    user_id: string;
    caption: string;
    image_url: string;
    album_title: string;
    created_at: string;
    author_name: string;
    author_section: string;
    author_status: UserStatus;
    author_is_permanent: boolean;
  }>;
  farewellNotes: Array<{
    id: string;
    author_id: string;
    recipient_name: string;
    message: string;
    created_at: string;
    author_name: string;
    author_section: string;
    author_status: UserStatus;
    author_is_permanent: boolean;
  }>;
}

export type GameId = 'snake' | '2048' | 'memory' | 'reaction';

export interface GameScore {
  id: string;
  game_id: GameId;
  user_id: string;
  player_name: string;
  player_section: string;
  player_avatar: string;
  score: number;
  metric_label: string;
  updated_at: string;
}
