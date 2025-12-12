# SaaS-Base

An elegant foundation for your next SaaS project, featuring:

- A unified `npm run dev` workflow that:
  - Starts the project's Docker stack (currently just the Postgres development database defined in `/infra/compose.yaml`).
  - Waits for Postgres to become ready using the `/infra/scripts/wait-for-postgres.js` helper.
  - Runs all pending database migrations once the connection is available.
  - Boots the Next.js development server only after the database is fully prepared.

- A unified `npm run test` (or simply `npm test`) workflow that:
  - Starts the project's Docker stack (currently just the Postgres development database defined in `/infra/compose.yaml`).
  - Waits for Postgres to become ready using the `/infra/scripts/wait-for-postgres.js` helper.
  - Uses the `concurrently` package to run the Next.js development server and the Jest test runner in parallel, executing the project's automated tests.

- A `posttest` script that will run automatically after the `test` script above, and that will stop all Docker services using the command `services:stop

## Table of Contents

- [Description](#description)
- [Table of Contents](#table-of-contents)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [Usage](#usage)
- [Development](#development)
  - [Scripts](#scripts)
- [Testing](#testing)
- [Contributing](#contributing)
- [License](#license)

## Getting Started

This section will guide you through setting up the project locally.

### Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (version specified in `.nvmrc`): `18`
- Docker and Docker Compose

### Installation

1.  Clone the repository:

    ```bash
    git clone https://github.com/codigoisaac/SaaS-Base.git
    cd SaaS-Base
    ```

2.  Install dependencies:

    ```bash
    npm install
    ```

3.  Set up the environment:
    - Copy `.env.development` and modify the variables as needed.

4.  Start the services using Docker Compose:

    ```bash
    npm run services:up
    ```

## Usage

Explain how to use the application. Include examples and use cases.

## Development

### Scripts

The following scripts are available for development:

- `dev`: Starts the development server, database, and runs migrations.
  ```bash
  npm run dev
  ```
- `test`: Runs the test suite.
  ```bash
  npm run test
  ```
- `test:watch`: Runs the test suite in watch mode.
  ```bash
  npm run test:watch
  ```
- `services:up`: Starts the Docker services.
  ```bash
  npm run services:up
  ```
- `services:stop`: Stops the Docker services.
  ```bash
  npm run services:stop
  ```
- `services:down`: Stops and removes the Docker containers.
  ```bash
  npm run services:down
  ```
- `services:wait:database`: Waits for the PostgreSQL database to be ready.
  ```bash
  npm run services:wait:database
  ```
- `migrations:create`: Creates a new migration file.
  ```bash
  npm run migrations:create
  ```
- `migrations:up`: Runs the database migrations.
  ```bash
  npm run migrations:up
  ```
- `lint:prettier:check`: Checks code formatting with Prettier.
  ```bash
  npm run lint:prettier:check
  ```
- `lint:prettier:fix`: Fixes code formatting with Prettier.
  ```bash
  npm run lint:prettier:fix
  ```
- `lint:eslint:check`: Checks for ESLint issues.
  ```bash
  npm run lint:eslint:check
  ```
- `commit`: Uses commitizen to create conventional commits.
  ```bash
  npm run commit
  ```

## Testing

To run the tests, use the following command:

```bash
npm test
```

## Contributing

Contributions are welcome! Please follow these steps:

1.  Fork the repository.
2.  Create a new branch for your feature or bug fix.
3.  Make your changes and commit them using conventional commits.
4.  Submit a pull request.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
