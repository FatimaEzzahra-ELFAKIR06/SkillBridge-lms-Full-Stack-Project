<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class QuizAttempt extends Model
{
    protected $primaryKey = 'attempt_id';

protected $fillable = [
    'quiz_id',
    'student_id',
    'score',
    'passed',
    'attempt_number'
];

public function quiz()
{
    return $this->belongsTo(Quiz::class, 'quiz_id', 'quiz_id');
}
}
