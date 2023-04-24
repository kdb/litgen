<?php

declare(strict_types=1);

namespace App\Http\Controllers;

// use Illuminate\Support\Facades\Http;
use Illuminate\Http\Client\Factory;

class TokenController extends Controller
{
    public function get(Factory $httpClient)
    {
        $client_id = env('LITGEN_FBI_CLIENT_ID', '');
        $client_secret = env('LITGEN_FBI_CLIENT_SECRET', '');

        if (empty($client_id) || empty($client_secret)) {
            return response()->json([
                'error' => 'Client ID or Client Secret is not set',
            ], 500);
        }

        $response = $httpClient->asForm()
            ->withBasicAuth($client_id, $client_secret)
            ->post('https://auth.dbc.dk/oauth/token', [
                'grant_type' => 'password',
                'username' => '@',
                'password' => '@',
            ]);

        if ($response->failed()) {
            return response()->json([
                'error' => 'Failed to get token',
            ], 500);
        }

        return response()->json(json_decode((string) $response->getBody()));
    }
}
