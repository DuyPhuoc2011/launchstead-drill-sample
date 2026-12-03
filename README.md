# launchstead-drill-sample

A small app for drilling Launchstead's server path: a web service, a worker, a
cron job every 5 minutes (UTC), Redis (`cache`) and Postgres.

- `GET /` lists the events the worker and the cron job wrote, and the worker's
  heartbeat count kept in Redis.
- `GET /healthz` checks the database.
- Drill switches live in the `drill_flags` table:
  - `worker_crash`: the worker exits with code 1 (a crash loop).
  - `tick_fail`: the cron run exits with code 1.

```sql
INSERT INTO drill_flags (name, enabled) VALUES ('worker_crash', true)
  ON CONFLICT (name) DO UPDATE SET enabled = EXCLUDED.enabled;
```
