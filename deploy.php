<?php
namespace Deployer;

require 'recipe/common.php';
require 'vendor/deployer/recipes/recipe/npm.php';
require 'vendor/deployer/recipes/recipe/rsync.php';

// Project name
set('application', 'litgen');

// Project repository
set('repository', 'git@github.com:reload/litgen.git');

// Default stage to deplay.
set('default_stage', 'staging');

// Shared files/dirs between deploys
set('shared_files', []);
set('shared_dirs', ['resources/shared', 'storage']);

// Writable dirs by web server
set('writable_dirs', []);

// Rsync config.
set('rsync_src', '{{build_path}}/current');
set('rsync_dest', '{{release_path}}');

// Project config.
set('build_path', __DIR__ . '/.build');

// Hosts
host('staging')
    ->hostname('kkb-p02.dbc.dk')
    ->stage('staging')
    ->user('kkbdeploy')
    ->set('deploy_path', '/data/{{application}}/staging');

host('production')
    ->hostname('kkb-p02.dbc.dk')
    ->stage('production')
    ->user('kkbdeploy')
    ->set('deploy_path', '/data/{{application}}/production');

// Tasks
task('npm:build', function () {
    run('cd {{release_path}} && {{bin/npm}} run-script build');
})->desc('Build frontend assets');

task('build', function () {
    set('deploy_path', '{{build_path}}');
    invoke('deploy:prepare');
    invoke('deploy:release');
    invoke('deploy:update_code');
    invoke('npm:install');
    invoke('npm:build');
    invoke('deploy:vendors');
    // Add more build steps here
    invoke('deploy:symlink');
})->local()->desc('Build project');

task('transfer', function () {
    invoke('deploy:release');
    invoke('rsync:warmup');
    invoke('rsync');
})->desc('Transfer code to target hosts');

task('release', [
    'deploy:shared',
    'deploy:symlink',
])->desc('Release code on target hosts');

task('deploy', [
    'deploy:info',
    'deploy:prepare',
    'deploy:lock',
    'build',
    'transfer',
    'release',
    'deploy:unlock',
    'cleanup',
])->desc('Deploy your project');

task('clean', function () {
    run('rm -rf .build');
})->local()->desc("Remove local build artifacts");

after('deploy', 'success');
after('deploy:failed', 'deploy:unlock');

// [Optional] If deploy fails automatically unlock.
after('deploy:failed', 'deploy:unlock');
