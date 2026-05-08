<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Discussion;
use App\Models\Course;

class DiscussionController extends Controller
{
    /**
     * Get all discussions for a course
     */
    public function index($course_id)
    {
        $course = Course::find($course_id);

        if (!$course) {
            return response()->json([
                'success' => false,
                'message' => 'Course not found'
            ], 404);
        }

        $discussions = Discussion::where('course_id', $course_id)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'discussions' => $discussions
        ]);
    }

    /**
     * Create new discussion message
     */
    public function store(Request $request, $course_id)
    {
        $validated = $request->validate([
            'user_id' => 'required|integer',
            'user_type' => 'required|string|in:student,instructor',
            'content' => 'required|string'
        ]);

        $discussion = Discussion::create([
            'course_id' => $course_id,
            'user_id' => $validated['user_id'],
            'user_type' => $validated['user_type'],
            'content' => $validated['content']
        ]);

        return response()->json([
            'success' => true,
            'discussion' => $discussion
        ]);
    }
    public function sectionIndex($section_id)
{
    $discussions = Discussion::where('section_id', $section_id)
        ->orderBy('created_at', 'desc')
        ->get();

    return response()->json([
        'success' => true,
        'discussions' => $discussions
    ]);
}

public function sectionStore(Request $request, $section_id)
{
    $validated = $request->validate([
        'user_id' => 'required|integer',
        'user_type' => 'required|string',
        'content' => 'required|string'
    ]);

    $discussion = Discussion::create([
        'course_id' => null,
        'section_id' => $section_id,
        'user_id' => $validated['user_id'],
        'user_type' => $validated['user_type'],
        'content' => $validated['content']
    ]);

    return response()->json([
        'success' => true,
        'discussion' => $discussion
    ]);}

    public function instructorNotifications($id){
    $discussions = \App\Models\Discussion::with([
        'course',
        'section',
        'student' // we assume relationship exists
    ])
    ->where('user_type', 'student')
    ->whereHas('course', function ($query) use ($id) {
        $query->where('instructor_id', $id);
    })
    ->latest()
    ->take(10)
    ->get();

    return response()->json($discussions);}

    /**
     * Delete message (optional: instructor only)
     */
    public function destroy($id)
    {
        $discussion = Discussion::find($id);

        if (!$discussion) {
            return response()->json([
                'success' => false,
                'message' => 'Discussion not found'
            ], 404);
        }

        $discussion->delete();

        return response()->json([
            'success' => true,
            'message' => 'Deleted successfully'
        ]);
    }

    public function studentNotifications($id){
    $discussions = \App\Models\Discussion::with(['course', 'section'])
        ->where('user_type', 'instructor')
        ->whereHas('course.enrollments', function ($query) use ($id) {
            $query->where('student_id', $id);
        })
        ->latest()
        ->take(10)
        ->get();

    return response()->json($discussions);}
}
