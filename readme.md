# Litgen

Codebase for http://litteraturlisteautomaten.dk/

## Requirements

-   Make sure you run a php version 7.2 or newer.
-   Node version 18.12.0 or newer (nvm install 18.12.0 && nvm use 18.12.0)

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

## Deployment

`./vendor/bin/dep deploy staging`
`./vendor/bin/dep deploy production`
