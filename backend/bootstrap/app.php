<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Database\QueryException;
use Illuminate\Http\JsonResponse;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->prepend(\Illuminate\Http\Middleware\HandleCors::class);
    })
    ->withExceptions(function (Exceptions $exceptions): void {

        $exceptions->render(function (QueryException $e, $request): JsonResponse {
            $code    = $e->errorInfo[1] ?? 0;
            $message = match ((int) $code) {
                1062 => 'This record already exists. Please use a unique value (e.g. the abbreviation is already taken).',
                1048 => 'A required field is missing. Please fill in all required fields.',
                1364 => 'A required field has no default value. Please provide all required information.',
                1366 => 'Invalid value type. Please check that numbers are entered in numeric fields.',
                1406 => 'One of the values you entered is too long. Please shorten it and try again.',
                1451 => 'This record cannot be deleted because it is used by other data in the system.',
                1452 => 'The selected related record does not exist. Please choose a valid option.',
                1054 => 'An internal column error occurred. Please contact support.',
                1146 => 'A required database table is missing. Please contact support.',
                default => 'A database error occurred. Please try again or contact support.',
            };

            return response()->json([
                'success' => false,
                'message' => $message,
            ], 422);
        });

    })->create();

