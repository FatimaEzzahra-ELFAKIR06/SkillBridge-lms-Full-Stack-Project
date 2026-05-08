<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Quiz extends Model
{
    protected $table = 'quizzes';

    // IMPORTANT
    protected $primaryKey = 'quiz_id';

    public $incrementing = true;

    protected $keyType = 'int';

    protected $fillable = [
        'title',
        'type',
        'course_id',
        'section_id',
        'passing_score',
        'max_attempts'
    ];

    public function questions()
    {
        return $this->hasMany(Question::class, 'quiz_id', 'quiz_id');
    }


public function attempts()
{
    return $this->hasMany(QuizAttempt::class, 'quiz_id', 'quiz_id');
}
}
