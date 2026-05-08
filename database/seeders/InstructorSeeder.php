<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Instructor;
use Illuminate\Support\Facades\Hash;

class InstructorSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    

public function run(): void
{
    Instructor::create([
        'full_name' => 'Sarah Benali',
        'email' => 'sarah.benali@teacher.com',
        'password' => Hash::make('SARAH2000'),
        'phone_nb' => '0654321876',
        'expertise' => 'Web Design',
        'avatar' => 'avatar2.jpg',
        'rating' => 4.5,
        'bio' => 'Experienced UX instructor',
    ]);
}

}
