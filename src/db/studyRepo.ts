import { and, desc, eq } from 'drizzle-orm';
import { db } from './index.ts';
import { aiNotes, examAttempts, savedFormulas, studyLogs, users } from './schema.ts';

export async function getOrCreateSqlUser(
  uid: string,
  email: string,
  displayName = '',
  stream = 'Science'
) {
  try {
    const result = await db
      .insert(users)
      .values({
        uid,
        email: email || `${uid}@hsc.local`,
        displayName,
        stream,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email: email || `${uid}@hsc.local`,
          ...(displayName ? { displayName } : {}),
          ...(stream ? { stream } : {}),
        },
      })
      .returning();
    return result[0];
  } catch (error) {
    console.error('Cloud SQL user upsert failed:', error);
    throw new Error('Unable to sync student profile right now.', { cause: error });
  }
}

export async function listSavedFormulasForUid(uid: string, email: string) {
  try {
    const user = await getOrCreateSqlUser(uid, email);
    return await db
      .select()
      .from(savedFormulas)
      .where(eq(savedFormulas.userId, user.id))
      .orderBy(desc(savedFormulas.createdAt));
  } catch (error) {
    console.error('listSavedFormulasForUid failed:', error);
    throw new Error('Could not load saved formulas.', { cause: error });
  }
}

export async function toggleSavedFormulaForUid(
  uid: string,
  email: string,
  payload: { formulaId: string; subject: string; title: string; note?: string }
) {
  try {
    const user = await getOrCreateSqlUser(uid, email);
    const existing = await db
      .select()
      .from(savedFormulas)
      .where(
        and(eq(savedFormulas.userId, user.id), eq(savedFormulas.formulaId, payload.formulaId))
      );

    if (existing.length > 0) {
      await db
        .delete(savedFormulas)
        .where(
          and(eq(savedFormulas.userId, user.id), eq(savedFormulas.formulaId, payload.formulaId))
        );
      return { saved: false };
    }

    const inserted = await db
      .insert(savedFormulas)
      .values({
        userId: user.id,
        formulaId: payload.formulaId,
        subject: payload.subject,
        title: payload.title,
        note: payload.note ?? '',
      })
      .returning();
    return { saved: true, record: inserted[0] };
  } catch (error) {
    console.error('toggleSavedFormulaForUid failed:', error);
    throw new Error('Could not update saved formula.', { cause: error });
  }
}

export async function recordExamAttemptForUid(
  uid: string,
  email: string,
  payload: {
    subject: string;
    stream: string;
    totalQuestions: number;
    correctCount: number;
    scorePercent: number;
    durationSec: number;
  }
) {
  try {
    const user = await getOrCreateSqlUser(uid, email);
    const inserted = await db
      .insert(examAttempts)
      .values({
        userId: user.id,
        subject: payload.subject,
        stream: payload.stream,
        totalQuestions: payload.totalQuestions,
        correctCount: payload.correctCount,
        scorePercent: payload.scorePercent,
        durationSec: payload.durationSec,
      })
      .returning();
    return inserted[0];
  } catch (error) {
    console.error('recordExamAttemptForUid failed:', error);
    throw new Error('Could not save mock exam result.', { cause: error });
  }
}

export async function listExamAttemptsForUid(uid: string, email: string) {
  try {
    const user = await getOrCreateSqlUser(uid, email);
    return await db
      .select()
      .from(examAttempts)
      .where(eq(examAttempts.userId, user.id))
      .orderBy(desc(examAttempts.createdAt))
      .limit(30);
  } catch (error) {
    console.error('listExamAttemptsForUid failed:', error);
    throw new Error('Could not load exam history.', { cause: error });
  }
}

export async function addStudyLogForUid(
  uid: string,
  email: string,
  payload: { subject: string; topic: string; minutes: number; studyDate: string }
) {
  try {
    const user = await getOrCreateSqlUser(uid, email);
    const inserted = await db
      .insert(studyLogs)
      .values({
        userId: user.id,
        subject: payload.subject,
        topic: payload.topic,
        minutes: payload.minutes,
        studyDate: payload.studyDate,
      })
      .returning();
    return inserted[0];
  } catch (error) {
    console.error('addStudyLogForUid failed:', error);
    throw new Error('Could not record study log.', { cause: error });
  }
}

export async function listStudyLogsForUid(uid: string, email: string) {
  try {
    const user = await getOrCreateSqlUser(uid, email);
    return await db
      .select()
      .from(studyLogs)
      .where(eq(studyLogs.userId, user.id))
      .orderBy(desc(studyLogs.createdAt))
      .limit(40);
  } catch (error) {
    console.error('listStudyLogsForUid failed:', error);
    throw new Error('Could not load study logs.', { cause: error });
  }
}

export async function saveAiNoteForUid(
  uid: string,
  email: string,
  payload: { subject: string; prompt: string; responseText: string }
) {
  try {
    const user = await getOrCreateSqlUser(uid, email);
    const inserted = await db
      .insert(aiNotes)
      .values({
        userId: user.id,
        subject: payload.subject,
        prompt: payload.prompt,
        responseText: payload.responseText,
      })
      .returning();
    return inserted[0];
  } catch (error) {
    console.error('saveAiNoteForUid failed:', error);
    throw new Error('Could not save AI study note.', { cause: error });
  }
}

export async function listAiNotesForUid(uid: string, email: string) {
  try {
    const user = await getOrCreateSqlUser(uid, email);
    return await db
      .select()
      .from(aiNotes)
      .where(eq(aiNotes.userId, user.id))
      .orderBy(desc(aiNotes.createdAt))
      .limit(20);
  } catch (error) {
    console.error('listAiNotesForUid failed:', error);
    throw new Error('Could not load saved AI notes.', { cause: error });
  }
}
