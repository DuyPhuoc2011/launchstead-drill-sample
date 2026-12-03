const { createClient } = require("redis");

// The worker counts its heartbeats in Redis; the web page shows the count.
const cache = createClient({ url: process.env.REDIS_URL });
cache.on("error", (err) => console.error("redis:", err.message));

module.exports = { cache };
