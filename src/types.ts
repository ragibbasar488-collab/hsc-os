export type UserRole = 'student' | 'admin';
export type UserStatus = 'pending' | 'approved' | 'suspended' | 'banned' | 'rejected';
export type UserGender = 'male' | 'female';
export type GenderVerifiedStatus = 'unverified' | 'pending' | 'verified' | 'flagged';

export interface User {
  id: string;
  email: string;
  full_name: string;
  nickname: string;
  section: string;
  gender?: UserGender | '';
  gender_verified_status?: GenderVerifiedStatus;
  google_display_name?: string;
  google_photo_url?: string;
  google_email_verified?: boolean;
  verification_selfie_url?: string;
  verification_submitted_at?: string;
  verification_note?: string;
  date_of_birth?: string;
  hsc_batch?: string;
  college_name?: string;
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

export interface ChatAttachment {
  url: string;
  name: string;
  mimeType: string;
  size: number;
}

export type ChatRoomKind = 'batch' | 'male_group' | 'female_group' | 'dm';

export interface ChatMessage {
  id: string;
  sender_id: string;
  recipient_id: string | null;
  room: ChatRoomKind;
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
  gender?: UserGender | '';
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
    attachment_name?: string;
    attachment_type?: string;
    read_at: string | null;
    created_at: string;
  } | null;
}

export type FriendshipStatus = 'pending' | 'accepted' | 'declined';

export interface Friendship {
  id: string;
  users: string[];
  requester_id: string;
  recipient_id: string;
  status: FriendshipStatus;
  created_at: string;
  updated_at: string;
}

export interface UserBlock {
  id: string;
  blocker_uid: string;
  blocked_uid: string;
  created_at: string;
}

export type CallType = 'audio' | 'video';
export type CallStatus = 'ringing' | 'active' | 'ended' | 'declined' | 'missed';

export interface CallSession {
  id: string;
  caller_id: string;
  caller_name: string;
  caller_avatar: string;
  callee_id: string;
  callee_name: string;
  callee_avatar: string;
  call_type: CallType;
  status: CallStatus;
  offer_sdp: string;
  answer_sdp: string;
  started_at: string;
  answered_at: string;
  ended_at: string;
  updated_at: string;
}

export interface CallIceCandidate {
  id: string;
  sender_id: string;
  role: 'caller' | 'callee';
  candidate: string;
  sdp_mid: string | null;
  sdp_mline_index: number | null;
  created_at: string;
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

export interface ReportItem {
  id: string;
  reporter_id: string;
  reporter_name: string;
  target_type: 'post' | 'comment' | 'message' | 'profile';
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
  user_id: string | null;
  previous_value: string;
  new_value: string;
  timestamp: string;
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
}

export interface GroupEnrollmentRow {
  section: string;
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
    attachment_name?: string;
    created_at: string;
    sender_name: string;
    sender_section: string;
    sender_status: UserStatus;
    author_is_permanent: boolean;
  }>;
}

export type GameId =
  | 'snake'
  | '2048'
  | 'memory'
  | 'reaction'
  | 'formula_rush'
  | 'stroop'
  | 'matrix'
  | 'equation_duel';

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

export type BookmarkItemType = 'post' | 'resource';

export interface BookmarkItem {
  id: string;
  user_id: string;
  item_type: BookmarkItemType;
  item_id: string;
  title: string;
  subtitle: string;
  snippet: string;
  url: string;
  media_url: string;
  attachment_name: string;
  attachment_type: string;
  attachment_size: number;
  created_at: string;
}

export interface SharedStudyDocument {
  id: string;
  title: string;
  url: string;
  name: string;
  mimeType: string;
  size: number;
  sender_name: string;
  sender_section: string;
  created_at: string;
}

export type FlashcardRating = 'again' | 'hard' | 'good' | 'easy';

export interface FlashcardItem {
  id: string;
  front: string;
  back: string;
  hint: string;
  repetitions: number;
  intervalDays: number;
  easeFactor: number;
  lapses: number;
  dueAt: string;
  lastReviewedAt: string;
  createdAt: string;
}

export interface FlashcardDeck {
  id: string;
  user_id: string;
  title: string;
  subject: string;
  description: string;
  cards: FlashcardItem[];
  created_at: string;
  updated_at: string;
}

export type AdPlacement = 'feed' | 'rail' | 'games' | 'formulas' | 'interstitial';
export type AdCategory = 'Sponsor' | 'Affiliate' | 'Course' | 'Video Spotlight';
export type AdSourceMode = 'auto' | 'adsense_first' | 'sponsors_first';

export interface MonetizationSettings {
  ads_enabled: boolean;
  adsense_client_id: string;
  adsense_slot_feed: string;
  adsense_slot_rail: string;
  adsense_slot_interstitial: string;
  interstitial_enabled: boolean;
  auto_sync_enabled: boolean;
  adsense_auto_ads: boolean;
  ad_rotation_seconds: number;
  ad_source_mode: AdSourceMode;
  auto_hide_unfilled: boolean;
  ad_feed_url: string;
  bkash_enabled: boolean;
  nagad_enabled: boolean;
  rocket_enabled: boolean;
  bkash_masked: string;
  nagad_masked: string;
  rocket_masked: string;
  hosted_bkash_url: string;
  hosted_nagad_url: string;
  pro_monthly_bdt: number;
  pro_season_bdt: number;
  rewarded_pass_hours: number;
  updated_at: string;
}

export interface PayoutSecrets {
  bkash_number: string;
  nagad_number: string;
  rocket_number: string;
  updated_at: string;
}

export interface SupportTransaction {
  id: string;
  reference_code: string;
  user_id: string;
  user_name: string;
  amount_bdt: number;
  payment_method: 'bKash' | 'Nagad';
  masked_destination: string;
  gateway_mode: 'hosted_link' | 'verified_request';
  sender_hint: string;
  trx_id: string;
  note: string;
  status: 'requested' | 'submitted' | 'confirmed' | 'declined';
  confirmation_message: string;
  confirmed_by: string;
  confirmed_at: string;
  created_at: string;
  updated_at: string;
}

export interface SupporterWallEntry {
  id: string;
  user_id: string;
  user_name: string;
  user_avatar: string;
  amount_bdt: number;
  payment_method: 'bKash' | 'Nagad';
  note: string;
  confirmed_at: string;
  created_at: string;
}

export interface StudyStreak {
  uid: string;
  user_name: string;
  user_section: string;
  user_avatar: string;
  current_streak: number;
  longest_streak: number;
  total_checkins: number;
  total_points: number;
  last_checkin_date: string;
  target_exam_name: string;
  target_exam_date: string;
  updated_at: string;
}

export interface SponsorAd {
  id: string;
  sponsor_name: string;
  title: string;
  description: string;
  cta_label: string;
  cta_url: string;
  video_url?: string;
  placement: AdPlacement;
  category: AdCategory;
  price_badge: string;
  active: boolean;
  impressions: number;
  clicks: number;
  estimated_cpm_bdt: number;
  created_by: string;
  created_at: string;
  updated_at: string;
}

export interface ProOrder {
  id: string;
  user_id: string;
  user_name: string;
  plan_id: 'monthly' | 'season';
  amount_bdt: number;
  payment_method: 'bKash' | 'Nagad' | 'Rocket' | 'Bank/Card';
  sender_number: string;
  trx_id: string;
  status: 'pending' | 'approved' | 'rejected';
  admin_note: string;
  reviewed_at: string;
  created_at: string;
}

export interface ProPass {
  uid: string;
  plan_tier: 'reward_pass' | 'pro_monthly' | 'pro_season';
  source: 'rewarded_ad' | 'bkash_order' | 'admin_grant';
  expires_at: string;
  updated_at: string;
}

export type MockTestSubjectId =
  | 'all_science'
  | 'physics'
  | 'chemistry'
  | 'higher_math'
  | 'biology'
  | 'ict'
  | 'commerce'
  | 'humanities'
  | 'english_bangla';

export interface MockTestScore {
  id: string;
  subject_id: MockTestSubjectId;
  subject_name: string;
  user_id: string;
  student_name: string;
  student_section: string;
  student_avatar: string;
  best_score: number;
  total_questions: number;
  accuracy_pct: number;
  time_taken_sec: number;
  rating_points: number;
  attempts: number;
  updated_at: string;
}

export interface PdfPackSection {
  heading: string;
  keyPoints: string[];
  formulas?: string[];
  examTip?: string;
}

export interface CuratedPdfPack {
  id: string;
  title: string;
  titleBn: string;
  subject: string;
  subjectBn?: string;
  stream: 'Science' | 'Commerce' | 'Humanities' | 'Common';
  paper: string;
  paperBn?: string;
  edition: string;
  pagesCount: number;
  highlights: string[];
  highlightsBn?: string[];
  sections: PdfPackSection[];
  sectionsBn?: PdfPackSection[];
}

export type StudyRoomMode = 'music' | 'silent';
export type StudyRoomControlMode = 'everyone' | 'host';
export type StudyRoomTimerStatus = 'idle' | 'running' | 'paused';
export type StudyRoomTimerPhase = 'focus' | 'break';
export type StudyRoomTrackId =
  | 'lofi_rain'
  | 'piano_night'
  | 'synth_focus'
  | 'brown_noise'
  | 'silent';
export type StudyRoomFocusStatus = 'focusing' | 'break' | 'away';
export type StudyRoomCheckinKind = 'joined' | 'goal' | 'completed' | 'timer' | 'music';

export interface StudyRoom {
  id: string;
  name: string;
  topic: string;
  room_mode: StudyRoomMode;
  control_mode: StudyRoomControlMode;
  host_uid: string;
  host_name: string;
  is_active: boolean;
  timer_status: StudyRoomTimerStatus;
  timer_phase: StudyRoomTimerPhase;
  timer_duration_sec: number;
  timer_remaining_sec: number;
  timer_started_at_ms: number;
  music_track_id: StudyRoomTrackId;
  music_is_playing: boolean;
  music_started_at_ms: number;
  music_offset_sec: number;
  created_at: string;
  updated_at: string;
}

export interface StudyRoomParticipant {
  uid: string;
  room_id: string;
  student_name: string;
  student_section: string;
  student_avatar: string;
  study_goal: string;
  focus_status: StudyRoomFocusStatus;
  pomodoros_completed: number;
  joined_at: string;
  last_heartbeat_at_ms: number;
}

export interface StudyRoomCheckin {
  id: string;
  room_id: string;
  user_id: string;
  user_name: string;
  user_avatar: string;
  kind: StudyRoomCheckinKind;
  message: string;
  created_at: string;
}

export type CurriculumStream =
  | 'Science'
  | 'Arts / Humanities'
  | 'Commerce / Business Studies'
  | 'Common';

export type CurriculumModuleType = 'note' | 'mcq_practice';

export interface CurriculumModule {
  id: string;
  title: string;
  subject: string;
  stream: CurriculumStream;
  module_type: CurriculumModuleType;
  summary: string;
  content: string;
  mcq_question?: string;
  mcq_options?: string[];
  mcq_correct_index?: number;
  mcq_explanation?: string;
  source_label: 'Admin Curated Note' | 'Admin Practice MCQ';
  author_id: string;
  author_name: string;
  created_at: string;
  updated_at: string;
}

