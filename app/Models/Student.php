<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class Student extends Model
{
    use HasApiTokens;

    protected $table = 'students';
    protected $primaryKey = 'student_id';
    protected $hidden = ['password'];
    public $timestamps = true;

    protected $fillable = [
        'full_name', 'email', 'password', 'phone_nb', 'total_courses', 'avatar', 'bio'
    ];

        public function enrollments(){
        return $this->hasMany(Enrollment::class, 'student_id', 'student_id');
    }

    public function courses(){
        return $this->belongsToMany(
            Course::class,
            'enrollments',
            'student_id',
            'course_id'
        );
    }
}
