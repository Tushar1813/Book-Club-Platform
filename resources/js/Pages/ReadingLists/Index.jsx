import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { Bookmark, Plus } from 'lucide-react';

export default function Index({ auth, lists }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        name: '',
        description: '',
        target_date: '',
    });

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariant = {
        hidden: { opacity: 0, scale: 0.95, y: 20 },
        show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('lists.store'), {
            onSuccess: () => reset(),
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg shadow-emerald-200 dark:shadow-none">
                        <Bookmark className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="font-extrabold text-3xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400">
                        My Reading Lists
                    </h2>
                </div>
            }
        >
            <Head title="Reading Lists" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8 space-y-6">
                    
                    {/* Create List Form */}
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm sm:rounded-2xl p-6 border border-gray-100 dark:border-gray-700"
                    >
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Create a New List</h3>
                        <form onSubmit={submit} className="flex flex-col md:flex-row gap-4 items-start">
                            <div className="flex-1 w-full">
                                <input
                                    type="text"
                                    placeholder="List Name (e.g., Summer Reading)"
                                    value={data.name}
                                    onChange={e => setData('name', e.target.value)}
                                    className="w-full rounded-xl bg-gray-50/50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-700 shadow-inner focus:border-emerald-500 focus:ring-emerald-500 dark:text-gray-100"
                                />
                                {errors.name && <div className="text-red-500 text-sm mt-1">{errors.name}</div>}
                            </div>
                            <div className="flex-1 w-full">
                                <input
                                    type="text"
                                    placeholder="Description (Optional)"
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                    className="w-full rounded-xl bg-gray-50/50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-700 shadow-inner focus:border-emerald-500 focus:ring-emerald-500 dark:text-gray-100"
                                />
                            </div>
                            <div className="flex-1 w-full">
                                <input
                                    type="date"
                                    value={data.target_date}
                                    onChange={e => setData('target_date', e.target.value)}
                                    className="w-full rounded-xl bg-gray-50/50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-700 shadow-inner focus:border-emerald-500 focus:ring-emerald-500 text-gray-700 dark:text-gray-300"
                                    title="Target Completion Date"
                                />
                            </div>
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                type="submit"
                                disabled={processing}
                                className="w-full md:w-auto bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg flex items-center justify-center gap-2"
                            >
                                <Plus className="w-5 h-5" /> Create
                            </motion.button>
                        </form>
                    </motion.div>

                    {/* Show Existing Lists */}
                    {lists.length === 0 ? (
                        <motion.div 
                            initial={{ opacity: 0 }} 
                            animate={{ opacity: 1 }} 
                            className="text-center py-20 bg-white/50 dark:bg-gray-800/50 backdrop-blur-md rounded-3xl border border-dashed border-gray-300 dark:border-gray-600"
                        >
                            <Bookmark className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                            <p className="text-xl font-bold text-gray-900 dark:text-white">You haven't created any reading lists yet.</p>
                        </motion.div>
                    ) : (
                        <motion.div 
                            variants={container}
                            initial="hidden"
                            animate="show"
                            className="grid grid-cols-1 md:grid-cols-2 gap-6"
                        >
                            {lists.map((list) => (
                                <motion.div variants={itemVariant} key={list.id} className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm hover:shadow-xl sm:rounded-2xl p-6 border-l-4 border-emerald-500 dark:border-gray-700 transition-all duration-300">
                                    <Link href={route('lists.show', list.id)} className="group block">
                                       <h4 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-300 flex items-center justify-between">
                                            <span>{list.name} &rarr;</span>
                                            {list.target_date && (
                                                <span className="text-xs font-semibold bg-orange-100 text-orange-700 px-3 py-1 rounded-full whitespace-nowrap">
                                                    Goal: {new Date(list.target_date).toLocaleDateString()}
                                                </span>
                                            )}
                                        </h4>
                                    </Link>
                                    <p className="text-gray-600 dark:text-gray-400 mb-4 mt-2">{list.description}</p>
                                    
                                    <h5 className="font-semibold text-xs text-gray-500 dark:text-gray-500 uppercase tracking-wider mb-2">Books in this list:</h5>
                                    {list.books.length === 0 ? (
                                        <p className="text-sm text-gray-400 italic">No books added yet.</p>
                                    ) : (
                                        <ul className="list-disc list-inside text-gray-700 dark:text-gray-300 text-sm space-y-1">
                                            {list.books.slice(0, 3).map(book => (
                                                <li key={book.id} className="truncate">{book.title}</li>
                                            ))}
                                            {list.books.length > 3 && (
                                                <li className="list-none text-emerald-600 dark:text-emerald-400 font-semibold text-xs mt-2">+ {list.books.length - 3} more</li>
                                            )}
                                        </ul>
                                    )}
                                </motion.div>
                            ))}
                        </motion.div>
                    )}

                </div>
            </div>
        </AuthenticatedLayout>
    );
}