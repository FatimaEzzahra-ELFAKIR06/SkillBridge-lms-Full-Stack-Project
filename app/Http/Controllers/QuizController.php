<?php

namespace App\Http\Controllers;

use App\Models\Quiz;
use App\Models\Question;
use App\Models\Answer;
use App\Models\QuizAttempt;
use Illuminate\Http\Request;

class QuizController extends Controller
{

// public function submit(Request $request, $quiz_id)
// {
//     $student_id = $request->student_id;

//     $quiz = Quiz::findOrFail($quiz_id);

//     // Check attempts
//     $attemptsCount = QuizAttempt::where('quiz_id', $quiz_id)
//                     ->where('student_id', $student_id)
//                     ->count();

//     if ($attemptsCount >= $quiz->max_attempts) {
//         return response()->json([
//             'message' => 'Maximum attempts reached'
//         ], 403);
//     }

//     $questions = Question::where('quiz_id', $quiz_id)->get();

//     $correct = 0;
//     $total = $questions->count();

//     foreach ($questions as $question) {

//         $selectedAnswerId = $request->answers[$question->question_id] ?? null;

//         if ($selectedAnswerId) {

//             $answer = Answer::find($selectedAnswerId);

//             if ($answer && $answer->is_correct) {
//                 $correct++;
//             }
//         }
//     }

//     $score = ($correct / $total) * 100;
//     $passed = $score >= $quiz->passing_score;

//     // If this is a final quiz
// if ($quiz->type === 'final') {

//     // Get all section quizzes for this course
//     $sectionQuizzes = Quiz::where('course_id', $quiz->course_id)
//                             ->where('type', 'section')
//                             ->pluck('quiz_id');

//     // Count how many section quizzes student passed
//     $passedCount = QuizAttempt::whereIn('quiz_id', $sectionQuizzes)
//                     ->where('student_id', $student_id)
//                     ->where('passed', true)
//                     ->distinct('quiz_id')
//                     ->count('quiz_id');

//     if ($passedCount < $sectionQuizzes->count()) {

//         return response()->json([
//             'message' => 'You must pass all section quizzes before taking final quiz.'
//         ], 403);
//     }
// }

//     QuizAttempt::create([
//         'quiz_id' => $quiz_id,
//         'student_id' => $student_id,
//         'score' => $score,
//         'passed' => $passed,
//         'attempt_number' => $attemptsCount + 1
//     ]);

//     return response()->json([
//         'score' => $score,
//         'passed' => $passed,
//         'attempts_left' => $quiz->max_attempts - ($attemptsCount + 1)
//     ]);
// }

public function show($quiz_id)
{
    $quiz = Quiz::with('questions.answers')->find($quiz_id);

    if (!$quiz) {
        return response()->json([
            'message' => 'Quiz not found'
        ], 404);
    }

    return response()->json([
        'quiz' => $quiz
    ]);
}
public function submit(Request $request, $quiz_id)
{
    $student = auth()->user();

    if (!$student) {
        return response()->json(['message' => 'Unauthorized'], 401);
    }

    // Guard: make sure the logged-in user is actually a Student
    if (!$student instanceof \App\Models\Student) {
        return response()->json(['message' => 'Only students can submit quizzes.'], 403);
    }

    $student_id = $student->student_id;

    $quiz = Quiz::findOrFail($quiz_id);

    // ===============================
    // 1️⃣ FINAL QUIZ UNLOCK CHECK
    // ===============================
    if ($quiz->type === 'final') {

        $sectionQuizzes = Quiz::where('course_id', $quiz->course_id)
                                ->where('type', 'section')
                                ->whereNotNull('section_id')
                                ->pluck('quiz_id');

        if ($sectionQuizzes->count() > 0) {

            $passedCount = QuizAttempt::whereIn('quiz_id', $sectionQuizzes)
                            ->where('student_id', $student_id)
                            ->where('passed', true)
                            ->distinct('quiz_id')
                            ->count('quiz_id');

            if ($passedCount < $sectionQuizzes->count()) {
                return response()->json([
                    'message' => 'You must pass all section quizzes before taking the final quiz.',
                    'passed'  => $passedCount,
                    'total'   => $sectionQuizzes->count()
                ], 403);
            }
        }
    }

    // ===============================
    // 2️⃣ ATTEMPT LIMIT CHECK
    // ===============================
    $attemptsCount = QuizAttempt::where('quiz_id', $quiz_id)
                    ->where('student_id', $student_id)
                    ->count();

    if ($attemptsCount >= $quiz->max_attempts) {
        return response()->json(['message' => 'Maximum attempts reached'], 403);
    }


    $questions = Question::where('quiz_id', $quiz_id)->get();
    $total     = $questions->count();

    if ($total === 0) {
        return response()->json(['message' => 'Quiz has no questions.'], 400);
    }

    $correct = 0;

    foreach ($questions as $question) {
        $selectedAnswerId = $request->answers[$question->question_id] ?? null;

        if ($selectedAnswerId) {
            $answer = Answer::where('answer_id', $selectedAnswerId)
                            ->where('question_id', $question->question_id)
                            ->first();

            if ($answer && $answer->is_correct) {
                $correct++;
            }
        }
    }

    $score  = ($correct / $total) * 100;
    $passed = $score >= $quiz->passing_score;


    QuizAttempt::create([
        'quiz_id'        => $quiz_id,
        'student_id'     => $student_id,
        'score'          => $score,
        'passed'         => $passed,
        'attempt_number' => $attemptsCount + 1
    ]);

    return response()->json([
        'score'         => round($score, 2),
        'passed'        => $passed,
        'attempts_left' => $quiz->max_attempts - ($attemptsCount + 1)
    ]);
}

// public function submit(Request $request, $quiz_id)
// {
//     // ✅ auth()->user() returns Student model because Student uses HasApiTokens
//     $student = auth()->user();

//     if (!$student) {
//         return response()->json(['message' => 'Unauthorized'], 401);
//     }

//     $student_id = $student->student_id; // ✅ Student model has student_id as primary key

//     $quiz = Quiz::findOrFail($quiz_id);

//     // ===============================
//     // 1️⃣ FINAL QUIZ UNLOCK CHECK
//     // ===============================
//     if ($quiz->type === 'final') {

//         $sectionQuizzes = Quiz::where('course_id', $quiz->course_id)
//                                 ->where('type', 'section')
//                                 ->whereNotNull('section_id') // ✅ only quizzes linked to a section
//                                 ->pluck('quiz_id');

//         // If course has section quizzes, student must pass ALL of them
//         if ($sectionQuizzes->count() > 0) {

//             $passedCount = QuizAttempt::whereIn('quiz_id', $sectionQuizzes)
//                             ->where('student_id', $student_id)
//                             ->where('passed', true)
//                             ->distinct('quiz_id')
//                             ->count('quiz_id');

//             if ($passedCount < $sectionQuizzes->count()) {
//                 return response()->json([
//                     'message' => 'You must pass all section quizzes before taking the final quiz.',
//                     'passed'  => $passedCount,
//                     'total'   => $sectionQuizzes->count()
//                 ], 403);
//             }
//         }
//         // ✅ If no section quizzes exist → allow final quiz freely
//     }

//     // ===============================
//     // 2️⃣ ATTEMPT LIMIT CHECK
//     // ===============================
//     $attemptsCount = QuizAttempt::where('quiz_id', $quiz_id)
//                     ->where('student_id', $student_id)
//                     ->count();

//     if ($attemptsCount >= $quiz->max_attempts) {
//         return response()->json(['message' => 'Maximum attempts reached'], 403);
//     }

//     // ===============================
//     // 3️⃣ GRADE THE QUIZ
//     // ===============================
//     $questions = Question::where('quiz_id', $quiz_id)->get();
//     $total     = $questions->count();

//     if ($total === 0) {
//         return response()->json(['message' => 'Quiz has no questions.'], 400);
//     }

//     $correct = 0;

//     foreach ($questions as $question) {

//         $selectedAnswerId = $request->answers[$question->question_id] ?? null;

//         if ($selectedAnswerId) {
//             $answer = Answer::where('answer_id', $selectedAnswerId)
//                             ->where('question_id', $question->question_id)
//                             ->first();

//             if ($answer && $answer->is_correct) {
//                 $correct++;
//             }
//         }
//     }

//     $score  = ($correct / $total) * 100;
//     $passed = $score >= $quiz->passing_score;

//     // ===============================
//     // 4️⃣ SAVE ATTEMPT
//     // ===============================
//     QuizAttempt::create([
//         'quiz_id'        => $quiz_id,
//         'student_id'     => $student_id,
//         'score'          => $score,
//         'passed'         => $passed,
//         'attempt_number' => $attemptsCount + 1
//     ]);

//     return response()->json([
//         'score'        => round($score, 2),
//         'passed'       => $passed,
//         'attempts_left' => $quiz->max_attempts - ($attemptsCount + 1)
//     ]);
// }

// public function submit(Request $request, $quiz_id)
// {
//         $user = auth()->user();

//     if (!$user) {
//         return response()->json([
//             'message' => 'Unauthorized'
//         ], 401);
//     }

//     $student = $request->user(); 

// $student_id = $user->student_id;  
//     $quiz = Quiz::findOrFail($quiz_id);

//     // ===============================
//     // 1️⃣ FINAL QUIZ UNLOCK CHECK
//     // ===============================

// if ($quiz->type === 'final') {

//     // Get all section quizzes belonging to this course
//     $sectionQuizzes = Quiz::where('course_id', $quiz->course_id)
//                             ->where('type', 'section')
//                             ->pluck('quiz_id');

//     // If the course has NO section quizzes, allow final quiz
//     if ($sectionQuizzes->count() === 0) {
//         // Do nothing, student can take final quiz
//     } else {

//         // Count how many section quizzes the student PASSED
//         $passedCount = QuizAttempt::whereIn('quiz_id', $sectionQuizzes)
//                         ->where('student_id', $student_id)
//                         ->where('passed', true)
//                         ->distinct('quiz_id')
//                         ->count('quiz_id');

//         // If student did NOT pass all section quizzes → block final quiz
//         if ($passedCount < $sectionQuizzes->count()) {

//             return response()->json([
//                 'message' => 'You must pass all section quizzes before taking the final quiz.',
//                 'passed' => $passedCount,
//                 'total' => $sectionQuizzes->count()
//             ], 403);
//         }
//     }
// }

//     // ===============================
//     // 2️⃣ ATTEMPT LIMIT CHECK
//     // ===============================
//     $attemptsCount = QuizAttempt::where('quiz_id', $quiz_id)
//                     ->where('student_id', $student_id)
//                     ->count();

//     if ($attemptsCount >= $quiz->max_attempts) {
//         return response()->json([
//             'message' => 'Maximum attempts reached'
//         ], 403);
//     }

//     // ===============================
//     // 3️⃣ CORRECT QUIZ
//     // ===============================
//     $questions = Question::where('quiz_id', $quiz_id)->get();

//     $correct = 0;
//     $total = $questions->count();

//     if ($total === 0) {
//         return response()->json([
//             'message' => 'Quiz has no questions.'
//         ], 400);
//     }

//     foreach ($questions as $question) {

//         $selectedAnswerId = $request->answers[$question->question_id] ?? null;

//         if ($selectedAnswerId) {

//             $answer = Answer::where('answer_id', $selectedAnswerId)
//                             ->where('question_id', $question->question_id)
//                             ->first();

//             if ($answer && $answer->is_correct) {
//                 $correct++;
//             }
//         }
//     }

//     $score = ($correct / $total) * 100;
//     $passed = $score >= $quiz->passing_score;

//     // ===============================
//     // 4️⃣ SAVE ATTEMPT
//     // ===============================
//     QuizAttempt::create([
//         'quiz_id' => $quiz_id,
//         'student_id' => $student_id,
//         'score' => $score,
//         'passed' => $passed,
//         'attempt_number' => $attemptsCount + 1
//     ]);

//     return response()->json([
//         'score' => round($score, 2),
//         'passed' => $passed,
//         'attempts_left' => $quiz->max_attempts - ($attemptsCount + 1)
//     ]);
// }
public function getFinalQuiz($course_id)
{
    $quiz = Quiz::where('course_id',$course_id)
                ->where('type','final')
                ->with('questions.answers')
                ->first();

    return response()->json([
        'quiz'=>$quiz
    ]);
}


public function store(Request $request)
{
    $validated = $request->validate([
        'title' => 'required|string',
        'type' => 'required|in:section,final',
        'section_id' => 'nullable|integer',
        'course_id' => 'nullable|integer'
    ]);

    $courseId = null;
    $sectionId = null;

    if ($validated['type'] === 'section') {

        $section = \App\Models\Section::find($validated['section_id']);

        if (!$section) {
            return response()->json([
                'message' => 'Section not found'
            ], 404);
        }

        $courseId = $section->course_id;
        $sectionId = $section->section_id;
    }

    if ($validated['type'] === 'final') {

        $course = \App\Models\Course::find($validated['course_id']);

        if (!$course) {
            return response()->json([
                'message' => 'Course not found'
            ], 404);
        }

        $courseId = $course->course_id;
        $sectionId = null;
    }

    $quiz = Quiz::create([
        'title' => $validated['title'],
        'type' => $validated['type'],
        'course_id' => $courseId,
        'section_id' => $sectionId,
        'passing_score' => 70,
        'max_attempts' => 3
    ]);

    return response()->json($quiz);
}

public function addQuestion(Request $request, $quiz_id)
{
    $question = Question::create([
        'quiz_id' => $quiz_id,
        'question_text' => $request->question_text,
        'question_type' => $request->question_type
    ]);

    return response()->json($question);
}
public function addAnswers(Request $request, $question_id)
{
    foreach ($request->answers as $answer) {
        Answer::create([
            'question_id' => $question_id,
            'answer_text' => $answer['text'],
            'is_correct' => $answer['is_correct']
        ]);
    }

    return response()->json(['message' => 'Answers added']);
}

public function checkFinalQuizAccess($course_id)
{
    $user = auth()->user();

    if (!$user) {
        return response()->json([
            'message' => 'Unauthorized'
        ], 401);
    }

    // $student_id = $user->student_id;
    $student_id = $user->getKey();

    // Get quizzes that belong to sections of this course
    $sectionQuizzes = Quiz::where('course_id', $course_id)
        ->where('type', 'section')
        ->whereNotNull('section_id')
        ->pluck('quiz_id');

    $totalQuizzes = $sectionQuizzes->count();

    $passedCount = QuizAttempt::whereIn('quiz_id', $sectionQuizzes)
        ->where('student_id', $student_id)
        ->where('passed', true)
        ->distinct('quiz_id')
        ->count('quiz_id');

    $finalQuiz = Quiz::where('course_id', $course_id)
        ->where('type', 'final')
        ->first();

    return response()->json([
        'passed' => $passedCount,
        'total' => $totalQuizzes,
        'allowed' => $passedCount >= $totalQuizzes,
        'final_quiz_id' => $finalQuiz?->quiz_id
    ]);
}
}
