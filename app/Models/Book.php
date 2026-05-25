<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    use HasFactory;

    // --- ADD THIS LINE ---
    protected $fillable = [
        'title', 
        'author', 
        'description', 
        'isbn', 
        'cover_image_url'
    ];
    // ---------------------

    // (Keep your relationship methods down here)
    public function reviews() { return $this->hasMany(Review::class); }
    public function readingLists() { return $this->belongsToMany(ReadingList::class); }
    public function discussions() { return $this->hasMany(Discussion::class); }
}