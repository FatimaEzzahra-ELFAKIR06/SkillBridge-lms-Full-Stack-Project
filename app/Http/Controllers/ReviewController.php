<?php

namespace App\Http\Controllers;

use App\Models\Review;
use App\Models\Enrollment;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    // GET /api/courses/{course_id}/reviews
    public function index($course_id)
    {
        $reviews = Review::where('course_id', $course_id)
            ->with('student:student_id,full_name,avatar')
            ->latest()
            ->get();

        return response()->json(['reviews' => $reviews]);
    }

    // POST /api/courses/{course_id}/reviews
    public function store(Request $request, $course_id)
    {
        $student = auth()->user();

        if (!$student instanceof \App\Models\Student) {
            return response()->json(['message' => 'Only students can leave reviews.'], 403);
        }

        $student_id = $student->student_id;

        // Check if enrolled
        $enrolled = Enrollment::where('student_id', $student_id)
            ->where('course_id', $course_id)
            ->exists();

        if (!$enrolled) {
            return response()->json(['message' => 'You must be enrolled to review.'], 403);
        }

        // Check if already reviewed
        $exists = Review::where('student_id', $student_id)
            ->where('course_id', $course_id)
            ->exists();

        if ($exists) {
            return response()->json(['message' => 'You already reviewed this course.'], 400);
        }

        $review = Review::create([
            'student_id' => $student_id,
            'course_id'  => $course_id,
            'rating'     => $request->rating,
            'comment'    => $request->comment,
        ]);

        return response()->json(['review' => $review], 201);
    }
}