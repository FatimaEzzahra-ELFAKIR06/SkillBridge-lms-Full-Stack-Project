<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Http\Request; // ✅ IMPORTANT
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CourseController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\LessonController;
use App\Http\Controllers\SectionController;
use App\Http\Controllers\Dashboard\StudentDashboardController;
use App\Http\Controllers\InstructorStudentProgressController;
use App\Http\Controllers\InstructorSettingsController;
use App\Http\Controllers\DiscussionController;
use App\Http\Controllers\QuizController;
use App\Http\Controllers\Dashboard\AdminDashboardController;
use App\Http\Controllers\InstructorAnalyticsController;
use App\Http\Controllers\ReviewController;



//admin 
// Admin students
Route::get('/admin/students', [AdminDashboardController::class, 'getStudents']);
Route::delete('/admin/students/{id}', [AdminDashboardController::class, 'deleteStudent']);
Route::get('/admin/analytics', [AdminDashboardController::class, 'getAnalytics']);

// Reviews (public read, auth write)
Route::get('/courses/{course_id}/reviews', [ReviewController::class, 'index']);
Route::post('/courses/{course_id}/reviews', [ReviewController::class, 'store'])
    ->middleware('auth:sanctum');

Route::get('/course/{courseId}/reviews', [ReviewController::class, 'getCourseReviews']);
//admin

// Route::get('/admin/dashboard', [AdminDashboardController::class, 'index']);
Route::get('/admin/dashboard', [AdminDashboardController::class, 'index']);
Route::get('/admin/instructors', [AdminDashboardController::class, 'getInstructors']);
Route::get('/admin/courses', [AdminDashboardController::class, 'getCourses']);

Route::put('/admin/courses/{id}/approve', [AdminDashboardController::class, 'approveCourse']);
Route::put('/admin/courses/{id}/reject', [AdminDashboardController::class, 'rejectCourse']);
Route::delete('/admin/courses/{id}', [AdminDashboardController::class, 'deleteCourse']);

Route::put('/admin/instructors/{id}/approve', [AdminDashboardController::class, 'approveInstructor']);
Route::put('/admin/instructors/{id}/reject', [AdminDashboardController::class, 'rejectInstructor']);
Route::delete('/admin/instructors/{id}', [AdminDashboardController::class, 'deleteInstructor']);

Route::post('/register', [AuthController::class, 'register']);

Route::get('/instructor/profile/{id}', [InstructorSettingsController::class, 'getProfile']);
Route::post('/instructor/profile/{id}', [InstructorSettingsController::class, 'updateProfile']);

Route::get('/instructor/{id}/discussion-notifications', [DiscussionController::class, 'instructorNotifications']);
/*
|--------------------------------------------------------------------------
| AUTH ROUTES
|--------------------------------------------------------------------------
*/

Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');

/*
|--------------------------------------------------------------------------
| STUDENT DASHBOARD
|--------------------------------------------------------------------------
*/

Route::get('/student/dashboard',
    [StudentDashboardController::class, 'index']
)->middleware('auth:sanctum');

Route::get('/student/profile/{id}', function ($id) {

    $student = \App\Models\Student::find($id);

    if (!$student) {
        return response()->json(['message' => 'Student not found'], 404);
    }

    return response()->json($student);
});

Route::post('/student/profile/{id}', function (Request $request, $id) {

    $student = \App\Models\Student::find($id);

    if (!$student) {
        return response()->json(['message' => 'Student not found'], 404);
    }

    $student->full_name = $request->full_name;
    $student->bio = $request->bio;

    if ($request->hasFile('avatar')) {
        $path = $request->file('avatar')->store('avatars', 'public');
        $student->avatar = $path;
    }

    $student->save();

    return response()->json([
        'success' => true,
        'student' => $student
    ]);
});

/*
|--------------------------------------------------------------------------
| STUDENT COURSE DETAILS
|--------------------------------------------------------------------------
*/
Route::get('student/course/{course_id}', function ($course_id) {

    $course = \App\Models\Course::with([
    'instructor',
    'category',
    'sections.lessons',
    'sections.quiz',
    'enrollments'
])
    ->where('status', 'published')
    ->find($course_id);

    if (!$course) {
        return response()->json([
            'success' => false,
            'message' => 'Course not found'
        ], 404);
    }

    return response()->json([
        'success' => true,
        'course' => $course
    ]);
});
///studennnnnnt 

Route::get('/student/{id}/discussion-notifications', [DiscussionController::class, 'studentNotifications']);

////quizzes
// Route::post('/quiz/{quiz_id}/submit', [QuizController::class, 'submit']);
// Route::post('/quiz', [QuizController::class, 'store']);
// Route::post('/quiz/{quiz_id}/question', [QuizController::class, 'addQuestion']);
// Route::post('/question/{question_id}/answers', [QuizController::class, 'addAnswers']);

Route::middleware('auth:sanctum')->group(function () {

    Route::post('/quiz/{quiz_id}/submit', [QuizController::class, 'submit']);
    Route::post('/quiz', [QuizController::class, 'store']);
    Route::post('/quiz/{quiz_id}/question', [QuizController::class, 'addQuestion']);
    Route::post('/question/{question_id}/answers', [QuizController::class, 'addAnswers']);

});
Route::get('/quiz/{quiz_id}', [QuizController::class, 'show'])
    ->middleware('auth:sanctum');
Route::get('section/{section_id}/quiz', function ($section_id) {
    $quiz = \App\Models\Quiz::where('section_id', $section_id)
        ->with('questions.answers')
        ->first();

    return response()->json([
        'quiz' => $quiz
    ]);
})->middleware('auth:sanctum');

/*
|--------------------------------------------------------------------------
| STUDENT ENROLLMENT
|--------------------------------------------------------------------------
*/

Route::post('student/enroll', function (Request $request) {

    $validated = $request->validate([
        'student_id' => 'required|integer',
        'course_id' => 'required|integer'
    ]);

    $exists = \App\Models\Enrollment::where('student_id', $validated['student_id'])
        ->where('course_id', $validated['course_id'])
        ->exists();

    if ($exists) {
        return response()->json([
            'success' => false,
            'message' => 'Already enrolled'
        ], 400);
    }

    \App\Models\Enrollment::create([
        'student_id' => $validated['student_id'],
        'course_id' => $validated['course_id'],
        'date_enrolled' => now()
    ]);

    return response()->json([
        'success' => true,
        'message' => 'Enrollment successful'
    ]);
});

/*
|--------------------------------------------------------------------------
| INSTRUCTOR ENROLLMENTS
|--------------------------------------------------------------------------
*/

Route::get('instructor/{instructor_id}/enrollments', function ($instructor_id) {

    $enrollments = \App\Models\Enrollment::whereHas('course', function ($query) use ($instructor_id) {
        $query->where('instructor_id', $instructor_id);
    })
    ->with(['student', 'course'])
    ->get();

    return response()->json([
        'success' => true,
        'enrollments' => $enrollments
    ]);
});

/*
|--------------------------------------------------------------------------
| COURSE ROUTES
|--------------------------------------------------------------------------
*/

// Route::apiResource('courses', CourseController::class);

/*
|--------------------------------------------------------------------------
| CATEGORY ROUTES
|--------------------------------------------------------------------------
*/

Route::apiResource('categories', CategoryController::class);
/*
|--------------------------------------------------------------------------
| LESSON ROUTES (LESSONS BELONG TO SECTIONS)
|--------------------------------------------------------------------------
*/
Route::get('courses/{course_id}/sections', [SectionController::class, 'index']);
Route::post('courses/{course_id}/sections', [SectionController::class, 'store']);

Route::get('sections/{id}', [SectionController::class, 'show']);
Route::put('sections/{id}', [SectionController::class, 'update']);
Route::delete('sections/{id}', [SectionController::class, 'destroy']);

Route::get('sections/{section_id}/lessons', [LessonController::class, 'index']);
Route::post('sections/{section_id}/lessons', [LessonController::class, 'store']);



Route::get('lessons/{id}', [LessonController::class, 'show']);
Route::put('lessons/{id}', [LessonController::class, 'update']);
Route::delete('lessons/{id}', [LessonController::class, 'destroy']);
Route::apiResource('courses', CourseController::class);


/*
|--------------------------------------------------------------------------
| SECTION ROUTES (SECTIONS BELONG TO COURSES)
|--------------------------------------------------------------------------
*/

// Route::get('courses/{course_id}/sections', [SectionController::class, 'index']);
// Route::post('courses/{course_id}/sections', [SectionController::class, 'store']);

// Route::get('sections/{id}', [SectionController::class, 'show']);
// Route::put('sections/{id}', [SectionController::class, 'update']);
// Route::delete('sections/{id}', [SectionController::class, 'destroy']);
 

// Get student for instructor 

Route::get('instructor/{instructor_id}/students', function ($instructor_id) {

    $students = \App\Models\Student::whereHas('enrollments.course', function ($query) use ($instructor_id) {
        $query->where('instructor_id', $instructor_id);
    })
    ->withCount(['enrollments as courses_count' => function ($query) use ($instructor_id) {
        $query->whereHas('course', function ($q) use ($instructor_id) {
            $q->where('instructor_id', $instructor_id);
        });
    }])
    ->get();

    return response()->json([
        'success' => true,
        'students' => $students
    ]);
});
// get single student for instructor
Route::get('instructor/{instructor_id}/student/{student_id}', function ($instructor_id, $student_id) {

    $student = \App\Models\Student::where('student_id', $student_id)
        ->whereHas('enrollments.course', function ($query) use ($instructor_id) {
            $query->where('instructor_id', $instructor_id);
        })
        ->with(['enrollments.course'])
        ->first();

    if (!$student) {
        return response()->json([
            'success' => false,
            'message' => 'Student not found'
        ], 404);
    }

    return response()->json([
        'success' => true,
        'student' => $student
    ]);
});

// instructor analytics
Route::get('instructor/{id}/overview', function ($id) {

    $totalCourses = \App\Models\Course::where('instructor_id', $id)->count();

    $totalLessons = \App\Models\Lesson::whereHas('course', function ($q) use ($id) {
        $q->where('instructor_id', $id);
    })->count();

    $totalSections = \App\Models\Section::whereHas('course', function ($q) use ($id) {
        $q->where('instructor_id', $id);
    })->count();

    $totalEnrollments = \App\Models\Enrollment::whereHas('course', function ($q) use ($id) {
        $q->where('instructor_id', $id);
    })->count();

    $totalStudents = \App\Models\Enrollment::whereHas('course', function ($q) use ($id) {
        $q->where('instructor_id', $id);
    })
    ->distinct('student_id')
    ->count('student_id');

    return response()->json([
        'total_courses' => $totalCourses,
        'total_lessons' => $totalLessons,
        'total_sections' => $totalSections,
        'total_students' => $totalStudents,
        'total_enrollments' => $totalEnrollments
    ]);
});
// course performance 

Route::get(
    'instructor/{instructor_id}/course-performance',
    function ($instructor_id) {

        $courses = \App\Models\Course::where('instructor_id', $instructor_id)
            ->withCount('enrollments')
            ->with('sections.lessons')
            ->get();

        $result = [];

        foreach ($courses as $course) {

            $totalLessons = \App\Models\Lesson::where('course_id', $course->course_id)->count();

            $totalEnrollments = $course->enrollments_count;

            $averageProgress = 0;

            if ($totalLessons > 0 && $totalEnrollments > 0) {
                // For now simulate progress (we will improve later)
                $averageProgress = rand(10, 80);
            }

            $result[] = [
                'course_id' => $course->course_id,
                'course_title' => $course->course_title,
                'students' => $totalEnrollments,
                'average_progress' => $averageProgress,
                'total_lessons' => $totalLessons
            ];
        }

        return response()->json([
            'success' => true,
            'courses' => $result
        ]);
    }
);

Route::get(
    'instructor/{instructor_id}/performance',
    [InstructorAnalyticsController::class, 'performance']
);
//student analytics
Route::get(
    'instructor/{instructor_id}/student-progress',
    [InstructorStudentProgressController::class, 'index']
);
/*
|--------------------------------------------------------------------------
| DISCUSSION ROUTES
|--------------------------------------------------------------------------
*/

Route::get('courses/{course_id}/discussions', [DiscussionController::class, 'index']);
Route::post('courses/{course_id}/discussions', [DiscussionController::class, 'store']);
Route::delete('discussions/{id}', [DiscussionController::class, 'destroy']);

// SECTION DISCUSSIONS
Route::get('sections/{section_id}/discussions', [DiscussionController::class, 'sectionIndex']);
Route::post('sections/{section_id}/discussions', [DiscussionController::class, 'sectionStore']);


// enrolll student

Route::get('/student/{id}/my-courses', function ($id) {

    $courses = \App\Models\Course::whereHas('enrollments', function ($query) use ($id) {
        $query->where('student_id', $id);
    })
    ->with(['category', 'instructor'])
    ->get();

    return response()->json([
        'success' => true,
        'courses' => $courses
    ]);
});

//stud notif 

Route::get('/student/{id}/notifications', function ($id) {

    // Discussion replies
    $discussionNotifications = \App\Models\Discussion::where('user_type', 'instructor')
        ->whereHas('course.enrollments', function ($query) use ($id) {
            $query->where('student_id', $id);
        })
        ->latest()
        ->get()
        ->map(function ($discussion) {
            return [
                'type' => 'discussion',
                'course_id' => $discussion->course_id,
                'message' => 'Instructor replied in course discussion',
                'created_at' => $discussion->created_at,
            ];
        });

    // New lessons
    $lessonNotifications = \App\Models\Lesson::whereHas('course.enrollments', function ($query) use ($id) {
            $query->where('student_id', $id);
        })
        ->latest()
        ->take(5)
        ->get()
        ->map(function ($lesson) {
            return [
                'type' => 'lesson',
                'course_id' => $lesson->course_id,
                'message' => 'New lesson added to your course',
                'created_at' => $lesson->created_at,
            ];
        });

    $notifications = $discussionNotifications
        ->merge($lessonNotifications)
        ->sortByDesc('created_at')
        ->values();

    return response()->json($notifications);
});

Route::get('/course/{course_id}/final-quiz-access',
    [QuizController::class, 'checkFinalQuizAccess']
)->middleware('auth:sanctum');
Route::get('/course/{course_id}/final-quiz',
    [QuizController::class, 'getFinalQuiz']
)->middleware('auth:sanctum');
/*
|--------------------------------------------------------------------------
| TEST
|--------------------------------------------------------------------------
*/

Route::get('/test', function () {
    return response()->json([
        'message' => 'Laravel API is working perfectly with React '
    ]);
});
