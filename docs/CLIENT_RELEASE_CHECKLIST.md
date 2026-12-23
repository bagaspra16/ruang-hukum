# Ruang Hukum — client revision / release checklist

24 December 2026. Application changes are local; additive assessment schema is applied on the configured Supabase server. No application deployment.

## Verified in this revision

- Homepage and first chapter of each module available without sign-in; later chapters redirect to sign-in with safe return path. Protected chapter bodies stay server-side.
- Explicit quiz intro and manual start. Existing module practice is separate from the official chapter quiz.
- Chapter quiz pages are configured for 20/35/50 questions (easy/medium/hard); official question banks require approval and the full count before start.
- Account-based chapter progress, preparation-guide completion, and official assessment results. No trust in local storage for official eligibility.
- Try Out server checks: active Premium, all three relevant PIH chapters marked complete, submitted attempts for each chapter (passing is not required), matching preparation guide, approved bank and enabled exam config.
- Supabase user isolation and grading RPCs tested with synthetic fixtures in disposable PostgreSQL. No answer key returned at start; score computed server-side; cross-account submission and direct answer-table reads denied.
- TypeScript, Next production build (32 routes), 12 HTTP smoke checks including protected routes, 5 Lex AI regression tests, git diff whitespace check.

## Required before launch

1. **Applied** `supabase/migrations/20261224010000_learning_assessments.sql` to the verified Ruang Hukum Supabase project on 24 December. Readback: 83 assessment configuration rows (81 chapter levels + 2 disabled Try Outs), 0 approved questions, RLS enabled on all five tables, authenticated answer-table reads denied, anonymized role cannot start assessments; authenticated read-only RPC status returned expected empty progress and locked assessments. Authenticated browser E2E with dedicated QA accounts is still necessary. Existing device-local completion is not automatically imported across accounts.
2. Activate Google OAuth in Supabase and exact Google Cloud OAuth app with approved production/staging callback URLs; then test account sign-in. Existing UI button is OAuth, not One Tap. One Tap requires client ID/config and separate browser acceptance testing.
3. Confirm curriculum mismatch: original requirements 3 categories / 18 chapters; existing catalog 6 categories / 27 chapters. Do not silently remove existing content. Confirm final catalog with client.
4. Approved question bank with bilingual prompts/options, source reference, correct key and chapter/difficulty mapping. `rh_assessment_questions` only exposes approved questions through safe RPCs. The official Try Out configs are disabled until question count, duration, grade, and bank are approved. Never seed synthetic test fixtures into production or mark unreviewed questions approved.
5. Confirm Premium and trial terms and authorized payment provider if applicable. Entitlement is server-controlled; checkout currently disabled instead of simulating payments. Test official release with paid/non-paid QA accounts, attempts, expiry and retry.
6. Verify actual deployment, domain/name selection, authenticated browser E2E and client UAT. Do not announce 100% or “launched” based only on local build.

## Approved bank import contract

Import trusted entries via admin/migration workflow, not client-side API:
- `assessment_id`: e.g. `ls-1:easy` or `tryout-01`; must exist in rh_assessments.
- `question_id` and `question_en`: Indonesian and English prompt.
- `options_id` and `options_en`: JSON objects A/B/C/D to answer text.
- `correct_key`: A, B, C or D.
- `source_reference`: precise source/material chapter and revision.
- `approved`: false until authorized legal content reviewer approves. No answer key is client-visible.
