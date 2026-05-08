<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Course;
use App\Models\Enrollment;

class InstructorAnalyticsController extends Controller
{
    public function performance($instructor_id)
    {
        // Get instructor courses
        $courses = Course::where('instructor_id', $instructor_id)
            ->withCount(['enrollments', 'lessons', 'sections'])
            ->get();

        $total_courses = $courses->count();

        $total_enrollments = $courses->sum('enrollments_count');

        $total_students = Enrollment::whereIn(
            'course_id',
            $courses->pluck('course_id')
        )
        ->distinct('student_id')
        ->count('student_id');

        return response()->json([
            'total_courses' => $total_courses,
            'total_students' => $total_students,
            'total_enrollments' => $total_enrollments,
            'courses' => $courses
        ]);
    }
}
