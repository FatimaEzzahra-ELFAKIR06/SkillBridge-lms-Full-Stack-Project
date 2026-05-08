<?php

namespace App\Http\Controllers\Dashboard;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;  
use App\Models\Course;
use App\Models\Category;

class InstructorDashboardController extends Controller
{
    /**
     * Display instructor dashboard
     */
    public function index(Request $request)
    {
        // FOR TESTING - Just use instructor_id = 1
        $instructor_id = 1;

        // Get all courses by this instructor
        $courses = Course::where('instructor_id', $instructor_id)->get();
        $categories = Category::all();
        
        return view('instructor.dashboard')->with([
            'courses' => $courses,
            'categories' => $categories,
            'instructor_id' => $instructor_id
        ]);
    }

    /**
     * Store new course
     */
    public function store(Request $request)
    {
        // FOR TESTING - Just use instructor_id = 1
        $instructor_id = 1;
        
        $course = new Course;
        $course->course_title = $request->input('course_title');
        $course->course_description = $request->input('course_description');
        // $course->price = $request->input('price') ?? null;
        $course->duration_hours = $request->input('duration_hours') ?? null;
        $course->languages = $request->input('languages');
        $course->category_id = $request->input('category_id');
        $course->instructor_id = $instructor_id;
        $course->status = 'pending';
        
        if ($request->hasFile('image')) {
            $imageName = uniqid() . '.' . $request->image->extension();
            $request->image->move(public_path('courses'), $imageName);
            $course->image = $imageName;
        }
        
        $course->save();
        return redirect()->route('instructor.dashboard')->with('success', 'Course created successfully!');
    }

    /**
     * Update course
     */
    public function update(Request $request, $id)
    {
        $course = Course::find($id);
        
        if (!$course) {
            return redirect()->route('instructor.dashboard')->with('error', 'Course not found');
        }

        $course->course_title = $request->input('course_title');
        $course->course_description = $request->input('course_description');
        // $course->price = $request->input('price') ?? null;
        $course->duration_hours = $request->input('duration_hours') ?? null;
        $course->languages = $request->input('languages');
        $course->category_id = $request->input('category_id');
        $course->save();
        
        return redirect()->route('instructor.dashboard')->with('success', 'Course updated successfully!');
    }

    /**
     * Delete course
     */
    public function destroy($id)
    {
        $course = Course::find($id);
        
        if (!$course) {
            return redirect()->route('instructor.dashboard')->with('error', 'Course not found');
        }

        $course->delete();
        return redirect()->route('instructor.dashboard')->with('success', 'Course deleted successfully!');
    }
}