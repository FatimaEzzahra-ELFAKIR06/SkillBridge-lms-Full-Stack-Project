<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Section;
use App\Models\Lesson;

class SectionController extends Controller
{
    /**
     * Get all sections for a specific lesson
     * GET /api/lessons/{lesson_id}/sections
     */
    public function index($course_id)
{
    $sections = Section::where('course_id', $course_id)
        ->with('lessons')
        ->get();

    return response()->json([
        'success' => true,
        'sections' => $sections
    ]);
}

    /**
     * Create a new section
     * POST /api/lessons/{lesson_id}/sections
     */
    // public function store(Request $request, $lesson_id)
    // {
    //     // Check if lesson exists
    //     $lesson = Lesson::find($lesson_id);

    //     if (!$lesson) {
    //         return response()->json([
    //             'success' => false,
    //             'message' => 'Lesson not found'
    //         ], 404);
    //     }

    //     // Validate input
    //     $validated = $request->validate([
    //         'section_title' => 'required|string|max:200'
    //     ]);

    //     // Create section
    //     $section = new Section();
    //     $section->lesson_id = $lesson_id;

    //     // Optional: keep course_id for redundancy
    //     $section->course_id = $lesson->course_id;

    //     $section->section_title = $validated['section_title'];
    //     $section->save();

    //     return response()->json([
    //         'success' => true,
    //         'message' => 'Section created successfully',
    //         'section' => $section
    //     ], 201);
    // }


    public function store(Request $request, $course_id)
{
    // Check if course exists
    $course = \App\Models\Course::find($course_id);

    if (!$course) {
        return response()->json([
            'success' => false,
            'message' => 'Course not found'
        ], 404);
    }

    // Validate input
    $validated = $request->validate([
        'section_title' => 'required|string|max:200'
    ]);

    // Create section
    $section = Section::create([
        'section_title' => $validated['section_title'],
        'course_id' => $course_id
    ]);

    return response()->json([
        'success' => true,
        'section' => $section
    ], 201);
}
    /**
     * Get a single section
     * GET /api/sections/{id}
     */
    public function show($id)
    {
        $section = Section::find($id);

        if (!$section) {
            return response()->json([
                'success' => false,
                'message' => 'Section not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'section' => $section
        ]);
    }

    /**
     * Update a section
     * PUT /api/sections/{id}
     */
    public function update(Request $request, $id)
    {
        $section = Section::find($id);

        if (!$section) {
            return response()->json([
                'success' => false,
                'message' => 'Section not found'
            ], 404);
        }

        $validated = $request->validate([
            'section_title' => 'required|string|max:200'
        ]);

        $section->section_title = $validated['section_title'];
        $section->save();

        return response()->json([
            'success' => true,
            'message' => 'Section updated successfully',
            'section' => $section
        ]);
    }

    /**
     * Delete a section
     * DELETE /api/sections/{id}
     */
    public function destroy($id)
    {
        $section = Section::find($id);

        if (!$section) {
            return response()->json([
                'success' => false,
                'message' => 'Section not found'
            ], 404);
        }

        $section->delete();

        return response()->json([
            'success' => true,
            'message' => 'Section deleted successfully'
        ]);
    }
}
