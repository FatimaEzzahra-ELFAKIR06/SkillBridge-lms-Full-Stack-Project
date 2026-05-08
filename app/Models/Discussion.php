<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Discussion extends Model
{
    protected $primaryKey = 'discussion_id';

    protected $fillable = [
    'course_id',
    'section_id',
    'user_id',
    'user_type',
    'content'
];


   public function course(){
    return $this->belongsTo(Course::class, 'course_id');}

   public function section(){
       return $this->belongsTo(Section::class, 'section_id');}
   
   public function student(){
       return $this->belongsTo(Student::class, 'user_id', 'student_id');}

}
