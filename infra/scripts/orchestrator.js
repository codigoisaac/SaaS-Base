import retry from "async-retry";
import database from "../database";

// Web server must be running in order for the tests to work. Otherwise they will take some time and then timeout. Make sure you ran `npm run dev` on another terminal.

async function waitForAllServices() {
  await waitForWebServer();

  async function waitForWebServer() {
    return retry(fetchStatusPage, { retries: 100 });

    async function fetchStatusPage() {
      const response = await fetch("http://localhost:3000/api/v1/status");

      await response.json();
    }
  }
}

async function clearDatabase() {
  await database.query("DROP SCHEMA public CASCADE; CREATE SCHEMA public;");
}

const orchestrator = { waitForAllServices, clearDatabase };

export default orchestrator;
