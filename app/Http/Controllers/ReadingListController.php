<?php

namespace App\Http\Controllers;

use App\Models\ReadingList;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReadingListController extends Controller
{
    // Show all reading lists for the logged-in user
    public function index()
    {
        $lists = auth()->user()->readingLists()->with('books')->get();

        return Inertia::render('ReadingLists/Index', [
            'lists' => $lists
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'target_date' => 'nullable|date',
        ]);

        auth()->user()->readingLists()->create([
            'name' => $request->name,
            'description' => $request->description,
            'target_date' => $request->target_date,
            'is_public' => true,
        ]);

        return back()->with('success', 'Reading list created!');
    }

    public function addBook(Request $request, ReadingList $list)
    {
        $request->validate([
            'book_id' => 'required|exists:books,id'
        ]);

        // "syncWithoutDetaching" prevents adding the exact same book to the list twice
        $list->books()->syncWithoutDetaching([$request->book_id]);

        return back()->with('success', 'Book added to list!');
    }

    // Show a specific list and its books
    public function show(ReadingList $list)
    {
        // Security: Only the owner can view their list
        if ($list->user_id !== auth()->id()) {
            abort(403, 'Unauthorized action.');
        }

        $list->load('books'); // Fetch the books attached to this list

        return Inertia::render('ReadingLists/Show', [
            'list' => $list
        ]);
    }

    // Remove a book from the list
    public function removeBook(ReadingList $list, $bookId)
    {
        if ($list->user_id !== auth()->id()) {
            abort(403);
        }

        // 'detach' is the opposite of syncWithoutDetaching
        $list->books()->detach($bookId);

        return back()->with('success', 'Book removed from your list!');
    }
}