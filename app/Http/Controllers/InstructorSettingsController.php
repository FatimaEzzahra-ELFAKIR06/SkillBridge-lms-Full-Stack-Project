<?php
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Instructor;
use Illuminate\Support\Facades\Storage;

class InstructorSettingsController extends Controller
{
    public function getProfile($id)
    {
        $instructor = Instructor::findOrFail($id);
        return response()->json($instructor);
    }

    public function updateProfile(Request $request, $id)
{
    $instructor = \App\Models\Instructor::findOrFail($id);

    $request->validate([
        'full_name' => 'required|string|max:255',
        'bio' => 'nullable|string',
        'expertise' => 'nullable|string',
        'avatar' => 'nullable|image|mimes:jpg,jpeg,png|max:2048'
    ]);

    if ($request->hasFile('avatar')) {

        // delete old avatar if exists
        if ($instructor->avatar) {
            \Storage::disk('public')->delete($instructor->avatar);
        }

        $path = $request->file('avatar')->store('avatars', 'public');
        $instructor->avatar = $path;
    }

    $instructor->full_name = $request->full_name;
    $instructor->bio = $request->bio;
    $instructor->expertise = $request->expertise;

    $instructor->save();

    return response()->json([
        'message' => 'Profile updated successfully',
        'instructor' => $instructor
    ]);
}
}