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
    Schema::create('quizzes', function (Blueprint $table) {

    $table->id('quiz_id');

    $table->string('title');

  
    $table->enum('type', ['section', 'final']);


    $table->unsignedBigInteger('course_id')->nullable();
    $table->unsignedBigInteger('section_id')->nullable();


    $table->integer('passing_score')->default(70);
    $table->integer('max_attempts')->default(3);

    $table->timestamps();

    $table->foreign('course_id')
          ->references('course_id')
          ->on('courses')
          ->onDelete('cascade');

    $table->foreign('section_id')
          ->references('section_id')
          ->on('sections')
          ->onDelete('cascade');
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
