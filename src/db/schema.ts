import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(),
  email: text('email').notNull(),
  displayName: text('display_name').notNull().default(''),
  stream: text('stream').notNull().default('Science'),
  createdAt: timestamp('created_at').defaultNow(),
});

export const savedFormulas = pgTable('saved_formulas', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  formulaId: text('formula_id').notNull(),
  subject: text('subject').notNull(),
  title: text('title').notNull(),
  note: text('note').notNull().default(''),
  createdAt: timestamp('created_at').defaultNow(),
});

export const examAttempts = pgTable('exam_attempts', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  subject: text('subject').notNull(),
  stream: text('stream').notNull(),
  totalQuestions: integer('total_questions').notNull(),
  correctCount: integer('correct_count').notNull(),
  scorePercent: integer('score_percent').notNull(),
  durationSec: integer('duration_sec').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const studyLogs = pgTable('study_logs', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  subject: text('subject').notNull(),
  topic: text('topic').notNull(),
  minutes: integer('minutes').notNull(),
  studyDate: text('study_date').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const aiNotes = pgTable('ai_notes', {
  id: serial('id').primaryKey(),
  userId: integer('user_id')
    .references(() => users.id, { onDelete: 'cascade' })
    .notNull(),
  subject: text('subject').notNull(),
  prompt: text('prompt').notNull(),
  responseText: text('response_text').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const usersRelations = relations(users, ({ many }) => ({
  savedFormulas: many(savedFormulas),
  examAttempts: many(examAttempts),
  studyLogs: many(studyLogs),
  aiNotes: many(aiNotes),
}));

export const savedFormulasRelations = relations(savedFormulas, ({ one }) => ({
  user: one(users, {
    fields: [savedFormulas.userId],
    references: [users.id],
  }),
}));

export const examAttemptsRelations = relations(examAttempts, ({ one }) => ({
  user: one(users, {
    fields: [examAttempts.userId],
    references: [users.id],
  }),
}));

export const studyLogsRelations = relations(studyLogs, ({ one }) => ({
  user: one(users, {
    fields: [studyLogs.userId],
    references: [users.id],
  }),
}));

export const aiNotesRelations = relations(aiNotes, ({ one }) => ({
  user: one(users, {
    fields: [aiNotes.userId],
    references: [users.id],
  }),
}));
