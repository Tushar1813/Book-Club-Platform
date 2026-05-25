import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Edit, Trash2, BookmarkPlus, Star, MessageSquare, BookOpen } from 'lucide-react';

export default function Show({ auth, book, myLists }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        rating: 5,
        body: '',
    });

    const [selectedList, setSelectedList] = useState('');

    const submitReview = (e) => {
        e.preventDefault();
        post(route('reviews.store', book.id), { onSuccess: () => reset() });
    };

    const deleteBook = () => {
        if (confirm('Are you sure you want to delete this book? This cannot be undone.')) {
            router.delete(route('books.destroy', book.id));
        }
    };

    const addToList = (e) => {
        e.preventDefault();
        if (!selectedList) return alert('Please select a list first!');
        
        router.post(route('lists.add_book', selectedList), {
            book_id: book.id
        }, { preserveScroll: true });
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
    };

    return (
        <AuthenticatedLayout
            header={
                <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex justify-between items-center"
                >
                    <h2 className="font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-fuchsia-600 dark:from-indigo-400 dark:to-fuchsia-400 leading-tight flex items-center gap-2">
                        <BookOpen className="w-6 h-6 text-indigo-600 dark:text-indigo-400" /> Book Details
                    </h2>
                    <Link href={route('books.index')} className="flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 font-medium transition-colors bg-indigo-50 dark:bg-indigo-900/30 px-4 py-2 rounded-full">
                        <ArrowLeft className="w-4 h-4 mr-2" /> Back to Library
                    </Link>
                </motion.div>
            }
        >
            <Head title={book.title} />

            <div className="py-12">
                <motion.div 
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="max-w-4xl mx-auto sm:px-6 lg:px-8 space-y-8"
                >
                    
                    {/* Hero Details Card */}
                    <motion.div 
                        variants={itemVariants} 
                        className="bg-white dark:bg-gray-800 overflow-hidden shadow-2xl shadow-indigo-100/50 dark:shadow-none sm:rounded-3xl border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row relative"
                    >
                        {/* Decorative glow */}
                        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-fuchsia-400/20 dark:bg-fuchsia-900/20 rounded-full blur-[80px] pointer-events-none"></div>

                        {/* Cover Image Side */}
                        <div className="md:w-1/3 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 p-8 flex items-center justify-center border-r border-gray-100 dark:border-gray-700 relative z-10">
                            {book.cover_image_url ? (
                                <motion.img 
                                    initial={{ scale: 0.8, rotate: -5, opacity: 0 }}
                                    animate={{ scale: 1, rotate: -2, opacity: 1 }}
                                    transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
                                    whileHover={{ scale: 1.05, rotate: 0 }}
                                    src={book.cover_image_url} 
                                    alt={book.title} 
                                    className="w-48 h-auto shadow-2xl rounded-lg cursor-pointer transition-transform duration-300" 
                                />
                            ) : (
                                <motion.div 
                                    initial={{ scale: 0.8, rotate: -5, opacity: 0 }}
                                    animate={{ scale: 1, rotate: -2, opacity: 1 }}
                                    className="w-48 h-64 bg-white dark:bg-gray-700 shadow-xl rounded-lg flex flex-col items-center justify-center text-gray-300 dark:text-gray-500 border border-gray-200 dark:border-gray-600"
                                >
                                    <BookOpen className="w-12 h-12 mb-2 opacity-50" />
                                    <span className="font-semibold uppercase tracking-widest text-sm opacity-50">No Cover</span>
                                </motion.div>
                            )}
                        </div>

                        {/* Content Side */}
                        <div className="p-8 md:w-2/3 flex flex-col justify-between relative z-10">
                            <div>
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <motion.h1 
                                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                                            className="text-4xl font-extrabold text-gray-900 dark:text-white leading-tight"
                                        >
                                            {book.title}
                                        </motion.h1>
                                        <motion.p 
                                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                                            className="text-xl text-indigo-600 dark:text-indigo-400 mt-2 font-bold"
                                        >
                                            By {book.author}
                                        </motion.p>
                                    </div>
                                    <div className="flex gap-2">
                                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                            <Link 
                                                href={route('books.edit', book.id)} 
                                                className="flex items-center justify-center w-10 h-10 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-600 dark:text-gray-300 rounded-full transition-colors shadow-sm"
                                                title="Edit Book"
                                            >
                                                <Edit className="w-4 h-4" />
                                            </Link>
                                        </motion.div>
                                        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                                            <button 
                                                onClick={deleteBook}
                                                className="flex items-center justify-center w-10 h-10 bg-red-50 dark:bg-red-900/30 hover:bg-red-100 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 rounded-full transition-colors shadow-sm"
                                                title="Delete Book"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </motion.div>
                                    </div>
                                </div>
                                <motion.div 
                                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                                    className="prose prose-indigo dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 mt-6 pt-6 border-t border-gray-100 dark:border-gray-700"
                                >
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2 flex items-center gap-2">
                                        <BookOpen className="w-5 h-5 text-indigo-400" /> Synopsis
                                    </h3>
                                    <p className="whitespace-pre-wrap leading-relaxed text-[15px]">{book.description || 'No description provided.'}</p>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        
                        {/* Left Column (Forms) */}
                        <div className="md:col-span-1 space-y-8">
                            
                            {/* Save to Reading List Card */}
                            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 shadow-xl shadow-indigo-100/30 dark:shadow-none sm:rounded-3xl p-6 border border-gray-100 dark:border-gray-700 relative overflow-hidden">
                                <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl"></div>
                                <h3 className="text-lg font-extrabold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <BookmarkPlus className="w-5 h-5 text-indigo-500" /> Save to List
                                </h3>
                                {myLists.length === 0 ? (
                                    <p className="text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-xl">You don't have any lists yet. <Link href={route('lists.index')} className="text-indigo-600 dark:text-indigo-400 hover:underline font-bold">Create one.</Link></p>
                                ) : (
                                    <form onSubmit={addToList} className="flex flex-col gap-4 relative z-10">
                                        <select 
                                            value={selectedList}
                                            onChange={e => setSelectedList(e.target.value)}
                                            className="rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-inner focus:border-indigo-500 focus:ring-indigo-500 w-full"
                                        >
                                            <option value="">-- Choose a list --</option>
                                            {myLists.map(list => (
                                                <option key={list.id} value={list.id}>{list.name}</option>
                                            ))}
                                        </select>
                                        <motion.button 
                                            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                                            type="submit" 
                                            className="w-full bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-bold py-3 px-4 rounded-xl shadow-md transition-all"
                                        >
                                            Add to List
                                        </motion.button>
                                    </form>
                                )}
                            </motion.div>

                            {/* Write a Review Form */}
                            <motion.div variants={itemVariants} className="bg-white dark:bg-gray-800 shadow-xl shadow-purple-100/30 dark:shadow-none sm:rounded-3xl p-6 border border-gray-100 dark:border-gray-700">
                                <h3 className="text-lg font-extrabold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                                    <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" /> Rate & Review
                                </h3>
                                <form onSubmit={submitReview} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Rating</label>
                                        <select 
                                            value={data.rating}
                                            onChange={e => setData('rating', e.target.value)}
                                            className="block w-full rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-inner focus:border-indigo-500 focus:ring-indigo-500"
                                        >
                                            <option value="5">⭐⭐⭐⭐⭐ - Masterpiece</option>
                                            <option value="4">⭐⭐⭐⭐ - Great Read</option>
                                            <option value="3">⭐⭐⭐ - It was Okay</option>
                                            <option value="2">⭐⭐ - Disappointing</option>
                                            <option value="1">⭐ - Didn't Finish</option>
                                        </select>
                                    </div>
                                    
                                    <div>
                                        <label className="block text-sm font-bold text-gray-700 dark:text-gray-300 mb-2">Your Thoughts</label>
                                        <textarea
                                            value={data.body}
                                            onChange={e => setData('body', e.target.value)}
                                            rows="4"
                                            className="block w-full rounded-xl border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 shadow-inner focus:border-indigo-500 focus:ring-indigo-500 resize-none"
                                            placeholder="What did you think of the book?"
                                        ></textarea>
                                        {errors.body && <div className="text-red-500 text-sm mt-1">{errors.body}</div>}
                                    </div>

                                    <motion.button
                                        whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                                        type="submit"
                                        disabled={processing}
                                        className="w-full bg-gray-900 dark:bg-gray-700 hover:bg-black dark:hover:bg-gray-600 text-white font-bold py-3 px-4 rounded-xl disabled:opacity-50 transition-all shadow-md"
                                    >
                                        Submit Review
                                    </motion.button>
                                </form>
                            </motion.div>
                        </div>

                        {/* Right Column (Reviews) */}
                        <motion.div variants={itemVariants} className="md:col-span-2 bg-white dark:bg-gray-800 shadow-xl shadow-gray-100/50 dark:shadow-none sm:rounded-3xl p-6 md:p-8 border border-gray-100 dark:border-gray-700">
                            <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
                                <MessageSquare className="w-6 h-6 text-indigo-500" /> Community Reviews
                                <span className="bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 text-sm py-1 px-3 rounded-full">{book.reviews?.length || 0}</span>
                            </h3>
                            
                            {book.reviews && book.reviews.length === 0 ? (
                                <motion.div 
                                    initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-16 bg-gray-50 dark:bg-gray-900/50 rounded-2xl border border-dashed border-gray-200 dark:border-gray-700"
                                >
                                    <MessageSquare className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                                    <h4 className="text-xl font-bold text-gray-900 dark:text-white">No reviews yet</h4>
                                    <p className="text-gray-500 dark:text-gray-400 mt-2">Be the first to share your thoughts!</p>
                                </motion.div>
                            ) : (
                                <div className="space-y-6">
                                    {book.reviews && book.reviews.map((review, i) => (
                                        <motion.div 
                                            initial={{ opacity: 0, x: 20 }}
                                            whileInView={{ opacity: 1, x: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                            key={review.id} 
                                            className="bg-gray-50 dark:bg-gray-900/50 rounded-3xl p-6 border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
                                        >
                                            <div className="flex justify-between items-start mb-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white text-lg font-bold shadow-inner">
                                                        {review.user.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <span className="font-bold text-gray-900 dark:text-white block text-lg">{review.user.name}</span>
                                                        <span className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Verified Reader</span>
                                                    </div>
                                                </div>
                                                <div className="flex bg-white dark:bg-gray-800 px-4 py-2 rounded-full shadow-sm border border-gray-200 dark:border-gray-700 items-center gap-1.5">
                                                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                                    <span className="text-sm font-extrabold text-gray-900 dark:text-white">{review.rating}.0</span>
                                                </div>
                                            </div>
                                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-[15px]">{review.body}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </motion.div>

                    </div>
                </motion.div>
            </div>
        </AuthenticatedLayout>
    );
}