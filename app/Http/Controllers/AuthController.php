<?php

namespace App\Http\Controllers;

use App\Models\Instructor;
use App\Models\Student;
use App\Models\Admin;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Validator;

class AuthController extends Controller
{
    /**
     * Login user based on role
     * POST /api/login
     */
    public function login(Request $request)
    {
        $fields = $request->validate([
            'email'    => 'required|string',
            'password' => 'required|string',
            'role'     => 'required|in:student,instructor,admin'
        ]);

        $email    = $fields['email'];
        $password = $fields['password'];
        $role     = $fields['role'];

        if ($role === 'instructor') {
            $user = Instructor::where('email', $email)->first();
        } elseif ($role === 'student') {
            $user = Student::where('email', $email)->first();
        } elseif ($role === 'admin') {
            $user = Admin::where('email', $email)->first();
        } else {
            return response()->json(['message' => 'Invalid role'], 400);
        }

        if (!$user) {
            return response()->json(['message' => 'User not found'], 401);
        }

        if (!Hash::check($password, $user->password)) {
            return response()->json(['message' => 'Invalid credentials'], 401);
        }
        if ($role === 'instructor' && $user->status !== 'approved') {
           return response()->json([
        'message' => 'Your account is not approved yet'
          ], 403);}

        $token = $user->createToken('apptoken')->plainTextToken;

        return response()->json([
            'success' => true,
            'user'    => $user,
            'token'   => $token,
            'role'    => $role
        ]);
    }

    /**
     * Register user based on role
     * POST /api/register
     */
    public function register(Request $request)
    {
        $role = $request->input('role', 'student');

        // ── 1. Choose the right table for unique email check ──────────────
        $emailTable = match($role) {
            'instructor' => 'instructors',
            'admin'      => 'admins',
            default      => 'students',
        };

        // ── 2. Validate ───────────────────────────────────────────────────
        $validator = Validator::make($request->all(), [
            'name'                  => 'required|string|max:255',
            'email'                 => "required|email|unique:{$emailTable},email",
            'password'              => 'required|string|min:6|confirmed',
            'role'                  => 'required|in:student,instructor,admin',
            'password_confirmation' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'message' => 'Validation failed',
                'errors'  => $validator->errors()
            ], 422);
        }

        // ── 3. Hash password 🔐 ───────────────────────────────────────────
        $hashedPassword = Hash::make($request->password);

        // ── 4. Create user in the correct table ───────────────────────────
        if ($role === 'instructor') {
            $user = Instructor::create([
                'full_name' => $request->name,
                'email'     => $request->email,
                'password'  => $hashedPassword,
            ]);
        } elseif ($role === 'admin') {
            $user = Admin::create([
                'full_name' => $request->name,
                'email'     => $request->email,
                'password'  => $hashedPassword,
            ]);
        } else {
            // student (default)
            $user = Student::create([
                'full_name' => $request->name,
                'email'     => $request->email,
                'password'  => $hashedPassword,
            ]);
        }

        // ── 5. Generate Sanctum token ─────────────────────────────────────
        $token = $user->createToken('auth_token')->plainTextToken;

        // ── 6. Return response ────────────────────────────────────────────
        return response()->json([
            'success' => true,
            'user'    => $user,
            'token'   => $token,
            'role'    => $role,
        ], 201);
    }

    /**
     * Logout user
     * POST /api/logout
     */
    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();
        return response()->json(['message' => 'Logged out successfully']);
    }
}