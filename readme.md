# Litgen

Codebase for http://litteraturlisteautomaten.dk/

## Requirements

-   Make sure you run a php version 7.2 or newer.
-   Node 10 (nvm install 10 && nvm use 10)

## Development

1. Run `composer install`.
2. Run `npm install`.
3. Serve the site with `php -S 0.0.0.0:8000 -t public/`.
4. Run `npm run watch`.
5. Browse at http://localhost:8000/

## Deployment

`./vendor/bin/dep deploy staging`
`./vendor/bin/dep deploy production`
