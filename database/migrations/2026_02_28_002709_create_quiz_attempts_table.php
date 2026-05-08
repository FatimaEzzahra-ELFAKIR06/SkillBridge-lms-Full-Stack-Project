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
    Schema::create('quiz_attempts', function (Blueprint $table) {

        $table->id('attempt_id');

        $table->unsignedBigInteger('quiz_id');
        $table->unsignedBigInteger('student_id');

        $table->integer('score');
        $table->boolean('passed');

        $table->integer('attempt_number');

        $table->timestamps();

        $table->foreign('quiz_id')
              ->references('quiz_id')
              ->on('quizzes')
              ->onDelete('cascade');

        $table->foreign('student_id')
              ->references('student_id')
              ->on('students')
              ->onDelete('cascade');
    });
}

public function down(): void
{
    Schema::dropIfExists('quiz_attempts');
}
};
