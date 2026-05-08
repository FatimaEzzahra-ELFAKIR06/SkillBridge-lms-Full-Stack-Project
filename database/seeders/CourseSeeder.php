<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Course;

class CourseSeeder extends Seeder
{
    public function run(): void
    {
        $courses = [
            [
                'course_title' => 'Complete French Beginner Course',
                'course_description' => 'Learn French from zero to basic conversation level.',
                'image' => 'french-course.jpg',
                'duration_hours' => 20,
                'status' => 'published',
                'approval_date' => now(),
                'languages' => 'French',
                'instructor_id' => 1,
                'category_id' => 9, 
                'admin_id' => null
            ],
            [
                'course_title' => 'Laravel Backend Masterclass',
                'course_description' => 'Build professional backend systems using Laravel.',
                'image' => 'laravel.jpg',
                'duration_hours' => 30,
                'status' => 'published',
                'approval_date' => now(),
                'languages' => 'English',
                'instructor_id' => 1,
                'category_id' => 1,
                'admin_id' => null
            ]
        ];

        foreach ($courses as $course) {
            Course::updateOrCreate(
                ['course_title' => $course['course_title']],
                $course
            );
        }
    }
}