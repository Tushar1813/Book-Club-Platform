<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ReadingList extends Model
{
    use HasFactory;

    // The VIP list for mass assignment
    protected $fillable = ['user_id', 'name', 'description', 'is_public', 'target_date'];

    // A list belongs to the user who created it
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // A list has many books (Many-to-Many)
    public function books()
    {
        return $this->belongsToMany(Book::class);
    }
}