<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Course;
use App\Models\Section;
use App\Models\Lesson;
use App\Models\Category;

class FullPlatformSeeder extends Seeder
{
    public function run()
    {
        $instructorId = 2; // Fati Ezz

        $categories = Category::all();

        foreach ($categories as $category) {

            for ($i = 1; $i <= 2; $i++) {

                $course = Course::create([
                    'course_title' => $category->category_name . " Mastery " . $i,
                    'course_description' => "This is a comprehensive course in " . $category->category_name . ".
                    You will learn from beginner to advanced level with real-world examples, practical exercises,
                    and hands-on projects. This course is designed to give you deep understanding and professional skills.",
                    'instructor_id' => $instructorId,
                    'category_id' => $category->category_id,
                    'duration_hours' => rand(5, 20),
                    'image' => 'https://source.unsplash.com/800x600/?' . strtolower($category->category_name)
                ]);

                // SECTION 1
                $section1 = Section::create([
                    'section_title' => 'Introduction',
                    'course_id' => $course->course_id
                ]);

                Lesson::create([
                    'lesson_title' => 'Introduction to ' . $category->category_name,
                    'section_id' => $section1->section_id,
                    'type' => 'text',
                    'text_content' => "Welcome to this course on " . $category->category_name . ".
                    This lesson introduces you to the fundamental concepts, terminology,
                    and real-world applications. By the end of this lesson, you will have
                    a clear understanding of the basics and how to proceed further."
                ]);

                Lesson::create([
                    'lesson_title' => 'Getting Started Video',
                    'section_id' => $section1->section_id,
                    'type' => 'video',
                    'video_url' => 'https://www.youtube.com/watch?v=rfscVS0vtbw' // general learning video
                ]);

                // SECTION 2
                $section2 = Section::create([
                    'section_title' => 'Advanced Concepts',
                    'course_id' => $course->course_id
                ]);

                Lesson::create([
                    'lesson_title' => 'Deep Dive Concepts',
                    'section_id' => $section2->section_id,
                    'type' => 'text',
                    'text_content' => "In this lesson, we explore advanced concepts of " . $category->category_name . ".
                    You will learn best practices, optimization techniques, and professional workflows.
                    This is where you move from beginner to intermediate level."
                ]);

                Lesson::create([
                    'lesson_title' => 'Advanced Video Lesson',
                    'section_id' => $section2->section_id,
                    'type' => 'video',
                    'video_url' => 'https://www.youtube.com/watch?v=HGOBQPFzWKo'
                ]);

                // SECTION 3
                $section3 = Section::create([
                    'section_title' => 'Practical Application',
                    'course_id' => $course->course_id
                ]);

                Lesson::create([
                    'lesson_title' => 'Real Project Example',
                    'section_id' => $section3->section_id,
                    'type' => 'text',
                    'text_content' => "This lesson focuses on real-world applications.
                    You will build a small project related to " . $category->category_name . ".
                    This helps you apply everything you learned in a practical scenario."
                ]);

                Lesson::create([
                    'lesson_title' => 'Project Walkthrough Video',
                    'section_id' => $section3->section_id,
                    'type' => 'video',
                    'video_url' => 'https://www.youtube.com/watch?v=PkZNo7MFNFg'
                ]);
            }
        }
    }
}