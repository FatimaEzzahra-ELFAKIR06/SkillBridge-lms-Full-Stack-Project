<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Lesson extends Model
{
    protected $table = 'lessons';
    protected $primaryKey = 'lesson_id';
    public $incrementing = true;
    protected $keyType = 'int';
    public $timestamps = true;

    protected $fillable = [
    'course_id',
    'section_id',
    'lesson_title',
    'type',
    'text_content',
    'pdf_url',
    'video_url'
];


    /**
     * A lesson belongs to a course
     */
    public function course(): BelongsTo
    {
        return $this->belongsTo(Course::class, 'course_id', 'course_id');
    }

    /**
     * A lesson has many sections
     */
   public function section()
{
    return $this->belongsTo(Section::class, 'section_id', 'section_id');
}

}