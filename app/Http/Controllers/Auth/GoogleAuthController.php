<?php

// app/Http/Controllers/Auth/GoogleAuthController.php


namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Laravel\Socialite\Facades\Socialite;
use App\Models\User;
use Illuminate\Support\Facades\Auth;

class GoogleAuthController extends Controller
{
    public function redirect(): RedirectResponse
    {
        return Socialite::driver('google')->redirect();
    }

   public function callback(Request $request)
{
    try {
        $googleUser = Socialite::driver('google')->user();
    } catch (\Exception $e) {
        return redirect('/login')->withErrors(['error' => 'Google authentication failed.']);
    }

    // Check if a user with this provider_id already exists
    $existingUser = User::where('provider_id', $googleUser->id)->first();

    // If user exists, update only necessary fields and keep old password
    if ($existingUser) {
        $user = $existingUser;
        $user->update([
            'name' => $googleUser->name,
            'email' => $googleUser->email,
            'avatar' => $googleUser->avatar,
        ]);
    } else {
        // Check if a user with the same email exists (e.g. from email/password login)
        $existingUserByEmail = User::where('email', $googleUser->email)->first();

        if ($existingUserByEmail) {
            // Link the Google account to the existing user
            $existingUserByEmail->update([
                'provider_id' => $googleUser->id,
                'avatar' => $googleUser->avatar,
            ]);
            $user = $existingUserByEmail;
        } else {
            // Create a new user
            $user = User::create([
                'name' => $googleUser->name,
                'email' => $googleUser->email,
                'avatar' => $googleUser->avatar,
                'provider_id' => $googleUser->id,
                'password' => \Illuminate\Support\Str::random(24), // auto-gen for OAuth-only users
            ]);
        }
    }

    Auth::login($user);

    return redirect()->intended('/'); // or '/dashboard'
}
}