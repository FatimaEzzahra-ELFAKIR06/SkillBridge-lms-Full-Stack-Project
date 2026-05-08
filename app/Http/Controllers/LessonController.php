<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Lesson;
use App\Models\Section;

class LessonController extends Controller
{
    /**
     * GET /api/sections/{section_id}/lessons
     */
    public function index($section_id)
    {
        $section = Section::find($section_id);

        if (!$section) {
            return response()->json([
                'success' => false,
                'message' => 'Section not found'
            ], 404);
        }

        $lessons = Lesson::where('section_id', $section_id)->get();

        return response()->json([
            'success' => true,
            'lessons' => $lessons
        ]);
    }

    /**
     * POST /api/sections/{section_id}/lessons
     */
    public function store(Request $request, $section_id)
    {
        $section = Section::find($section_id);

        if (!$section) {
            return response()->json([
                'success' => false,
                'message' => 'Section not found'
            ], 404);
        }

        $validated = $request->validate([
            'lesson_title' => 'required|string|max:200',
            'type' => 'required|string|in:text,pdf,video',
            'text_content' => 'nullable|string',
            'pdf_url' => 'nullable|url',
            'video_url' => 'nullable|url'
        ]);

        $lesson = new Lesson();
        $lesson->section_id = $section_id;
        $lesson->course_id = $section->course_id; // 🔥 IMPORTANT
        $lesson->lesson_title = $validated['lesson_title'];
        $lesson->type = $validated['type'];
        $lesson->text_content = $validated['text_content'] ?? null;
        $lesson->pdf_url = $validated['pdf_url'] ?? null;
        $lesson->video_url = $validated['video_url'] ?? null;
        $lesson->save();

        return response()->json([
            'success' => true,
            'message' => 'Lesson created successfully',
            'lesson' => $lesson
        ], 201);
    }

    public function show($id)
    {
        $lesson = Lesson::find($id);

        if (!$lesson) {
            return response()->json([
                'success' => false,
                'message' => 'Lesson not found'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'lesson' => $lesson
        ]);
    }

    public function update(Request $request, $id)
    {
        $lesson = Lesson::find($id);

        if (!$lesson) {
            return response()->json([
                'success' => false,
                'message' => 'Lesson not found'
            ], 404);
        }

        $validated = $request->validate([
            'lesson_title' => 'required|string|max:200',
            'type' => 'required|string|in:text,pdf,video',
            'text_content' => 'nullable|string',
            'pdf_url' => 'nullable|url',
            'video_url' => 'nullable|url'
        ]);

        $lesson->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Lesson updated successfully',
            'lesson' => $lesson
        ]);
    }

    public function destroy($id)
    {
        $lesson = Lesson::find($id);

        if (!$lesson) {
            return response()->json([
                'success' => false,
                'message' => 'Lesson not found'
            ], 404);
        }

        $lesson->delete();

        return response()->json([
            'success' => true,
            'message' => 'Lesson deleted successfully'
        ]);
    }
}
