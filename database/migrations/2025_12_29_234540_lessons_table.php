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
    Schema::create('lessons', function (Blueprint $table) {

        $table->id('lesson_id');

        $table->string('lesson_title', 200);

        $table->enum('type', ['pdf', 'text', 'video']);

        $table->text('text_content')->nullable();
        $table->string('pdf_url')->nullable();
        $table->string('video_url')->nullable();

        // relationships
        $table->unsignedBigInteger('section_id');
        $table->unsignedBigInteger('course_id');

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
    public function down(): void
{
    Schema::dropIfExists('lessons');
}
};
