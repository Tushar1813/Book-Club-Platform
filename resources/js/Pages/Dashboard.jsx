import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Code, Briefcase, Mail, BookOpen, List, Star } from 'lucide-react';

export default function Dashboard({ stats, recentBooks }) {
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } }
    };

    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            {/* Decorative Background Elements */}
            <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-indigo-500/10 blur-[120px]" />
                <div className="absolute top-[20%] -right-[10%] w-[40%] h-[60%] rounded-full bg-purple-500/10 blur-[120px]" />
                <div className="absolute -bottom-[20%] left-[20%] w-[60%] h-[50%] rounded-full bg-pink-500/10 blur-[120px]" />
            </div>

            <div className="py-12">
                <motion.div 
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-12"
                >
                    {/* Animated Hero Section */}
                    <motion.div variants={item} className="relative overflow-hidden rounded-3xl bg-white/40 dark:bg-gray-800/40 backdrop-blur-xl border border-white/20 dark:border-gray-700/30 shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 z-0" />
                        <div className="relative z-10 p-10 sm:p-14">
                            <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 mb-4 tracking-tight">
                                Welcome back!
                            </h1>
                            <p className="text-xl text-gray-700 dark:text-gray-300 mb-8 max-w-2xl leading-relaxed">
                                Your personal reading sanctuary. Track your journey, join vibrant discussions, and uncover your next favorite story.
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link href={route('books.index')} className="group relative px-8 py-3 bg-indigo-600 text-white font-bold rounded-full overflow-hidden shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transition-all">
                                    <span className="relative z-10 flex items-center gap-2">
                                        <BookOpen size={18} /> Browse Library
                                    </span>
                                    <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-indigo-500 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </Link>
                                <Link href={route('lists.index')} className="px-8 py-3 bg-white/50 dark:bg-gray-900/50 text-indigo-600 dark:text-indigo-400 font-bold rounded-full border border-indigo-200 dark:border-indigo-800/50 backdrop-blur-md hover:bg-white/80 dark:hover:bg-gray-800 transition-all flex items-center gap-2">
                                    <List size={18} /> My Lists
                                </Link>
                            </div>
                        </div>
                    </motion.div>

                    {/* Live Stats Grid */}
                    <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {/* Stat Card 1 */}
                        <div className="group relative bg-white/60 dark:bg-gray-800/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-white/20 dark:border-gray-700/50 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><BookOpen size={64} className="text-indigo-600" /></div>
                            <p className="text-sm font-semibold text-indigo-500 dark:text-indigo-400 uppercase tracking-widest mb-1">Library Size</p>
                            <p className="text-4xl font-black text-gray-900 dark:text-white">{stats.totalBooks} <span className="text-lg font-medium text-gray-500">Books</span></p>
                        </div>
                        {/* Stat Card 2 */}
                        <div className="group relative bg-white/60 dark:bg-gray-800/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-white/20 dark:border-gray-700/50 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><List size={64} className="text-purple-600" /></div>
                            <p className="text-sm font-semibold text-purple-500 dark:text-purple-400 uppercase tracking-widest mb-1">My Reading Lists</p>
                            <p className="text-4xl font-black text-gray-900 dark:text-white">{stats.myLists} <span className="text-lg font-medium text-gray-500">Lists</span></p>
                        </div>
                        {/* Stat Card 3 */}
                        <div className="group relative bg-white/60 dark:bg-gray-800/60 backdrop-blur-md p-6 rounded-2xl shadow-sm border border-white/20 dark:border-gray-700/50 hover:-translate-y-2 hover:shadow-xl transition-all duration-300 overflow-hidden">
                            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity"><Star size={64} className="text-pink-600" /></div>
                            <p className="text-sm font-semibold text-pink-500 dark:text-pink-400 uppercase tracking-widest mb-1">My Reviews</p>
                            <p className="text-4xl font-black text-gray-900 dark:text-white">{stats.myReviews} <span className="text-lg font-medium text-gray-500">Reviews</span></p>
                        </div>
                    </motion.div>

                    {/* Recently Added Books */}
                    <motion.div variants={item}>
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white">Recently Added</h3>
                            <Link href={route('books.index')} className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline flex items-center gap-1">
                                View All <span aria-hidden="true">&rarr;</span>
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {recentBooks.length === 0 ? (
                                <div className="col-span-full bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-2xl p-8 text-center border border-white/20 dark:border-gray-700/50">
                                    <p className="text-gray-500 dark:text-gray-400">No books added yet.</p>
                                </div>
                            ) : (
                                recentBooks.map((book) => (
                                    <Link 
                                        key={book.id} 
                                        href={route('books.show', book.id)} 
                                        className="group relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 p-6 flex flex-col h-full border border-white/40 dark:border-gray-700/50 overflow-hidden"
                                    >
                                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <h4 className="font-bold text-xl text-gray-900 dark:text-white mb-2 line-clamp-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-indigo-600 group-hover:to-purple-600 transition-all">{book.title}</h4>
                                        <p className="text-gray-500 dark:text-gray-400 text-sm mb-6 line-clamp-1 font-medium">by {book.author}</p>
                                        <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700/50 flex justify-between items-center">
                                            <span className="text-indigo-600 dark:text-indigo-400 text-sm font-bold group-hover:translate-x-2 transition-transform duration-300 flex items-center gap-1">
                                                Explore <span aria-hidden="true">&rarr;</span>
                                            </span>
                                        </div>
                                    </Link>
                                ))
                            )}
                        </div>
                    </motion.div>

                    {/* Connect with Developer Section */}
                    <motion.div variants={item} className="mt-16 bg-gradient-to-br from-gray-900 to-gray-800 rounded-3xl p-10 text-center relative overflow-hidden shadow-2xl border border-gray-700/50">
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                        <div className="absolute -top-[50%] -left-[10%] w-[50%] h-[200%] bg-gradient-to-r from-indigo-500/20 to-transparent rotate-12 pointer-events-none blur-3xl"></div>
                        
                        <div className="relative z-10">
                            <h3 className="text-3xl font-extrabold text-white mb-3">Connect with the Developer</h3>
                            <p className="text-gray-400 max-w-lg mx-auto mb-8 text-lg">
                                Have feedback, suggestions, or just want to say hi? I'd love to connect with you!
                            </p>
                            
                            <div className="flex flex-wrap justify-center gap-6">
                                <a 
                                    href="https://github.com/Tushar1813" 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="group flex items-center gap-3 px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl backdrop-blur-md transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] border border-white/5"
                                >
                                    <Code className="group-hover:rotate-12 transition-transform" />
                                    <span className="font-semibold tracking-wide">GitHub</span>
                                </a>
                                <a 
                                    href="https://www.linkedin.com/in/tushar-thakur-364622297/" 
                                    target="_blank" 
                                    rel="noreferrer"
                                    className="group flex items-center gap-3 px-6 py-3 bg-[#0A66C2]/20 hover:bg-[#0A66C2]/40 text-white rounded-xl backdrop-blur-md transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(10,102,194,0.4)] border border-[#0A66C2]/30"
                                >
                                    <Briefcase className="group-hover:rotate-12 transition-transform" />
                                    <span className="font-semibold tracking-wide">LinkedIn</span>
                                </a>
                                <a 
                                    href="mailto:tusharrisu2003@gmail.com" 
                                    className="group flex items-center gap-3 px-6 py-3 bg-pink-500/20 hover:bg-pink-500/40 text-white rounded-xl backdrop-blur-md transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(236,72,153,0.4)] border border-pink-500/30"
                                >
                                    <Mail className="group-hover:-rotate-12 transition-transform" />
                                    <span className="font-semibold tracking-wide">Email Me</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </AuthenticatedLayout>
    );
}