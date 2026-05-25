import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { Library, PlusCircle, Book, ChevronRight, Search, LayoutGrid, List as ListIcon, Star } from 'lucide-react';
import { useState, useMemo } from 'react';

export default function Index({ auth, books }) {
    const [searchQuery, setSearchQuery] = useState('');
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'

    // Filter books based on search query
    const filteredBooks = useMemo(() => {
        if (!searchQuery) return books;
        return books.filter(book => 
            book.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
            book.author.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [books, searchQuery]);
    
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.05 }
        }
    };

    const itemVariant = {
        hidden: { opacity: 0, y: 15 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 400, damping: 30 } }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl shadow-lg shadow-blue-200 dark:shadow-none">
                            <Library className="w-6 h-6 text-white" />
                        </div>
                        <h2 className="font-extrabold text-3xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                            My Library
                        </h2>
                    </div>
                </div>
            }
        >
            <Head title="Library" />

            {/* Decorative background blur */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-[-1]">
                <div className="absolute top-[-10%] right-[-5%] w-[40%] h-[40%] bg-indigo-400/10 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-purple-400/10 rounded-full blur-[120px]" />
            </div>

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    
                    {/* Top Action Bar */}
                    <div className="flex flex-col md:flex-row justify-between items-center bg-white/70 dark:bg-gray-800/70 backdrop-blur-xl p-4 sm:p-6 rounded-3xl shadow-sm border border-white/40 dark:border-gray-700/50 gap-4">
                        
                        {/* Search Bar */}
                        <div className="relative w-full md:w-96 group">
                            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-indigo-500 transition-colors">
                                <Search className="w-5 h-5" />
                            </div>
                            <input
                                type="text"
                                placeholder="Search by title or author..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-11 pr-4 py-3 bg-gray-50/50 dark:bg-gray-900/50 border-0 ring-1 ring-gray-200 dark:ring-gray-700 focus:ring-2 focus:ring-indigo-500 rounded-2xl text-gray-900 dark:text-gray-100 placeholder-gray-400 transition-shadow shadow-inner"
                            />
                        </div>

                        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                            {/* View Toggles */}
                            <div className="flex bg-gray-100/80 dark:bg-gray-900/80 p-1 rounded-xl shadow-inner">
                                <button
                                    onClick={() => setViewMode('grid')}
                                    className={`p-2 rounded-lg transition-all duration-300 ${viewMode === 'grid' ? 'bg-white dark:bg-gray-700 text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                    aria-label="Grid view"
                                >
                                    <LayoutGrid className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={() => setViewMode('list')}
                                    className={`p-2 rounded-lg transition-all duration-300 ${viewMode === 'list' ? 'bg-white dark:bg-gray-700 text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                    aria-label="List view"
                                >
                                    <ListIcon className="w-5 h-5" />
                                </button>
                            </div>

                            {/* Add New Book Button */}
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Link 
                                    href={route('books.create')} 
                                    className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-2xl shadow-lg shadow-indigo-200 dark:shadow-none transition-all"
                                >
                                    <PlusCircle className="w-5 h-5" /> <span className="hidden sm:inline">Add Book</span>
                                </Link>
                            </motion.div>
                        </div>
                    </div>

                    {/* Books Display */}
                    {filteredBooks.length === 0 ? (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-24 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-3xl border border-dashed border-gray-300 dark:border-gray-600"
                        >
                            <Book className="w-20 h-20 text-gray-300 dark:text-gray-600 mx-auto mb-6" />
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                                {searchQuery ? "No books found matching your search." : "Your library is empty"}
                            </h3>
                            <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">
                                {searchQuery ? "Try a different keyword." : "Go to the Discover page to find some great reads!"}
                            </p>
                            {!searchQuery && (
                                <Link href={route('discover.index')} className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-indigo-50 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400 font-bold rounded-xl hover:bg-indigo-100 transition-colors">
                                    Start Discovering <ChevronRight className="w-5 h-5" />
                                </Link>
                            )}
                        </motion.div>
                    ) : (
                        <AnimatePresence mode="wait">
                            <motion.div 
                                key={viewMode}
                                variants={container}
                                initial="hidden"
                                animate="show"
                                exit={{ opacity: 0, y: -10 }}
                                className={viewMode === 'grid' 
                                    ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6" 
                                    : "flex flex-col gap-4"
                                }
                            >
                                {filteredBooks.map((book) => ( 
                                    <motion.div 
                                        variants={itemVariant}
                                        key={book.id} 
                                        className={`group relative bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-2xl border border-gray-100 dark:border-gray-700 overflow-hidden transition-all duration-300 ${viewMode === 'list' ? 'flex flex-row h-40' : 'flex flex-col'}`}
                                    >
                                        <Link href={route('books.show', book.id)} className="absolute inset-0 z-10 focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded-2xl">
                                            <span className="sr-only">View {book.title}</span>
                                        </Link>
                                        
                                        {/* Cover Image Area */}
                                        <div className={`relative overflow-hidden ${viewMode === 'list' ? 'w-28 sm:w-32 h-full shrink-0' : 'w-full h-56'}`}>
                                            {book.cover_image_url ? (
                                                <img src={book.cover_image_url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt={book.title} />
                                            ) : (
                                                <div className="w-full h-full flex flex-col items-center justify-center text-gray-400 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800">
                                                    <Book className="w-10 h-10 opacity-30 mb-2" />
                                                </div>
                                            )}
                                            
                                            {/* Sliding Overlay (Grid mode only) */}
                                            {viewMode === 'grid' && (
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 translate-y-4 group-hover:translate-y-0">
                                                    <p className="text-white font-semibold text-sm flex items-center gap-1">
                                                        Read more <ChevronRight className="w-4 h-4" />
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                        
                                        {/* Info Area */}
                                        <div className={`flex flex-col justify-between p-4 ${viewMode === 'list' ? 'w-full' : 'flex-grow'}`}>
                                            <div>
                                                <h4 className={`font-bold text-gray-900 dark:text-white leading-tight group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors ${viewMode === 'list' ? 'text-xl mb-1' : 'text-base mb-1 line-clamp-2'}`}>
                                                    {book.title}
                                                </h4>
                                                <p className="text-gray-500 dark:text-gray-400 text-sm font-medium line-clamp-1">by {book.author}</p>
                                            </div>
                                            
                                            {viewMode === 'list' && (
                                                <div className="hidden sm:block mt-2 text-sm text-gray-500 line-clamp-2">
                                                    {book.description || "No description available for this book."}
                                                </div>
                                            )}
                                            
                                            <div className="mt-4 flex items-center justify-between">
                                                {/* Rating placeholder for visuals */}
                                                <div className="flex items-center text-yellow-400 gap-0.5">
                                                    <Star className="w-4 h-4 fill-current" />
                                                    <Star className="w-4 h-4 fill-current" />
                                                    <Star className="w-4 h-4 fill-current" />
                                                    <Star className="w-4 h-4 fill-current" />
                                                    <Star className="w-4 h-4 text-gray-300 dark:text-gray-600" />
                                                </div>
                                                
                                                {viewMode === 'list' && (
                                                    <span className="text-indigo-600 dark:text-indigo-400 font-semibold text-sm group-hover:translate-x-1 transition-transform flex items-center">
                                                        Details <ChevronRight className="w-4 h-4 ml-1" />
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </AnimatePresence>
                    )}

                </div>
            </div>
        </AuthenticatedLayout>
    );
}