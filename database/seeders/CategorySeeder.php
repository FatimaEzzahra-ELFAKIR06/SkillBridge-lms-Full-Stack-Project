<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'category_name' => 'Web Development',
                'category_icon' => 'web-dev.png',
                'description' => 'Learn HTML, CSS, JavaScript, React, Laravel, and more'
            ],
            [
                'category_name' => 'Mobile Development',
                'category_icon' => 'mobile-dev.png',
                'description' => 'Build iOS and Android applications'
            ],
            [
                'category_name' => 'Data Science',
                'category_icon' => 'data-science.png',
                'description' => 'Learn Python, Data Analysis, Machine Learning'
            ],
            [
                'category_name' => 'UI/UX Design',
                'category_icon' => 'design.png',
                'description' => 'Master design principles and tools like Figma'
            ],
            [
                'category_name' => 'Digital Marketing',
                'category_icon' => 'marketing.png',
                'description' => 'SEO, Social Media, Content Marketing strategies'
            ],
            [
                'category_name' => 'Business & Entrepreneurship',
                'category_icon' => 'business.png',
                'description' => 'Start and grow your business'
            ],
            [
                'category_name' => 'Cybersecurity',
                'category_icon' => 'cybersecurity.png',
                'description' => 'Learn to protect systems and data'
            ],
            [
                'category_name' => 'Cloud Computing',
                'category_icon' => 'cloud.png',
                'description' => 'AWS, Azure, Google Cloud platforms'
            ],
            [
                'category_name' => 'Languages',
                'category_icon' => 'languages.png',
                'description' => 'Learn English, French, Spanish, Arabic and more'
            ],
            [
            'category_name' => 'Health & Fitness',
            'category_icon' => 'health.png',
            'description' => 'Fitness, Nutrition and Healthy lifestyle'
            ],
            [
            'category_name' => 'Music',
            'category_icon' => 'music.png',
            'description' => 'Learn instruments, music theory and production'
            ],
            [
                'category_name' => 'Personal Development',
                'category_icon' => 'personal-dev.png',
                'description' => 'Leadership, Communication, Time Management'
            ]

        ];

        foreach ($categories as $category) {
    Category::updateOrCreate(
        ['category_name' => $category['category_name']],
        $category
    );
}
    }
}