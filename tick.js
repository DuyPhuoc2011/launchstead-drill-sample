const { pool, ready, flag } = require("./db");

async function main() {
  await ready();
  if (await flag("tick_fail")) {
    console.error("tick_fail flag is on: failing this run");
    process.exitCode = 1;
  } else {
    await pool.query("INSERT INTO events (source) VALUES ('tick')");
    console.log("tick done");
  }
  await pool.end();
}

main().catch((err) => {
  console.error("tick failed:", err.message);
  process.exit(1);
});
