import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { BookOpen, RefreshCw, PlusCircle, AlertCircle, Search, Share2, ExternalLink } from 'lucide-react';
import { useState } from 'react';

export default function Discover({ apiBooks, genre, errorMessage, initialSearch }) {
    const [searchQuery, setSearchQuery] = useState(initialSearch || '');

    const handleSearch = (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;
        router.get(route('discover.index'), { search: searchQuery }, { preserveState: true, preserveScroll: true });
    };

    const handleShare = async (bookData) => {
        const url = bookData.infoLink || bookData.previewLink;
        if (!url) return alert('No shareable link found for this book.');
        
        const shareData = {
            title: bookData.title || 'Awesome Book',
            text: `Check out this book I found: ${bookData.title}`,
            url: url,
        };

        try {
            if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(url);
                alert("Link copied to clipboard!");
            }
        } catch (err) {
            console.error('Error sharing:', err);
        }
    };

    const saveToLibrary = (apiBook) => {
        const bookData = apiBook?.volumeInfo || {};
        const safeTitle = bookData?.title ? bookData.title.substring(0, 200) : 'Unknown Title';
        const safeAuthor = bookData?.authors ? bookData.authors[0].substring(0, 200) : 'Unknown Author';
        const safeDescription = bookData?.description ? bookData.description.substring(0, 500) : 'No description available.';
        let safeImage = bookData?.imageLinks?.thumbnail ? bookData.imageLinks.thumbnail.replace('http:', 'https:').substring(0, 250) : null;

        router.post(route('books.store'), {
            title: safeTitle,
            author: safeAuthor,
            description: safeDescription,
            cover_image_url: safeImage,
        }, {
            onSuccess: () => alert(`✅ "${safeTitle}" added to Library!`),
            onError: (errors) => alert("❌ Error saving: " + JSON.stringify(errors))
        });
    };

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariant = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
    };

    const safeBooks = Array.isArray(apiBooks) ? apiBooks : [];

    return (
        <AuthenticatedLayout 
            header={
                <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-gradient-to-br from-indigo-500 to-fuchsia-600 rounded-xl shadow-lg shadow-indigo-200 dark:shadow-none">
                        <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="font-extrabold text-3xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-fuchsia-600 dark:from-indigo-400 dark:to-fuchsia-400">
                        Discover
                    </h2>
                </div>
            }
        >
            <Head title="Discover Real Books" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-10">
                    
                    {/* HERO SECTION */}
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95, y: -20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: "easeOut" }}
                        className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 rounded-3xl shadow-2xl p-8 md:p-10 text-white flex flex-col items-center text-center"
                    >
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                        
                        <div className="relative z-10 w-full max-w-2xl mx-auto space-y-6">
                            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight flex items-center justify-center gap-3">
                                <BookOpen className="w-10 h-10" /> Explore Real Books
                            </h1>
                            <p className="text-lg md:text-xl font-medium opacity-90">
                                Fetching the best <span className="font-bold underline decoration-wavy decoration-fuchsia-300 underline-offset-4">{genre}</span> books from Google.
                            </p>

                            {/* SEARCH BAR & BUTTONS */}
                            <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 w-full mt-6">
                                <div className="relative flex-grow">
                                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                        <Search className="h-5 w-5 text-gray-400" />
                                    </div>
                                    <input 
                                        type="text" 
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search by book name..."
                                        className="block w-full pl-11 pr-4 py-3.5 bg-white text-gray-900 rounded-full border-0 focus:ring-4 focus:ring-fuchsia-300 shadow-lg placeholder-gray-400 transition-all font-medium"
                                    />
                                </div>
                                <motion.button 
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    type="submit"
                                    className="bg-gray-900 hover:bg-black text-white font-bold py-3.5 px-8 rounded-full shadow-lg transition-colors flex-shrink-0"
                                >
                                    Search
                                </motion.button>
                            </form>
                            
                            <div className="pt-4 flex flex-col items-center">
                                <Link 
                                    href={route('discover.index')}
                                    data={{ t: Date.now() }}
                                    preserveScroll
                                    className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-semibold py-2.5 px-6 rounded-full shadow-lg border border-white/30 transition-all text-sm mb-4"
                                >
                                    <RefreshCw className="w-4 h-4" /> I'm feeling lucky (Random Genre)
                                </Link>
                                
                                {/* GENRE PILLS */}
                                <div className="flex flex-wrap justify-center gap-2 mt-2">
                                    {['Fiction', 'Mystery', 'Fantasy', 'History', 'Technology', 'Science', 'Romance'].map(g => {
                                        const isActive = !initialSearch && genre.toLowerCase() === g.toLowerCase();
                                        return (
                                            <Link 
                                                key={g} 
                                                href={route('discover.index')}
                                                data={{ genre: g.toLowerCase() }}
                                                preserveScroll
                                                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors shadow-sm border border-white/20 ${isActive ? 'bg-white text-indigo-700 shadow-md scale-105' : 'bg-white/10 hover:bg-white/20 text-white'}`}
                                            >
                                                {g}
                                            </Link>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* ERROR STATE */}
                    {errorMessage && (
                        <motion.div 
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="bg-red-50 border-l-4 border-red-500 text-red-700 p-5 rounded-lg shadow-sm flex items-start gap-3"
                        >
                            <AlertCircle className="w-6 h-6 shrink-0 mt-0.5 text-red-500" />
                            <div>
                                <p className="font-bold text-red-800">Backend Connection Error</p>
                                <p className="mt-1">{errorMessage}</p>
                            </div>
                        </motion.div>
                    )}

                    {/* BOOK GRID */}
                    <motion.div 
                        variants={container}
                        initial="hidden"
                        animate="show"
                        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8"
                    >
                        {safeBooks.map((item, index) => {
                            const book = item?.volumeInfo || {};
                            const cover = book?.imageLinks?.thumbnail?.replace('http:', 'https:');
                            const title = book?.title || 'Unknown Title';
                            const authors = book?.authors ? book.authors.join(', ') : 'Unknown Author';
                            const description = book?.description || 'No summary available.';
                            const previewLink = book?.previewLink;
                            
                            return (
                                <motion.div 
                                    variants={itemVariant}
                                    whileHover={{ y: -8, transition: { duration: 0.2 } }}
                                    key={item.id || index} 
                                    className="group bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl shadow-sm hover:shadow-2xl flex flex-col h-[520px] border border-gray-100/80 dark:border-gray-700/80 overflow-hidden transition-all duration-300"
                                >
                                    <div className="flex p-6 border-b border-gray-100/50 dark:border-gray-700/50 bg-gradient-to-b from-gray-50/50 dark:from-gray-700/50 to-transparent">
                                        <div className="w-28 h-40 flex-shrink-0 bg-gray-200 dark:bg-gray-900 rounded-lg shadow-md overflow-hidden relative">
                                            {cover ? (
                                                <img src={cover} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" alt={title} />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-gray-400 bg-gray-100 dark:bg-gray-800">
                                                    <BookOpen className="w-8 h-8 opacity-50" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="ml-5 flex flex-col justify-center">
                                            <h4 className="font-bold text-xl text-gray-900 dark:text-white leading-tight line-clamp-3 mb-2">{title}</h4>
                                            <p className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold">by {authors}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="p-6 flex-grow overflow-hidden relative">
                                        <div className="absolute inset-0 p-6 overflow-y-auto">
                                            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">{description}</p>
                                        </div>
                                        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-white dark:from-gray-800 to-transparent pointer-events-none"></div>
                                    </div>
                                    
                                    <div className="p-5 bg-white dark:bg-gray-800 border-t border-gray-50 dark:border-gray-700 flex flex-col gap-3">
                                        <div className="flex gap-2">
                                            {previewLink && (
                                                <motion.a
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                    href={previewLink}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="flex-1 flex items-center justify-center gap-2 bg-indigo-50 dark:bg-indigo-900/30 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-400 font-semibold py-2.5 px-3 rounded-xl transition-colors text-sm"
                                                >
                                                    <ExternalLink className="w-4 h-4" /> Read
                                                </motion.a>
                                            )}
                                            <motion.button 
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={() => handleShare(book)}
                                                className="flex-1 flex items-center justify-center gap-2 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 font-semibold py-2.5 px-3 rounded-xl transition-colors text-sm border border-gray-200 dark:border-gray-600"
                                            >
                                                <Share2 className="w-4 h-4" /> Share
                                            </motion.button>
                                        </div>
                                        
                                        <motion.button 
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => saveToLibrary(item)} 
                                            className="w-full flex items-center justify-center gap-2 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-700 dark:hover:bg-indigo-600 text-white font-semibold py-2.5 px-4 rounded-xl shadow-md transition-colors"
                                        >
                                            <PlusCircle className="w-5 h-5" /> Save to My Library
                                        </motion.button>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}