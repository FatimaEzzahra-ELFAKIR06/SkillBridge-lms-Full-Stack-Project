<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
    Schema::create('students', function (Blueprint $table) {
        $table->id('student_id');
        $table->string('full_name', 200);
        $table->string('email')->unique();
        $table->string('password');
        $table->string('phone_nb', 20)->nullable();
        $table->integer('total_courses')->default(0);
        $table->string('avatar')->nullable();
        $table->text('bio')->nullable();
        $table->timestamps();
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
