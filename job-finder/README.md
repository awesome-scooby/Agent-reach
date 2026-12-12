# Job Finder

A phone page (Claude artifact) plus a daily Claude scheduled task.

- Page: https://claude.ai/artifact/4Qvh58mRMJfAwMqAXVDpqN (`index.html` here is its source)
- Scheduled task: "Job Finder daily search", 6:47am Melbourne time, prompt in `runner-prompt.md`
- Data (CV, profile, jobs, run status) lives only in the artifact's private database, not in this repo.

Sources: SEEK / LinkedIn / Indeed job-alert emails via Gmail, web search (each ad opened and checked), and company career sites via
career-ops (pinned c07d845) `discover-ats.mjs` + `scan.mjs`. It never submits applications.
