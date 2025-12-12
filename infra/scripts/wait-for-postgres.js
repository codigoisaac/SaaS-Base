const { exec } = require("node:child_process");

function checkPostgres() {
  exec("docker exec postgres-dev pg_isready --host localhost", handleReturn);

  function handleReturn(error, stdout) {
    const postgresIsReady = stdout.search("accepting connections") !== -1;

    if (!postgresIsReady) {
      process.stdout.write(".");
      checkPostgres();
      return;
    }

    console.log("\n🟢 Postgres is ready and accepting connections!\n\n");
  }
}

process.stdout.write("\n\n🔴 Waiting for Postgres to accept connections...");

checkPostgres();
