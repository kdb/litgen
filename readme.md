# Litgen

Codebase for http://litteraturlisteautomaten.dk/

## Development

1. Make sure you run a php version 7.2 or newer.
2. Run `composer install`.
3. Run `npm install`.
4. Serve the site with `php -S 0.0.0.0:8000 -t public/`.
5. Run `npm run watch`.
6. Browse at http://localhost:8000/

## Deployment

`./vendor/bin/dep deploy staging`
`./vendor/bin/dep deploy production`
