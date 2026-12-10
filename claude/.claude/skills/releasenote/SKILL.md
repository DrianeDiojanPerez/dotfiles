---
name: releasenote
description: Write release notes for the current branch as raw markdown, as numbered deploy steps with code blocks. Run only when the user types /releasenote.
disable-model-invocation: true
---

## Release notes

Write the steps someone must follow to put the current branch on production.
The reader deploys the build. They do not need a list of what the code does.

### Find out what changed

Read these before writing. Do not guess.

1. `git branch --show-current`, and the default branch (`master` or `main`).
2. `git log --oneline <default>..HEAD` and `git diff --stat <default>..HEAD`.
3. `git diff <default>..HEAD -- .env.example` for added, removed or changed settings.
4. New or changed files under `migration/`, `migrations/`, or any `.sql` file in the diff.
5. Anything else a deployer must do by hand: new services, cron jobs, folders,
   permissions, data cleanup.

If a step needs something that is not in the repo (a live host, a real account
name), leave a clear placeholder like `SERVICE_ACCOUNT_NAME` or an empty `""`.
Never print a real password, key or token.

### Format

Return the notes inside one fenced block with four backticks and the language
`markdown`, so the user can copy the raw text. Inside it:

- First line is `# Release notes`.
- One numbered list. Each step is one short plain sentence that ends with a period.
- A code block under a step is indented three spaces so it stays inside the list.
- Keep the steps in the order they must be done.

Use the steps that apply, in this order:

1. `Merge` and the branch name in backticks.
2. `Change` followed by `.env` in backticks, then a `diff` block. Lines to add start with `+`,
   lines to remove start with `-`, and an unchanged line for context starts with a space.
   Keep the section comment (for example `# Recording Configuration`) when there is one.
3. `Run the SQL. Run this before starting the new build.` with the SQL in a `sql` block,
   wrapped in `BEGIN;` and `COMMIT;`. Say which database when the project has more than one.
4. `Deploy the new build. Replace the binary and restart the service.`
5. Cleanup or follow-up SQL that must run after the deploy, one step per query,
   each in its own `sql` block wrapped in `BEGIN;` and `COMMIT;`.
6. Steps that can be skipped end with `(optional).`

Leave out a step that does not apply. Do not add a summary, a "what changed"
section, or known issues inside the block.

### Example

````markdown
# Release notes

1. Merge `compressed-recordings-cl`.
2. Change `.env`.

   ```diff
    # Recording Configuration
   -RECORDINGS_PATH="storage/recordings"
    RECORDINGS_FILE_NAME="recording.mp3"
   -RECORDINGS_COPY_APPROVED=true
   ```

3. Run the SQL. Run this before starting the new build.

   ```sql
   BEGIN;

   CREATE TABLE IF NOT EXISTS recording_files(
       recording_id BIGINT PRIMARY KEY,
       audio BYTEA NOT NULL
   );

   COMMIT;
   ```

4. Deploy the new build. Replace the binary and restart the service.
5. Delete the old recordings.

   ```sql
   BEGIN;

   DELETE FROM recordings r
   WHERE NOT EXISTS (SELECT 1 FROM recording_files f WHERE f.recording_id = r.id);

   COMMIT;
   ```

6. Reset the recording ids (optional).

   ```sql
   SELECT setval('recordings_id_seq', COALESCE((SELECT MAX(id) FROM recordings), 0) + 1, false);
   ```
````

### After the block

Below the block, in one or two short lines, say what you could not confirm from
the repo (for example a live value you left empty, or SQL you did not run).
If there is nothing, say nothing.
