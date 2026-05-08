<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class Instructor extends Model
{
    use HasApiTokens;
    
    protected $table = 'instructors';
    protected $hidden = ['password'];
    protected $primaryKey = 'instructor_id';
    public $timestamps = true;

    protected $fillable = [
        'full_name',
        'email',
        'password',
        'phone_nb',
        'expertise',
        'avatar',
        'rating',
        'bio'
    ];

    public function courses()
    {
        return $this->hasMany(Course::class, 'instructor_id', 'instructor_id');
    }
}
