const http = require("http");
const { pool, ready } = require("./db");
const { cache } = require("./cache");

const port = Number(process.env.PORT || 3000);

const server = http.createServer(async (req, res) => {
  if (req.url === "/healthz") {
    try {
      await pool.query("SELECT 1");
      res.writeHead(200).end("ok");
    } catch (err) {
      res.writeHead(503).end("database unreachable");
    }
    return;
  }
  try {
    const r = await pool.query(
      "SELECT source, count(*)::int AS n, max(at) AS last FROM events GROUP BY source ORDER BY source");
    res.writeHead(200, { "Content-Type": "application/json" });
    const beats = Number(await cache.get("worker:beats")) || 0;
    res.end(JSON.stringify({ events: r.rows, workerBeats: beats }, null, 2));
  } catch (err) {
    console.error("read events:", err.message);
    res.writeHead(500).end("could not read events");
  }
});

Promise.all([ready(), cache.connect()])
  .then(() => server.listen(port, () => console.log(`web listening on ${port}`)))
  .catch((err) => {
    console.error("database setup failed:", err.message);
    process.exit(1);
  });
