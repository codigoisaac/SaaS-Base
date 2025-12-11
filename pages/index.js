function Home() {
  return (
    <main
      style={{
        maxWidth: "clamp(300px, 90vw, 700px)",
        margin: "0 auto",
        padding: "1rem",
        width: "100%",
      }}
    >
      <h1>SaaS Base</h1>

      <h2>
        It is much easier to build your SaaS from here, as this is made to cover
        the foundational stuff well, and to be extensible 😉
      </h2>

      <h3>It comes with:</h3>

      <ul>
        <li>
          A <code>.editorconfig</code> file which configures some rules for your
          editor code.
        </li>

        <li>
          Prettier and <code>.prettierignore</code> configured.
        </li>

        <li>
          ESLint configured, including its functionality together with Prettier,
          Jest and Next.js.
        </li>

        <li>
          Jest configured, including a <code>jest.config.js</code> file that
          configures jest to be able to use absolute imports, to load the{" "}
          <code>next.config.js</code> file and to use the{" "}
          <code>.env.development</code> variables in the test environment.
        </li>

        <li>
          Folder structure that considers future API versioning:{" "}
          <code>/pages/api/v1/...</code>
        </li>

        <li>
          <code>/api/v1/status</code> endpoint that, upon a GET request, returns
          the current system status, including: database (postgres) version,
          database maximum accepted connections, and database opened
          connections.
        </li>

        <li>
          <code>/api/v1/migrations</code> endpoint that upon a GET request
          returns all pending migrations that are not applied; and upon a POST
          request runs all migrations.
        </li>

        <li>
          A Docker Compose file at <code>/infra/compose.yaml</code> that starts
          a Postgres instance, using credentials in{" "}
          <code>.env.development</code>.
        </li>

        <li>
          A <code>/infra/database.js</code> module with a <code>query()</code>
          method that receives a query, establishes the connection with the
          database and returns the query result, closing the connection
          afterwards and catching errors. Also the <code>
            getNewClient()
          </code>{" "}
          method that returns a connected database client - which is used in{" "}
          <code>/pages/api/v1/migrations</code> to get and run database
          migrations.
        </li>

        <li>
          A <code>jsconfig.json</code> file that defines the{" "}
          <code>baseUrl</code> of the project, so you can use absolute imports.
        </li>

        <li>
          <code>npm run dev</code> command that starts the postgres instance
          with docker compose, await for the database to be ready, then run the
          migrations, and only then starts the development server - yes, all
          with one command :)
        </li>

        <li>
          <code>npm run test</code> command that starts the docker postgres
          instance, wait for the database to be ready for connections, then run
          the development server concurrently with the tests.
        </li>

        <li>
          And other commands like{" "}
          <code>
            posttest, test:watch, services:up, services:stop, services:down,
            services:wait:database, migrations:create, migrations:up,
            lint:prettier:check, lint:prettier:fix, lint:elint:check, prepare
          </code>{" "}
          and <code>commit</code>.
        </li>

        <li>
          <code>/infra/scripts/orchestrator.js</code> with a{" "}
          <code>waitForAllServices</code> method that checks the readiness of
          the api, and a <code>clearDatabase()</code> method that... yes, clears
          the database - it is used for the tests.
        </li>

        <li>
          GitHub Actions, including: code style linting with Prettier, code
          quality linting with ESLint, commit linting with{" "}
          <code>commitlint</code> and automated tests with Jest. All these jobs
          will run once a pull request is opened, and will warn you of any
          problems.
        </li>

        <li>
          Pre-commit routine configured with Husky that will check if your
          commit message is compatible with the Conventional Commit
          specification.
        </li>

        <li>
          <code>commitlint</code> that will check your commits and{" "}
          <code>commitizen</code> so you can ensure Conventional Commit messages
          through the <code>npm run commit</code> command.
        </li>

        <li>And other stuff that I may have forgotten to include here.</li>
      </ul>

      <small>
        Please, help your fellow developer to ascend in its carreer and{" "}
        <a href="https://github.com/codigoisaac/saas-base">
          give the project a star on GitHub
        </a>{" "}
        🍻
      </small>

      <br />
      <br />
      <br />

      <i>Thank you for using SaaS Base.</i>
    </main>
  );
}

export default Home;
