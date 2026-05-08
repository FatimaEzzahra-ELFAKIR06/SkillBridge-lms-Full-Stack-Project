<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Course;
use App\Models\Category;

class StudentDashboardController extends Controller
{
    /**
     * Display student dashboard
     */
    public function index()
    {
        // Only PUBLISHED courses
        $courses = Course::with(['category', 'instructor'])
            ->where('status', 'published')
            ->get();

        $categories = Category::all();

        return response()->json([
            'success' => true,
            'courses' => $courses,
            'categories' => $categories
        ]);
    }
}

