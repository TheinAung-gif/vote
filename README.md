# VoteSphere — starter project

This is the first responsive front-end prototype for the school election platform.

## Files
- `index.html` — landing page and sign-in dialog
- `styles.css` — responsive visual design
- `app.js` — English/Burmese language switcher and prototype interactions
- `schema.sql` — PostgreSQL/Supabase database schema foundation

## Run locally
Open `index.html` in a browser, or serve this folder with a local static server.

## Important: prototype, not live voting
The sign-in form is intentionally a visual prototype. It does not authenticate users,
store votes, or protect student data yet. Do not use it for a real election.

A real internet deployment needs:
1. A hosted backend/database (for example Supabase/PostgreSQL).
2. Authenticated student, teacher-admin, and super-admin accounts.
3. Server-side vote submission and database uniqueness enforcement.
4. Strict row-level security. Never put a database service-role secret in front-end code.
5. A secure student onboarding flow and a recovery process for credentials.

The database schema includes a unique `(election_id, student_id)` constraint so a
student can vote once per election round. New election rounds have separate IDs.

## Privacy note
The requested teacher report includes which student voted for which candidate.
That means voting is confidential from other students, but not anonymous from the
teacher/admin. Clearly disclose this to students before they vote. Keep student
access to the votes table disabled; teacher reporting should be provided through
a narrowly authorized server-side endpoint.
