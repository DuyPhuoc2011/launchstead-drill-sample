const { pool, ready, flag } = require("./db");
const { cache } = require("./cache");

async function beat() {
  if (await flag("worker_crash")) {
    console.error("worker_crash flag is on: exiting");
    process.exit(1);
  }
  await pool.query("INSERT INTO events (source) VALUES ('worker')");
  await cache.incr("worker:beats");
  console.log("worker heartbeat");
}

Promise.all([ready(), cache.connect()])
  .then(() => {
    beat().catch((err) => console.error("beat:", err.message));
    setInterval(() => beat().catch((err) => console.error("beat:", err.message)), 30000);
  })
  .catch((err) => {
    console.error("database setup failed:", err.message);
    process.exit(1);
  });
