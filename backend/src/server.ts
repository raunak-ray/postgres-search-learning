import app from "./app";
import { pool } from "./config/db";
import { env } from "./config/env";

const server = app.listen(env.PORT, () => {
  console.log(`API running on ${env.BASE_URL}`);
  console.log(`Health check: ${env.BASE_URL}/health`);
});

let shuttingDown = false;

// Close the HTTP server and the Postgres pool before exiting. Without this,
// keep-alive sockets and idle DB clients keep the process alive after Ctrl+C,
// which leaves port 5000 occupied and makes the next `bun run dev` fail.
function shutdown(signal: NodeJS.Signals) {
  if (shuttingDown) return;
  shuttingDown = true;

  console.log(`\n${signal} received, shutting down...`);

  server.close(() => {
    pool.end().finally(() => process.exit(0));
  });

  // `close` only stops new connections; keep-alive ones can hold it open.
  server.closeAllConnections();

  // Shutdown must never hang the terminal.
  setTimeout(() => process.exit(1), 5000).unref();
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
