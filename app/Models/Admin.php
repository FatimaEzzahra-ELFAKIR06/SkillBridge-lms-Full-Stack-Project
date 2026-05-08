<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Laravel\Sanctum\HasApiTokens;

class Admin extends Model
{
     use HasApiTokens;

    protected $table = 'admins';
    protected $primaryKey = 'admin_id';
    public $timestamps = true;
    protected $hidden = ['password'];

    protected $fillable = [
        'full_name', 'email', 'password', 'phone_nb'
    ];
}
