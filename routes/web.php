<?php

/*
|--------------------------------------------------------------------------
| Application Routes
|--------------------------------------------------------------------------
|
| Here is where you can register all of the routes for an application.
| It is a breeze. Simply tell Lumen the URIs it should respond to
| and give it the Closure to call when that URI is requested.
|
*/

$router->get('/', function () {
    return view('home');
});

$router->get('/help-data/{section}/{citation}', 'HelpDataController@get');

$router->get('/token', 'TokenController@get');

// Just return the React frontend for everything else and let React try to
// route it. The any parameter is just to match the whole path.
$router->get('/{any:.+}', function () {
    return view('home');
});
