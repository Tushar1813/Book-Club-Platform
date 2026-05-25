<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use App\Http\Controllers\BookController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\ReadingListController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard', [
        // 1. Gather live stats for the user
        'stats' => [
            'totalBooks' => \App\Models\Book::count(),
            'myLists' => auth()->user()->readingLists()->count(),
            'myReviews' => \App\Models\Review::where('user_id', auth()->id())->count(),
        ],
        // 2. Grab the 4 newest books added to the library
        'recentBooks' => \App\Models\Book::latest()->take(4)->get(),
    ]);
})->middleware(['auth', 'verified'])->name('dashboard');


Route::middleware(['auth', 'verified'])->group(function () {
    
    // --- BOOK CRUD ROUTES ---
    // 1. Show the library list
    Route::get('/books', [BookController::class, 'index'])->name('books.index');
    
    // 2. Show the React form to create a book
    Route::get('/books/create', [BookController::class, 'create'])->name('books.create');
    
    // 3. Save the new book to the database
    Route::post('/books', [BookController::class, 'store'])->name('books.store');

    // 4. Show the React form to edit an existing book (NEW)
    Route::get('/books/{book}/edit', [BookController::class, 'edit'])->name('books.edit');
    
    // 5. Update the book in the database (NEW)
    Route::put('/books/{book}', [BookController::class, 'update'])->name('books.update');
    
    // 6. Delete a book from the database (NEW)
    Route::delete('/books/{book}', [BookController::class, 'destroy'])->name('books.destroy');

    // 7. Show a single book (The {book} wildcard)
    Route::get('/books/{book}', [BookController::class, 'show'])->name('books.show');


    // --- REVIEWS ROUTE ---
    Route::post('/books/{book}/reviews', [ReviewController::class, 'store'])->name('reviews.store');


    // --- READING LIST ROUTES ---
    Route::get('/lists', [ReadingListController::class, 'index'])->name('lists.index');
    Route::post('/lists', [ReadingListController::class, 'store'])->name('lists.store');
    Route::post('/lists/{list}/add-book', [ReadingListController::class, 'addBook'])->name('lists.add_book');
    Route::get('/lists/{list}', [ReadingListController::class, 'show'])->name('lists.show');
    Route::delete('/lists/{list}/books/{book}', [ReadingListController::class, 'removeBook'])->name('lists.remove_book');


    // --- DISCOVER ROUTE ---
    Route::get('/discover', [BookController::class, 'discover'])->name('discover.index');

    // --- COMMUNITY / DISCUSSIONS ROUTE ---
    Route::get('/community', [\App\Http\Controllers\DiscussionController::class, 'index'])->name('community.index');
    Route::post('/community', [\App\Http\Controllers\DiscussionController::class, 'store'])->name('community.store');
});


Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';