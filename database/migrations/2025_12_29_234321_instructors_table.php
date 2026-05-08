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
        Schema::create('instructors', function (Blueprint $table) {
        $table->id('instructor_id');
        $table->string('full_name', 400);
        $table->string('email')->unique();
        $table->string('password');
        $table->string('phone_nb', 20)->nullable();
        $table->string('expertise', 200)->nullable();
        $table->string('avatar')->nullable();
        $table->decimal('rating', 3, 2)->default(0);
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
