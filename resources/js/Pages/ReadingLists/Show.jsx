import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Bookmark, ArrowLeft, Trash2, Library } from 'lucide-react';

export default function Show({ list }) {
    
    const removeBook = (bookId) => {
        if (confirm('Remove this book from your list?')) {
            router.delete(route('lists.remove_book', [list.id, bookId]), {
                preserveScroll: true
            });
        }
    };

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariant = {
        hidden: { opacity: 0, scale: 0.9, y: 30 },
        show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 400, damping: 30 } }
    };

    return (
        <AuthenticatedLayout
            header={
                <div className="flex justify-between items-center w-full">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg shadow-sm">
                            <Bookmark className="w-5 h-5 text-white" />
                        </div>
                        <h2 className="font-extrabold text-2xl tracking-tight text-gray-900 dark:text-white">{list.name}</h2>
                    </div>
                    <Link href={route('lists.index')} className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-semibold transition-colors">
                        <ArrowLeft className="w-4 h-4" /> Back to Lists
                    </Link>
                </div>
            }
        >
            <Head title={list.name} />

            <div className="py-12">
                <div className="max-w-5xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* Header Card */}
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-2xl p-6 mb-8 border border-gray-100 dark:border-gray-700 relative overflow-hidden"
                    >
                        <div className="absolute top-[-20%] right-[-10%] w-[40%] h-[140%] bg-emerald-400/10 rounded-full blur-[80px] pointer-events-none" />
                        <h1 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-2">{list.name}</h1>
                        <p className="text-lg text-gray-600 dark:text-gray-300">{list.description || 'No description provided.'}</p>
                        
                        {list.target_date && (
                            <div className="mt-4 inline-block bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 font-bold px-4 py-2 rounded-xl text-sm">
                                Target Date: {new Date(list.target_date).toLocaleDateString()}
                            </div>
                        )}
                    </motion.div>

                    {/* Books Grid */}
                    {list.books.length === 0 ? (
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="col-span-full text-center py-20 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-3xl border border-dashed border-gray-300 dark:border-gray-600"
                        >
                            <Library className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">This list is empty.</h3>
                            <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg mb-8">Add some books to get started.</p>
                            
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Link href={route('books.index')} className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all inline-block">
                                    Browse Books to Add
                                </Link>
                            </motion.div>
                        </motion.div>
                    ) : (
                        <motion.div 
                            variants={container}
                            initial="hidden"
                            animate="show"
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                        >
                            {list.books.map((book) => (
                                /* Animated Book Card */
                                <motion.div variants={itemVariant} key={book.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden transition-all duration-300 hover:shadow-xl group flex flex-col">
                                    {book.cover_image_url && (
                                        <div className="w-full h-48 overflow-hidden bg-gray-100 dark:bg-gray-900">
                                            <img src={book.cover_image_url} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                        </div>
                                    )}
                                    <div className="p-6 flex-grow">
                                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">{book.title}</h3>
                                        <p className="text-gray-600 dark:text-gray-400 font-medium mb-4">by {book.author}</p>
                                        <p className="text-sm text-gray-500 dark:text-gray-500 line-clamp-3">{book.description}</p>
                                    </div>
                                    <div className="bg-gray-50 dark:bg-gray-700/50 px-6 py-4 border-t border-gray-100 dark:border-gray-700 flex justify-between items-center">
                                        <Link href={route('books.show', book.id)} className="text-emerald-600 dark:text-emerald-400 hover:text-emerald-800 dark:hover:text-emerald-300 font-semibold text-sm transition-colors">
                                            View Details
                                        </Link>
                                        <button 
                                            onClick={() => removeBook(book.id)}
                                            className="text-red-500 hover:text-red-700 dark:hover:text-red-400 font-semibold text-sm transition-colors flex items-center gap-1"
                                        >
                                            <Trash2 className="w-4 h-4" /> Remove
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}

                </div>
            </div>
        </AuthenticatedLayout>
    );
}