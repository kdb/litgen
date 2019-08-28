<?php

namespace App\Http\Controllers;

use Laravel\Lumen\Application;

class HelpDataController extends Controller
{
    public function get(Application $app, $section, $citation)
    {
        $basePath = $app->basePath() . '/resources/help/';
        $paths = [
            $basePath . $section . '/' . $citation . '.override.html',
            $basePath . $section . '/' . $citation . '.html',
            $basePath . $section . '/default.override.html',
            $basePath . $section . '/default.html',
        ];
        foreach ($paths as $path) {
            if (\file_exists($path)) {
                return [
                    'text' => \file_get_contents($path)
                ];
            }
        }

        return response()->json(['text' => ''], 404);
    }
}
