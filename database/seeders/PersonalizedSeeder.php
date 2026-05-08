<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Course;
use App\Models\Section;
use App\Models\Lesson;

class PersonalizedSeeder extends Seeder
{
    public function run()
    {
        $instructorId = 2; // Fati Ezz

        // ================= CLOUD COMPUTING =================
        $course1 = Course::create([
            'course_title' => 'Cloud Computing Fundamentals',
            'course_description' => 'This course introduces cloud computing concepts including IaaS, PaaS, SaaS, virtualization, and cloud providers like AWS and Azure.',
            'instructor_id' => $instructorId,
            'category_id' => 1,
            'duration_hours' => 12,
            'image' => 'https://images.unsplash.com/photo-1451187580459-43490279c0fa'
        ]);

        $section = Section::create([
            'section_title' => 'Introduction to Cloud',
            'course_id' => $course1->course_id
        ]);

        Lesson::create([
            'lesson_title' => 'What is Cloud Computing?',
            'section_id' => $section->section_id,
            'type' => 'text',
            'text_content' => "Cloud computing is the delivery of computing services over the internet. These services include storage, databases, networking, software, analytics, and intelligence. Instead of owning physical servers, businesses can rent access to computing power. Cloud platforms such as Amazon Web Services (AWS), Microsoft Azure, and Google Cloud Platform allow companies to scale resources dynamically based on demand. This flexibility reduces costs and increases efficiency. In this lesson, we will explore the different types of cloud services, deployment models, and real-world use cases where cloud computing has transformed industries."
        ]);

        Lesson::create([
            'lesson_title' => 'Cloud Overview Video',
            'section_id' => $section->section_id,
            'type' => 'video',
            'video_url' => 'https://www.youtube.com/watch?v=M988_fsOSWo'
        ]);

        // ================= DATA SCIENCE =================
        $course2 = Course::create([
            'course_title' => 'Data Science with Python',
            'course_description' => 'Learn data analysis, visualization, and machine learning using Python libraries like Pandas, NumPy, and Matplotlib.',
            'instructor_id' => $instructorId,
            'category_id' => 2,
            'duration_hours' => 15,
            'image' => 'https://images.unsplash.com/photo-1551288049-bebda4e38f71'
        ]);

        $section = Section::create([
            'section_title' => 'Data Analysis Basics',
            'course_id' => $course2->course_id
        ]);

        Lesson::create([
            'lesson_title' => 'Introduction to Data Science',
            'section_id' => $section->section_id,
            'type' => 'text',
            'text_content' => "Data Science is a multidisciplinary field that combines statistics, computer science, and domain expertise to extract insights from data. With the explosion of data in modern businesses, data scientists play a crucial role in decision-making. Python has become one of the most popular languages for data science due to its simplicity and powerful libraries such as Pandas, NumPy, and Scikit-learn. In this lesson, we will understand the data science lifecycle, including data collection, cleaning, analysis, visualization, and machine learning modeling."
        ]);

        Lesson::create([
            'lesson_title' => 'Python for Data Science',
            'section_id' => $section->section_id,
            'type' => 'video',
            'video_url' => 'https://www.youtube.com/watch?v=ua-CiDNNj30'
        ]);

        // ================= UX/UI =================
        $course3 = Course::create([
            'course_title' => 'UI/UX Design Principles',
            'course_description' => 'Master user experience design, wireframing, prototyping, and usability principles.',
            'instructor_id' => $instructorId,
            'category_id' => 3,
            'duration_hours' => 10,
            'image' => 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e'
        ]);

        $section = Section::create([
            'section_title' => 'Design Basics',
            'course_id' => $course3->course_id
        ]);

        Lesson::create([
            'lesson_title' => 'Understanding UX',
            'section_id' => $section->section_id,
            'type' => 'text',
            'text_content' => "User Experience (UX) focuses on how users interact with a product. A good UX ensures that users can navigate easily, achieve their goals efficiently, and enjoy the process. Designers must understand user behavior, conduct research, and create intuitive interfaces. UX involves wireframing, prototyping, usability testing, and iteration. In this lesson, we will explore how successful products like Airbnb and Spotify use UX principles to create engaging experiences."
        ]);

        Lesson::create([
            'lesson_title' => 'UX Design Process',
            'section_id' => $section->section_id,
            'type' => 'video',
            'video_url' => 'https://www.youtube.com/watch?v=Ovj4hFxko7c'
        ]);

        // ================= CYBER SECURITY =================
        $course4 = Course::create([
            'course_title' => 'Cyber Security Essentials',
            'course_description' => 'Understand threats, encryption, ethical hacking, and how to secure systems.',
            'instructor_id' => $instructorId,
            'category_id' => 6,
            'duration_hours' => 14,
            'image' => 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b'
        ]);

        $section = Section::create([
            'section_title' => 'Security Basics',
            'course_id' => $course4->course_id
        ]);

        Lesson::create([
            'lesson_title' => 'Introduction to Cyber Security',
            'section_id' => $section->section_id,
            'type' => 'text',
            'text_content' => "Cybersecurity is the practice of protecting systems, networks, and data from digital attacks. These attacks aim to access, change, or destroy sensitive information. With the rise of digital transformation, cybersecurity has become a critical field. This lesson introduces common threats such as malware, phishing, and ransomware, and explains how organizations protect themselves using firewalls, encryption, and authentication systems."
        ]);

        Lesson::create([
            'lesson_title' => 'Cyber Security Explained',
            'section_id' => $section->section_id,
            'type' => 'video',
            'video_url' => 'https://www.youtube.com/watch?v=inWWhr5tnEA'
        ]);
    }
}