<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Admin;
use Illuminate\Http\Request;
use App\Models\Enrollment;
use App\Models\Student;
use App\Models\Instructor;
use App\Models\Course;

class AdminDashboardController extends Controller
{
    /**
     * Display a listing of the resource.
     */

public function index()
{
    return response()->json([
        'total_students' => Student::count(),
        'total_instructors' => Instructor::count(),
        'total_courses' => Course::count(),
        'total_enrollments' => Enrollment::count(),
    ]);
}
    /**
     * Show the form for creating a new resource.
     */


// public function getInstructors()
// {
//     return response()->json(
//         Instructor::all()
//     );
// }


// public function getCourses()
// {
//     return response()->json(
//        Course::with(['instructor', 'category'])->get()
//     );
// }

public function getInstructors()
{
    return response()->json([
        'instructors' => Instructor::latest()->get()  
    ]);
}

public function getCourses()
{
    return response()->json([
        'courses' => Course::with(['instructor', 'category'])->latest()->get()  
    ]);
}

public function approveInstructor($id)
{
    $inst = Instructor::findOrFail($id);
    $inst->status = 'approved';
    $inst->save();

    return response()->json(['message' => 'Instructor approved']);
}

public function rejectInstructor($id)
{
    $inst = Instructor::findOrFail($id);
    $inst->status = 'rejected';
    $inst->save();

    return response()->json(['message' => 'Instructor rejected']);
}

public function deleteInstructor($id)
{
    $inst = Instructor::findOrFail($id);
    $inst->delete();

    return response()->json(['message' => 'Instructor deleted']);
}

public function approveCourse($id)
{
    $course = Course::findOrFail($id);
    $course->status = 'published';
    $course->save();

    return response()->json(['message' => 'Approved']);
}

public function rejectCourse($id)
{
    $course = Course::findOrFail($id);
    $course->status = 'rejected';
    $course->save();

    return response()->json(['message' => 'Rejected']);
}

public function deleteCourse($id)
{
    $course = Course::findOrFail($id);
    $course->delete();

    return response()->json(['message' => 'Deleted']);
}

// Add after deleteCourse()

public function getStudents()
{
    $students = Student::withCount('enrollments')
        ->latest()
        ->get();

    return response()->json([
        'students' => $students
    ]);
}

public function deleteStudent($id)
{
    $student = Student::findOrFail($id);
    $student->delete();
    return response()->json(['message' => 'Student deleted']);
}

public function getAnalytics()
{
    // Enrollments per course
    $enrollmentsPerCourse = Course::withCount('enrollments')
        ->with('instructor:instructor_id,full_name')
        ->get()
        ->map(fn($c) => [
            'name'        => $c->course_title,
            'enrollments' => $c->enrollments_count,
            'instructor'  => $c->instructor?->full_name,
            'status'      => $c->status,
        ]);

    // Students per month (last 6 months)
    $studentsPerMonth = Student::selectRaw("DATE_FORMAT(created_at, '%Y-%m') as month, COUNT(*) as count")
        ->where('created_at', '>=', now()->subMonths(6))
        ->groupBy('month')
        ->orderBy('month')
        ->get();

    // Courses by status
    $coursesByStatus = [
        'published' => Course::where('status', 'published')->count(),
        'pending'   => Course::where('status', 'pending')->count(),
        'rejected'  => Course::where('status', 'rejected')->count(),
    ];

    // Top 5 most enrolled courses
    $topCourses = Course::withCount('enrollments')
        ->orderByDesc('enrollments_count')
        ->take(5)
        ->get(['course_id', 'course_title', 'enrollments_count']);

    return response()->json([
        'enrollments_per_course' => $enrollmentsPerCourse,
        'students_per_month'     => $studentsPerMonth,
        'courses_by_status'      => $coursesByStatus,
        'top_courses'            => $topCourses,
    ]);
}

    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        //
    }

    /**
     * Display the specified resource.
     */
    public function show(Admin $admin)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Admin $admin)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Admin $admin)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Admin $admin)
    {
        //
    }
}
