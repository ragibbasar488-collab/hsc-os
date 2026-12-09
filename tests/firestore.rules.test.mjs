import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Firestore Security Rules Emulator Test Suite
 *
 * Run locally with Java 21+ and `@firebase/rules-unit-testing`:
 *   npm i -D @firebase/rules-unit-testing
 *   firebase emulators:exec --only firestore "node --test tests/firestore.rules.test.mjs"
 */
const rulesUnitPkg = '@firebase/rules-unit-testing';

async function loadHarness() {
  let mod;
  try {
    mod = await import(rulesUnitPkg);
  } catch {
    throw new Error(
      'Missing @firebase/rules-unit-testing. Install with `npm i -D @firebase/rules-unit-testing` and run inside `firebase emulators:exec --only firestore`.'
    );
  }
  const rules = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
  return mod.initializeTestEnvironment({
    projectId: 'hsc-os-rules-test',
    firestore: { rules },
  });
}

test('Firestore tightened rules: legitimate client ops succeed & adversarial writes fail', async (t) => {
  const testEnv = await loadHarness();
  t.after(async () => {
    await testEnv.cleanup();
  });

  const uid = 'student_01';
  const rejectedUid = 'student_rejected';
  const nowIso = new Date().toISOString();

  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await db.doc(`profiles/${uid}`).set({
      uid,
      full_name: 'Test Student',
      nickname: 'TS',
      section: 'Science',
      gender: 'male',
      gender_verified_status: 'verified',
      hsc_batch: '2026',
      college_name: 'Dhaka College',
      bio: '',
      avatar_url: '',
      tshirt_size: 'M',
      role: 'student',
      status: 'approved',
      is_permanent_admin: false,
      profile_completed: 1,
      invite_code_used: 'HSC2027JOIN',
      last_seen_at: nowIso,
      created_at: nowIso,
    });
    await db.doc(`profiles/${rejectedUid}`).set({
      uid: rejectedUid,
      full_name: 'Banned User',
      nickname: '',
      section: 'Science',
      gender: 'male',
      gender_verified_status: 'unverified',
      hsc_batch: '2026',
      college_name: 'Dhaka College',
      bio: '',
      avatar_url: '',
      tshirt_size: 'M',
      role: 'student',
      status: 'rejected',
      is_permanent_admin: false,
      profile_completed: 0,
      invite_code_used: '',
      last_seen_at: nowIso,
      created_at: nowIso,
    });
    await db.doc('invite_codes/HSC2027JOIN').set({
      code: 'HSC2027JOIN',
      created_by: 'admin_01',
      max_uses: 100,
      uses_count: 1,
      active: true,
      created_at: nowIso,
    });
    await db.doc('posts/post_1').set({
      user_id: uid,
      content: 'Physics Vector Formula Notes',
      image_url: '',
      voice_url: '',
      voice_duration: 0,
      shares_count: 0,
      likes_count: 0,
      comments_count: 0,
      author_name: 'Test Student',
      author_nickname: 'TS',
      author_section: 'Science',
      author_avatar: '',
      author_role: 'student',
      created_at: nowIso,
    });
  });

  const { assertSucceeds, assertFails } = await import(rulesUnitPkg);
  const studentDb = testEnv.authenticatedContext(uid, { email_verified: true, email: 's1@example.com' }).firestore();
  const rejectedDb = testEnv.authenticatedContext(rejectedUid, { email_verified: true, email: 'bad@example.com' }).firestore();

  await t.test('atomic post like counter sync allows batch with likes subdoc and blocks orphan increment', async () => {
    await assertFails(studentDb.doc('posts/post_1').update({ likes_count: 1 }));

    const likeBatch = studentDb.batch();
    likeBatch.set(studentDb.doc(`posts/post_1/likes/${uid}`), { uid, created_at: nowIso });
    likeBatch.update(studentDb.doc('posts/post_1'), { likes_count: 1 });
    await assertSucceeds(likeBatch.commit());

    const unlikeBatch = studentDb.batch();
    unlikeBatch.delete(studentDb.doc(`posts/post_1/likes/${uid}`));
    unlikeBatch.update(studentDb.doc('posts/post_1'), { likes_count: 0 });
    await assertSucceeds(unlikeBatch.commit());
  });

  await t.test('study_streaks allows normal daily check-in and blocks forged point jumps', async () => {
    const baseStreak = {
      uid,
      user_name: 'Test Student',
      user_section: 'Science',
      user_avatar: '',
      current_streak: 1,
      longest_streak: 1,
      total_checkins: 1,
      total_points: 25,
      last_checkin_date: '2026-12-09',
      target_exam_name: 'HSC 2027',
      target_exam_date: '2027-06-30',
      updated_at: nowIso,
    };
    await assertSucceeds(studentDb.doc(`study_streaks/${uid}`).set(baseStreak));
    await assertSucceeds(
      studentDb.doc(`study_streaks/${uid}`).set({
        ...baseStreak,
        current_streak: 2,
        longest_streak: 2,
        total_checkins: 2,
        total_points: 50,
      })
    );
    await assertFails(
      studentDb.doc(`study_streaks/${uid}`).set({
        ...baseStreak,
        current_streak: 99,
        longest_streak: 99,
        total_checkins: 99,
        total_points: 50000,
      })
    );
  });

  await t.test('mock_test_scores enforces single-step attempts and monotonic rating_points', async () => {
    const docPath = `mock_test_scores/physics__${uid}`;
    const baseScore = {
      subject_id: 'physics',
      subject_name: 'Physics',
      user_id: uid,
      student_name: 'Test Student',
      student_section: 'Science',
      student_avatar: '',
      best_score: 18,
      total_questions: 20,
      accuracy_pct: 90,
      time_taken_sec: 120,
      rating_points: 850,
      attempts: 1,
      updated_at: nowIso,
    };
    await assertSucceeds(studentDb.doc(docPath).set(baseScore));
    await assertSucceeds(
      studentDb.doc(docPath).set({ ...baseScore, attempts: 2, rating_points: 910, best_score: 19 })
    );
    await assertFails(
      studentDb.doc(docPath).set({ ...baseScore, attempts: 50, rating_points: 9999 })
    );
  });

  await t.test('pro_passes requires strict UTC ISO timestamps and forbids self-granting pro_season', async () => {
    await assertSucceeds(
      studentDb.doc(`pro_passes/${uid}`).set({
        uid,
        plan_tier: 'reward_pass',
        source: 'rewarded_ad',
        expires_at: '2026-12-10T05:00:00.000Z',
        updated_at: '2026-12-09T05:00:00.000Z',
      })
    );
    await assertFails(
      studentDb.doc(`pro_passes/${uid}`).set({
        uid,
        plan_tier: 'pro_season',
        source: 'admin_grant',
        expires_at: '2099-12-31T00:00:00.000Z',
        updated_at: '2026-12-09T05:00:00.000Z',
      })
    );
    await assertFails(
      studentDb.doc(`pro_passes/${uid}`).set({
        uid,
        plan_tier: 'reward_pass',
        source: 'rewarded_ad',
        expires_at: 'invalid-date-string',
        updated_at: '2026-12-09T05:00:00.000Z',
      })
    );
  });

  await t.test('invite_codes blocks rejected profiles from incrementing uses_count', async () => {
    await assertFails(rejectedDb.doc('invite_codes/HSC2027JOIN').update({ uses_count: 2 }));
    const res = await assertSucceeds(
      studentDb.doc('invite_codes/HSC2027JOIN').update({ uses_count: 2 })
    );
    assert.ok(res === undefined || typeof res === 'object');
  });
});
