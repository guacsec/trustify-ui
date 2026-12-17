# End-to-End Tests

## Requirements

- NodeJS 24
- A running instance of Trustify

## Running the Tests

> [!WARNING]
> Some tests may trigger duplicate data warnings, which is expected. More details at: https://github.com/guacsec/trustify-ui/issues/1485#issuecomment-7620767018

- Install dependencies:

  ```shell
  npm ci
  ```

- Point the tests to a running instance of Trustify:

  ```shell
  export TRUSTIFY_UI_URL=http://localhost:8080
  ```

- Run the tests:

  ```shell
  npm run test
  ```

- For other methods and operating systems, see [Developing tests](DEVELOPING.md)

## Diagnosing SBOM list failures in CI

The E2E and coverage workflows disable PostgreSQL JIT for the stock test
database only. Custom database images keep their own startup settings.
On the seeded dataset, JIT compilation of the advisory-count query can take
longer than Playwright's table assertion. To use the same settings locally,
start a disposable stack with
`docker compose -f docker-compose.yaml -f e2e/etc/compose.ci-db.yaml up -d`.

After ingestion, the E2E workflow checks the same first page the browser
loads, including advisory counts. To run that check locally, set `CHECK_SEEDED_SBOM_LIST=true`
against the disposable database. If it fails, compare the logged request
with `advisories=false` on the same data before changing a browser timeout.

## Environment Variables

General:

| Variable       | Default Value | Description                                     |
|----------------|---------------|-------------------------------------------------|
| LOG_LEVEL      | info          | Possible values: debug, info, warn, error, none |
| SKIP_INGESTION | false         | If to skip initial data ingestion/cleanup       |

For UI tests:

| Variable                 | Default Value         | Description                              |
|--------------------------|-----------------------|------------------------------------------|
| TRUSTIFY_UI_URL          | http://localhost:8080 | The UI URL served by the embedded Trustify backend (use :3000 for Vite development) |
| AUTH_REQUIRED            | true                  | Whether or not auth is enabled in the UI |
| PLAYWRIGHT_AUTH_USER     | admin                 | User name to be used when authenticating |
| PLAYWRIGHT_AUTH_PASSWORD | admin                 | Password to be used when authenticating  |

For API tests:

| Variable                      | Default Value                                   | Description                                                                                                         |
|-------------------------------|-------------------------------------------------|---------------------------------------------------------------------------------------------------------------------|
| TRUSTIFY_API_URL              | TRUSTIFY_UI_URL otherwise http://localhost:8080 | The API URL                                                                                                         |
| AUTH_REQUIRED                 | true                                            | Whether or not auth is enabled in the API                                                                           |
| PLAYWRIGHT_AUTH_URL           |                                                 | OIDC Base URL, e.g. `http://localhost:9090/realms/trustd`. If not set, we will try to discover it from `index.html` |
| PLAYWRIGHT_AUTH_CLIENT_ID     | cli                                             | OIDC Client ID                                                                                                      |
| PLAYWRIGHT_AUTH_CLIENT_SECRET | secret                                          | OIDC Client Secret                                                                                                  |

## Available Commands

There are some pre-configured commands you can use:

| Variable              | Description                                                                       |
|-----------------------|-----------------------------------------------------------------------------------|
| npm run test          | Execute UI and API tests                                                          |
| npm run test:ui       | Execute UI tests                                                                  |
| npm run test:ui:trace | Execute UI tests and take screenshots                                             |
| npm run test:bdd      | Execute UI tests under feature files in BDD format                                |
| npm run test:bdd:trace| Execute UI tests under feature files in BDD format and take screenshots           |
| npm run test:ui:host  | Opens the Playwright UI in the browser of your OS                                 |
| npm run test:api      | Execute API test                                                                  |
| npm run format:fix    | Reformat source code according using `biome` (use before committing code changes) |

You can also execute any `playwright` or [`playwright-bdd`](https://vitalets.github.io/playwright-bdd)
command directly in your terminal.
