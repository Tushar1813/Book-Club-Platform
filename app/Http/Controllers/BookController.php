<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Http;
use App\Models\Book;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BookController extends Controller
{
    // 1. Library Page with Live Search
    public function index(Request $request)
    {
        $query = Book::query();

        if ($request->has('search') && $request->search !== null) {
            $searchTerm = $request->search;
            $query->where('title', 'LIKE', "%{$searchTerm}%")
                  ->orWhere('author', 'LIKE', "%{$searchTerm}%");
        }

        return Inertia::render('Books/Index', [
            'books' => $query->latest()->get(),
            'filters' => $request->only('search')
        ]);
    }

    // 2. Discover Page (Real Books from Google Books API)
    public function discover(\Illuminate\Http\Request $request)
    {
        $genres = ['fiction', 'mystery', 'fantasy', 'history', 'technology', 'science', 'romance'];
        
        $searchTerm = $request->query('search');
        $selectedGenre = $request->query('genre');
        
        $isSearch = !empty($searchTerm);
        $isGenreSelect = !empty($selectedGenre) && in_array(strtolower($selectedGenre), $genres);
        
        if ($isSearch) {
            $queryParam = 'intitle:' . $searchTerm; // Google Books supports intitle:
            $cacheKey = 'google_books_search_' . md5($searchTerm);
            $genreTitle = 'Search: ' . $searchTerm;
        } elseif ($isGenreSelect) {
            $queryParam = 'subject:' . strtolower($selectedGenre);
            $cacheKey = 'google_books_' . strtolower($selectedGenre);
            $genreTitle = ucfirst($selectedGenre);
        } else {
            $randomGenre = $genres[array_rand($genres)];
            $queryParam = 'subject:' . $randomGenre;
            $cacheKey = 'google_books_' . $randomGenre;
            $genreTitle = ucfirst($randomGenre);
        }
        
        $apiBooks = [];
        $errorMessage = null;

        try {
            // Cache the Google Books API response for 5 minutes
            $apiBooks = \Illuminate\Support\Facades\Cache::remember($cacheKey, 300, function () use ($queryParam) {
                $response = \Illuminate\Support\Facades\Http::withoutVerifying()
                    ->timeout(15)
                    ->get('https://www.googleapis.com/books/v1/volumes', [
                        'q' => $queryParam,
                        'maxResults' => 12,
                        'orderBy' => 'relevance',
                        'key' => env('GOOGLE_BOOKS_API_KEY'),
                    ]);

                if ($response->successful()) {
                    return $response->json('items') ?? [];
                } 
                
                throw new \Exception("Google rejected the request. Status Code: " . $response->status());
            });

        } catch (\Exception $e) {
            $errorMessage = $e->getMessage();
        }

        return \Inertia\Inertia::render('Books/Discover', [
            'apiBooks' => $apiBooks,
            'genre' => $genreTitle,
            'errorMessage' => $errorMessage,
            'initialSearch' => $searchTerm
        ]);
    }
    

    // 3. Show Create Form
    public function create()
    {
        return Inertia::render('Books/Create');
    }

    // 4. Save New Book
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'description' => 'nullable|string',
            'image' => 'nullable|image|max:5120',
            'cover_image_url' => 'nullable|string|url',
        ]);

        $coverImageUrl = $request->input('cover_image_url');
        
        if ($request->hasFile('image')) {
            $imageName = time() . '_' . $request->file('image')->getClientOriginalName();
            $request->file('image')->move(public_path('uploads/books'), $imageName);
            $coverImageUrl = '/uploads/books/' . $imageName;
        }

        Book::create([
            'title' => $request->title,
            'author' => $request->author,
            'description' => $request->description,
            'cover_image_url' => $coverImageUrl
        ]);

        return redirect()->route('books.index')->with('success', 'Book added successfully!');
    }

    // 5. Show Single Book
    public function show(Book $book)
    {
        $book->load('reviews.user');
        $myLists = auth()->user()->readingLists;

        return Inertia::render('Books/Show', [
            'book' => $book,
            'myLists' => $myLists
        ]);
    }

    // 6. Show Edit Form (NEW!)
    public function edit(Book $book)
    {
        return Inertia::render('Books/Edit', [
            'book' => $book
        ]);
    }

    // 7. Update Book in Database (NEW!)
    public function update(Request $request, Book $book)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'author' => 'required|string|max:255',
            'description' => 'nullable|string',
            'cover_image_url' => 'nullable|url',
        ]);

        $book->update($request->all());

        return redirect()->route('books.show', $book->id)->with('success', 'Book updated successfully!');
    }

    // 8. Delete Book (NEW!)
    public function destroy(Book $book)
    {
        $book->delete();
        return redirect()->route('books.index')->with('success', 'Book deleted successfully!');
    }
}