<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Section extends Model
{
    protected $table = 'sections';
    protected $primaryKey = 'section_id';
    public $incrementing = true;
    protected $keyType = 'int';
    public $timestamps = true;

    protected $fillable = [
        'section_title',
        'course_id'
    ];

  
    public function lessons(): HasMany
    {
        return $this->hasMany(Lesson::class, 'section_id', 'section_id');
    }
    public function course(){
    return $this->belongsTo(\App\Models\Course::class, 'course_id', 'course_id');}
    public function quiz()
{
    return $this->hasOne(\App\Models\Quiz::class, 'section_id', 'section_id');
}
}
