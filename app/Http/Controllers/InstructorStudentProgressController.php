<?php

namespace App\Http\Controllers;

use App\Models\Student;
use Illuminate\Http\Request;

class InstructorStudentProgressController extends Controller
{
    public function index($instructor_id)
    {
        $students = Student::whereHas('enrollments.course', function ($query) use ($instructor_id) {
            $query->where('instructor_id', $instructor_id);
        })
        ->with(['enrollments.course'])
        ->get();

        $result = [];

        foreach ($students as $student) {

            $coursesCount = $student->enrollments->count();

            // TEMP fake progress (until real system)
            $averageProgress = rand(10, 100);

            $status = 'Good';
            if ($averageProgress < 30) $status = 'At Risk';
            elseif ($averageProgress < 70) $status = 'Average';

            $result[] = [
                'student_id' => $student->student_id,
                'full_name' => $student->full_name,
                'email' => $student->email,
                'courses_count' => $coursesCount,
                'average_progress' => $averageProgress,
                'status' => $status
            ];
        }

        return response()->json([
            'success' => true,
            'students' => $result,
            'total_students' => $students->count(),
            'average_completion' => round(collect($result)->avg('average_progress'), 2),
            'active_students' => collect($result)->where('average_progress', '>=', 70)->count(),
            'at_risk_students' => collect($result)->where('average_progress', '<', 30)->count()
        ]);
    }
}
