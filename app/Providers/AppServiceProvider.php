<?php

namespace App\Providers;

use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);
    }

    public function handle($request, Closure $next)
{
    $response = $next($request);

    $csp = "default-src 'self'; "
        . "script-src 'self' 'unsafe-inline' https://accounts.google.com https://ssl.google-analytics.com https://www.googletagmanager.com; "
        . "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
        . "img-src 'self' data: https:; "
        . "font-src 'self' https://fonts.gstatic.com; "
        . "connect-src 'self' https://accounts.google.com; "
        . "frame-src https://accounts.google.com; "
        . "object-src 'none';";

    $response->header('Content-Security-Policy', $csp);

    return $response;
}
}
