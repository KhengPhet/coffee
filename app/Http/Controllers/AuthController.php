<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class AuthController extends Controller
{
    //show login
    public function LoginPage()
    {
        return Inertia::render('Auth/Login');
    }

    public function login(Request $request)
    {
        $credentials = $request->validate([
            'email'    => 'required|email',
            'password' => 'required',
        ]);

        // ❌ login failed
        if (!Auth::attempt($credentials)) {
            return back()->withErrors([
                'email' => 'Email or password incorrect',
            ]);
        }

        $request->session()->regenerate();

        // ✅ CHECK ROLE
        $role = auth()->user()->role;

        if ($role === 'admin') {
            return redirect('/dashboard');
        }

        if ($role === 'cashier') {
            return redirect('/pos');
        }

        // fallback
        Auth::logout();
        return redirect('/login');
    }

    public function logout(Request $request)
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/login');
    }
}
