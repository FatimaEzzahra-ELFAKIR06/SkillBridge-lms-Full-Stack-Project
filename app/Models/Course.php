<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Course extends Model
{
    protected $table = 'courses';
    protected $primaryKey = 'course_id';

    public function instructor()
    {
        return $this->belongsTo(Instructor::class, 'instructor_id', 'instructor_id');
    }

    /**
     * A course belongs to a category
     */
    public function category(): BelongsTo
    {
        return $this->belongsTo(Category::class, 'category_id', 'category_id');
    }

    /**
     * A course has many lessons
     */
    public function lessons(): HasMany
    {
        return $this->hasMany(Lesson::class, 'course_id', 'course_id');
    }

    /**
     * A course has many sections
     */
    public function sections(): HasMany
    {
        return $this->hasMany(Section::class, 'course_id', 'course_id');
    }
    public function enrollments(){
    return $this->hasMany(Enrollment::class, 'course_id');}

    public function students(){
    return $this->belongsToMany(
        Student::class,
        'enrollments',
        'course_id',
        'student_id'
    );}


}
