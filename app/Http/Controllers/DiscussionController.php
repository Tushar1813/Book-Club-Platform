<?php

namespace App\Http\Controllers;

use App\Models\Discussion;
use App\Models\Book;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DiscussionController extends Controller
{
    public function index()
    {
        $discussions = Discussion::with(['user' => fn($q) => $q->withTrashed(), 'book'])->latest()->get();
        $books = Book::all(); // For the dropdown when creating a post

        return Inertia::render('Community/Index', [
            'discussions' => $discussions,
            'books' => $books
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'body' => 'required|string',
            'image' => 'nullable|image|max:5120', // Accept an image file, up to 5MB
            'book_id' => 'nullable|exists:books,id'
        ]);

        $imageUrl = null;
        if ($request->hasFile('image')) {
            $imageName = time() . '_' . $request->file('image')->getClientOriginalName();
            $request->file('image')->move(public_path('uploads/community'), $imageName);
            $imageUrl = '/uploads/community/' . $imageName;
        }

        auth()->user()->discussions()->create([
            'title' => $request->title,
            'body' => $request->body,
            'image_url' => $imageUrl,
            'book_id' => $request->book_id
        ]);

        return back()->with('success', 'Post created successfully!');
    }
}
