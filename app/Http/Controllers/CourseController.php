<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Course;
use App\Models\Category;

class CourseController extends Controller
{
    /**
     * Display a listing of the resource.
     * GET /api/courses
     * Returns all courses for a specific instructor
     */
    public function index(Request $request)
    {
        // Get instructor_id from request (query parameter)
        $instructor_id = $request->query('instructor_id');
        
        if ($instructor_id) {
            // Get courses for specific instructor
            $courses = Course::where('instructor_id', $instructor_id)
    ->with('category')
    ->withCount([
        'lessons',
        'enrollments'
    ])
    ->get();

        } else {
            // Get all courses
            $courses = Course::with('category')->get();
        }
        
        return response()->json([
            'success' => true,
            'courses' => $courses
        ]);
    }

    /**
     * Show the form for creating a new resource.
     * GET /api/courses/create
     * (Not needed for React - form is in frontend)
     */
    public function create()
    {
        // This is for Blade views - not needed for React
    }

    /**
     * Store a newly created resource in storage.
     * POST /api/courses
     * Creates a new course
     */
    public function store(Request $request)
    {
        // Validate input
        $validated = $request->validate([
            'course_title' => 'required|string|max:200',
            'course_description' => 'required|string',
            'category_id' => 'required|integer',
            'instructor_id' => 'required|integer',
            'duration_hours' => 'nullable|integer',
            'languages' => 'nullable|string',
            'status' => 'nullable|string|in:pending,published,rejected',
            'image' => 'nullable|file|mimes:jpg,jpeg,png|max:5120'
        ]);

        // Create new course
        $course = new Course();
        $course->course_title = $validated['course_title'];
        $course->course_description = $validated['course_description'];
        $course->category_id = $validated['category_id'];
        $course->instructor_id = $validated['instructor_id'];
        $course->duration_hours = $validated['duration_hours'] ?? null;
        $course->languages = $validated['languages'] ?? null;
        $course->status = $validated['status'] ?? 'pending';
        
        // Handle image upload
        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $fileName = time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('courses'), $fileName);
            $course->image = $fileName;
        }
        
        // Save to database
        $course->save();

        return response()->json([
            'success' => true,
            'message' => 'Course created successfully',
            'course' => $course
        ], 201);
    }

    /**
     * Display the specified resource.
     * GET /api/courses/{id}
     * Returns a single course
     */
    public function show(string $id)
    {
        $course = Course::find($id);
        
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
    }

    /**
     * Show the form for editing the specified resource.
     * GET /api/courses/{id}/edit
     * (Not needed for React - form is in frontend)
     */
    public function edit(string $id)
    {
        // This is for Blade views - not needed for React
    }

    /**
     * Update the specified resource in storage.
     * PUT /api/courses/{id}
     * Updates an existing course
     */
    public function update(Request $request, string $id) 
    {
        // Find the course
        $course = Course::find($id);
        
        if (!$course) {
            return response()->json([
                'success' => false,
                'message' => 'Course not found'
            ], 404);
        }

        // Validate input
        $validated = $request->validate([
            'course_title' => 'required|string|max:200',
            'course_description' => 'required|string',
            'category_id' => 'required|integer',
            'duration_hours' => 'nullable|integer',
            'languages' => 'nullable|string',
            'status' => 'nullable|string|in:pending,published',

            'image' => 'nullable|file|mimes:jpg,jpeg,png|max:5120'
        ]);

        // Update course fields
        $course->course_title = $validated['course_title'];
        $course->course_description = $validated['course_description'];
        $course->category_id = $validated['category_id'];
        $course->duration_hours = $validated['duration_hours'] ?? null;
        $course->languages = $validated['languages'] ?? null;
        $course->status = $validated['status'] ?? $course->status;

        
        // Handle image upload - delete old image if new one uploaded
        if ($request->hasFile('image')) {
            // Delete old image if exists
            if ($course->image && file_exists(public_path('courses/' . $course->image))) {
                unlink(public_path('courses/' . $course->image));
            }
            
            $file = $request->file('image');
            $fileName = time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('courses'), $fileName);
            $course->image = $fileName;
        }
        
        // Save changes
        $course->save();

        return response()->json([
            'success' => true,
            'message' => 'Course updated successfully',
            'course' => $course
        ]);
    }

    /**
     * Remove the specified resource from storage.
     * DELETE /api/courses/{id}
     * Deletes a course
     */
    public function destroy(string $id)
    {
        // Find the course
        $course = Course::find($id);
        
        if (!$course) {
            return response()->json([
                'success' => false,
                'message' => 'Course not found'
            ], 404);
        }

        // Delete image if exists
        if ($course->image && file_exists(public_path('courses/' . $course->image))) {
            unlink(public_path('courses/' . $course->image));
        }

        // Delete the course
        $course->delete();

        return response()->json([
            'success' => true,
            'message' => 'Course deleted successfully'
        ]);
    }
}