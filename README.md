# Litgen

Codebase for http://litteraturlisteautomaten.dk/

## Development

Create an `.env` file with the credentials for the FBI service:

```
LITGEN_FBI_CLIENT_ID=<client_id>
LITGEN_FBI_CLIENT_SECRET=<client_secret>

```

### Docker setup

1. Ensure storage is owned by the `www-data` user in the php
   container: `sudo chown 33:33 -R storage`.
2. Run `docker-compose up`.
3. Run `docker-compose exec php composer install` to install PHP
   dependencies.
4. Run `docker-compose port web 80` to get the port assigned by docker
   and visit `localhost:<port>`

### No-docker setup

1. Run `composer install`.
2. Run `npm install`.
3. Serve the site with `php -S 0.0.0.0:8000 -t public/`.
4. Run `npm run watch`.
5. Browse at http://localhost:8000/
6. NOTE: For time being, you unfortunatelly have to re-run the
`npm run watch` command everytime you make changes to your code.
This should be addressed and fixed in the future.

### Optional development setup

There is a .nvmrc file in the repository. This file lets developers
that have set up Node Version Manager to automatically switch to
the project specific Node version upon entering the project folder
(based on the .nvmrc file content). Since there is a need to use a
specific node version in this project, we introduce the file here.
If you would like to set up your Node Version Manager, please follow
this article at:
https://www.richardhuf.com.au/using-node-version-manager-and-nvmrc-to-automatically-switch-node-versions-per-project/

## Tests

### Unit tests

The citation formatting is tested with Jest: `npm test`, or
`docker compose run --rm node npm test` with the Docker setup.

### End-to-end tests

The end-to-end tests in `e2e/` use [Playwright](https://playwright.dev/).
They create some references and check that "Kopier liste" puts the right
data in the clipboard, check that ISBN import fills in the book form, and
check the message shown on mobile. Screenshots
are taken with [Argos](https://argos-ci.com/), which compares them against
`main` on pull requests. Locally the screenshots aren't uploaded, only saved
in the HTML report.

The ISBN import test (`e2e/isbn.spec.js`) calls the FBI service, so it needs
the FBI credentials in `.env`. The other tests only use manually entered
references and don't.

With the Docker setup, `task install`, `task build` and `task test` do the
steps below (see `task --list`). By hand:

1. Build the frontend: `docker compose run --rm node npm run build` (not
   needed if the `node` service is running `npm run watch`).
2. Run the tests: `docker compose run --rm playwright`. This starts the
   `web` and `php` services if needed. Arguments are passed on to
   `playwright test`, e.g. `docker compose run --rm playwright --project
   mobile` to run only the mobile test.
3. Look at the screenshots in the report: open
   `playwright-report/index.html` in a browser.

The first run downloads Chromium into `.cache/`. Traces of failed tests are
saved in `test-results/`, and can be viewed by dropping `trace.zip` on
https://trace.playwright.dev/.

Without Docker, run `npx playwright install chromium` once, then
`npm run test:e2e`. This builds nothing, but serves `public/` with
`php -S`, so run `npm run build` first. To test against an already running
site, set `BASE_URL`, e.g. `BASE_URL=http://localhost:8000 npm run test:e2e`.
