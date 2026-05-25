<?php

namespace App\Http\Controllers;

use App\Models\Book;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function store(Request $request, Book $book)
    {
        // 1. Validate the input
        $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'body' => 'required|string|max:1000',
        ]);

        // 2. Create the review and attach it to the book AND the logged-in user
        $book->reviews()->create([
            'user_id' => auth()->id(), // Gets the ID of the currently logged-in user
            'rating' => $request->rating,
            'body' => $request->body,
        ]);

        // 3. Send the user right back to the same book page
        return back()->with('success', 'Review added!');
    }
}