<?php

namespace App\Models;
use App\Models\Answer;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;


class Question extends Model
{
    protected $primaryKey = 'question_id';

protected $fillable = ['quiz_id', 'question_text', 'question_type'];

public function quiz()
{
    return $this->belongsTo(Quiz::class, 'quiz_id', 'quiz_id');
}

public function answers()
{
    return $this->hasMany(Answer::class, 'question_id', 'question_id');
}
}
