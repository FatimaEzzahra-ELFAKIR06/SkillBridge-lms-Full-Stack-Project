<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Dashboard\InstructorDashboardController;

Route::get('/', function () {
    return view('welcome');
});
// Instructor Dashboard - TEST (no security for now)
// Route::get('/instructor/dashboard', [App\Http\Controllers\InstructorDashboardController::class, 'index'])->name('instructor.dashboard');
// Route::post('/instructor/courses', [App\Http\Controllers\InstructorDashboardController::class, 'store'])->name('instructor.store');
// Route::put('/instructor/courses/{id}', [App\Http\Controllers\InstructorDashboardController::class, 'update'])->name('instructor.update');
// Route::delete('/instructor/courses/{id}', [App\Http\Controllers\InstructorDashboardController::class, 'destroy'])->name('instructor.destroy');
Route::get('/instructor/dashboard', [App\Http\Controllers\Dashboard\InstructorDashboardController::class, 'index'])->name('instructor.dashboard');
Route::post('/instructor/courses', [App\Http\Controllers\Dashboard\InstructorDashboardController::class, 'store'])->name('instructor.store');
Route::put('/instructor/courses/{id}', [App\Http\Controllers\Dashboard\InstructorDashboardController::class, 'update'])->name('instructor.update');
Route::delete('/instructor/courses/{id}', [App\Http\Controllers\Dashboard\InstructorDashboardController::class, 'destroy'])->name('instructor.destroy');
