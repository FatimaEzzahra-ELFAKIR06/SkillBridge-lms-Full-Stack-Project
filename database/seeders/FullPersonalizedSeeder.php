<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Course;
use App\Models\Section;
use App\Models\Lesson;
use App\Models\Category;

class FullPersonalizedSeeder extends Seeder
{
    public function run()
    {
        $instructorId = 2; // Fati Ezz

        $categories = Category::all();

        foreach ($categories as $category) {

            // Create 2 DIFFERENT courses per category
            for ($i = 1; $i <= 2; $i++) {

                $course = Course::create([
                    'course_title' => $category->category_name . " Pro Course " . $i,
                    'course_description' => "This is a complete and professional course about " . $category->category_name . ".
                    You will explore deep concepts, real-world applications, and build strong understanding through structured lessons.
                    This course is designed to take you from beginner to advanced level with clarity and practice.",
                    'instructor_id' => $instructorId,
                    'category_id' => $category->category_id,
                    'duration_hours' => rand(8, 20),
                    'image' => 'https://source.unsplash.com/800x600/?' . strtolower($category->category_name) . ',' . rand(1,100)
                ]);

                // ========= SECTION 1 =========
                $section1 = Section::create([
                    'section_title' => 'Getting Started',
                    'course_id' => $course->course_id
                ]);

                Lesson::create([
                    'lesson_title' => 'Introduction to ' . $category->category_name,
                    'course_id' => $course->course_id, // ✅ FIX
                    'section_id' => $section1->section_id,
                    'type' => 'text',
                    'text_content' => "In this lesson, we introduce the foundations of " . $category->category_name . ".
                    This includes definitions, importance, and how it is used in real-world scenarios.
                    You will understand the key concepts, how professionals approach this domain,
                    and why mastering it can open new career opportunities."
                ]);

                Lesson::create([
                    'lesson_title' => 'Overview Video',
                    'course_id' => $course->course_id, // ✅ FIX
                    'section_id' => $section1->section_id,
                    'type' => 'video',
                    'video_url' => 'https://www.youtube.com/watch?v=rfscVS0vtbw'
                ]);

                // ========= SECTION 2 =========
                $section2 = Section::create([
                    'section_title' => 'Deep Learning Concepts',
                    'course_id' => $course->course_id
                ]);

                Lesson::create([
                    'lesson_title' => 'Core Concepts',
                    'course_id' => $course->course_id, // ✅ FIX
                    'section_id' => $section2->section_id,
                    'type' => 'text',
                    'text_content' => "Now we move deeper into " . $category->category_name . ".
                    This lesson covers advanced techniques, best practices, and structured workflows.
                    You will gain a strong understanding of how professionals solve problems,
                    optimize performance, and build scalable solutions in this field."
                ]);

                Lesson::create([
                    'lesson_title' => 'Advanced Video',
                    'course_id' => $course->course_id, // ✅ FIX
                    'section_id' => $section2->section_id,
                    'type' => 'video',
                    'video_url' => 'https://www.youtube.com/watch?v=HGOBQPFzWKo'
                ]);

                // ========= SECTION 3 =========
                $section3 = Section::create([
                    'section_title' => 'Real World Application',
                    'course_id' => $course->course_id
                ]);

                Lesson::create([
                    'lesson_title' => 'Practical Case Study',
                    'course_id' => $course->course_id, // ✅ FIX
                    'section_id' => $section3->section_id,
                    'type' => 'text',
                    'text_content' => "In this final section, we apply everything learned.
                    You will work on a real-world case study in " . $category->category_name . ".
                    This helps you connect theory with practice and prepares you for professional scenarios.
                    By the end, you will feel confident building your own projects."
                ]);

                Lesson::create([
                    'lesson_title' => 'Project Walkthrough',
                    'course_id' => $course->course_id, // ✅ FIX
                    'section_id' => $section3->section_id,
                    'type' => 'video',
                    'video_url' => 'https://www.youtube.com/watch?v=PkZNo7MFNFg'
                ]);
            }
        }
    }
}