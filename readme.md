# Litgen

Codebase for http://litteraturlisteautomaten.dk/

## Requirements

-   Make sure you run a php version 7.2 or newer.
-   Node 10 (nvm install 10 && nvm use 10)

## Development

1. Ensure storage is owned by the `www-data` user in the php
   container: `sudo chown 33:33 -R storage`.
2. Run `docker-compose up`.
3. Run `docker-compose exec php composer install` to install PHP
   dependencies.
4. Run `docker-compose port web 80` to get the port assigned by docker
   and visit `localhost:<port>`

## Deployment

`./vendor/bin/dep deploy staging`
`./vendor/bin/dep deploy production`
