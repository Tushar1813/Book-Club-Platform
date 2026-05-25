<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Review extends Model
{
    use HasFactory;

    // --- 1. ADD THE VIP LIST ---
    protected $fillable = [
        'user_id', 
        'book_id', 
        'rating', 
        'body'
    ];

    // --- 2. ADD THE RELATIONSHIPS ---
    // This tells Laravel: "Every review belongs to one specific user"
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    // This tells Laravel: "Every review belongs to one specific book"
    public function book()
    {
        return $this->belongsTo(Book::class);
    }
}