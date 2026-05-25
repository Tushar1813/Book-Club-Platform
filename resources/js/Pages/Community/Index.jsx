import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Image as ImageIcon, Book, Send, Heart, MessageCircle, Share2, X, MoreHorizontal, Users } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'react-hot-toast';

// A sub-component for individual Instagram-style cards
const PostCard = ({ discussion }) => {
    const [liked, setLiked] = useState(false);
    const [showBigHeart, setShowBigHeart] = useState(false);
    const [showComments, setShowComments] = useState(false);
    const [commentText, setCommentText] = useState('');
    const [mockComments, setMockComments] = useState([]);

    const handleDoubleTap = () => {
        if (!liked) {
            setLiked(true);
            setShowBigHeart(true);
            setTimeout(() => setShowBigHeart(false), 800);
        }
    };

    const handleCommentSubmit = (e) => {
        e.preventDefault();
        if (commentText.trim()) {
            setMockComments([...mockComments, { id: Date.now(), user: 'You', text: commentText }]);
            setCommentText('');
        }
    };

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-gray-800 overflow-hidden shadow-sm hover:shadow-lg sm:rounded-2xl border border-gray-100 dark:border-gray-700 transition-shadow duration-300"
        >
            {/* Header: User Info */}
            <div className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-fuchsia-600 to-orange-500 flex items-center justify-center text-white font-bold shadow-md ring-2 ring-white dark:ring-gray-800">
                        {discussion.user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 dark:text-gray-100 leading-none">{discussion.user.name}</h4>
                        <span className="text-xs text-gray-500 font-medium">{new Date(discussion.created_at).toLocaleDateString()}</span>
                    </div>
                </div>
                <button className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                </button>
            </div>

            {/* Image (Edge to Edge) */}
            {discussion.image_url && (
                <div 
                    className="relative w-full bg-gray-900 flex items-center justify-center overflow-hidden cursor-pointer group"
                    onDoubleClick={handleDoubleTap}
                >
                    <img src={discussion.image_url} alt="Post attachment" className="w-full h-auto max-h-[600px] object-cover transition-transform duration-700 group-hover:scale-105" />
                    
                    {/* Animated Big Heart Overlay */}
                    <AnimatePresence>
                        {showBigHeart && (
                            <motion.div
                                initial={{ scale: 0.5, opacity: 0 }}
                                animate={{ scale: 1.5, opacity: 1 }}
                                exit={{ scale: 2, opacity: 0 }}
                                transition={{ duration: 0.4 }}
                                className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
                            >
                                <Heart className="w-32 h-32 text-white fill-white drop-shadow-2xl" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            )}

            {/* Action Bar */}
            <div className="p-4 pb-2 flex justify-between items-center">
                <div className="flex gap-4">
                    <motion.button 
                        whileTap={{ scale: 0.8 }} 
                        onClick={() => setLiked(!liked)}
                        className="focus:outline-none group"
                    >
                        <Heart className={`w-7 h-7 transition-all duration-300 ${liked ? 'text-red-500 fill-red-500 scale-110' : 'text-gray-800 dark:text-gray-200 group-hover:text-gray-500'}`} />
                    </motion.button>
                    <button 
                        className="focus:outline-none group"
                        onClick={() => setShowComments(!showComments)}
                    >
                        <MessageCircle className="w-7 h-7 text-gray-800 dark:text-gray-200 group-hover:text-gray-500 transition-colors" />
                    </button>
                    <button className="focus:outline-none group">
                        <Share2 className="w-7 h-7 text-gray-800 dark:text-gray-200 group-hover:text-gray-500 transition-colors" />
                    </button>
                </div>
            </div>

            {/* Likes count */}
            <div className="px-4 pb-2">
                <p className="font-bold text-sm text-gray-900 dark:text-gray-100">{liked ? '1 like' : 'Be the first to like this'}</p>
            </div>

            {/* Caption & Body */}
            <div className="px-4 pb-4">
                <p className="text-gray-900 dark:text-gray-200 text-sm leading-relaxed">
                    <span className="font-bold mr-2">{discussion.user.name}</span>
                    <span className="font-semibold">{discussion.title}</span> - {discussion.body}
                </p>

                {/* Mentioned Book Card */}
                {discussion.book && (
                    <motion.div whileHover={{ scale: 1.02 }} className="mt-4 flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-600 cursor-pointer">
                        {discussion.book.cover_image_url ? (
                            <img src={discussion.book.cover_image_url} className="w-10 h-14 object-cover rounded-md shadow-sm" alt={discussion.book.title} />
                        ) : (
                            <div className="w-10 h-14 bg-gray-200 dark:bg-gray-600 rounded-md flex items-center justify-center">
                                <Book className="w-5 h-5 text-gray-400 dark:text-gray-300" />
                            </div>
                        )}
                        <div>
                            <p className="text-[10px] text-indigo-500 dark:text-indigo-400 font-bold uppercase tracking-wider">Linked Book</p>
                            <h5 className="font-bold text-gray-900 dark:text-gray-100 text-sm leading-tight">{discussion.book.title}</h5>
                            <p className="text-xs text-gray-500 dark:text-gray-400">by {discussion.book.author}</p>
                        </div>
                    </motion.div>
                )}
            </div>

            {/* Interactive Comments Section */}
            <AnimatePresence>
                {showComments && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="border-t border-gray-100 dark:border-gray-700 overflow-hidden bg-gray-50/50 dark:bg-gray-800/50"
                    >
                        <div className="p-4 space-y-3 max-h-48 overflow-y-auto">
                            {mockComments.length === 0 ? (
                                <p className="text-sm text-gray-400 italic text-center py-2">No comments yet. Start the conversation!</p>
                            ) : (
                                mockComments.map((comment) => (
                                    <div key={comment.id} className="text-sm">
                                        <span className="font-bold text-gray-900 dark:text-gray-100 mr-2">{comment.user}</span>
                                        <span className="text-gray-700 dark:text-gray-300">{comment.text}</span>
                                    </div>
                                ))
                            )}
                        </div>
                        <form onSubmit={handleCommentSubmit} className="flex items-center p-3 border-t border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-800">
                            <input
                                type="text"
                                placeholder="Add a comment..."
                                value={commentText}
                                onChange={(e) => setCommentText(e.target.value)}
                                className="flex-1 bg-transparent border-0 focus:ring-0 text-sm dark:text-gray-100 placeholder-gray-400"
                            />
                            <button 
                                type="submit" 
                                disabled={!commentText.trim()}
                                className="text-indigo-600 font-bold text-sm px-2 disabled:opacity-50 hover:text-indigo-800 transition-colors"
                            >
                                Post
                            </button>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default function Community({ auth, discussions, books }) {
    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
        body: '',
        image: null,
        book_id: '',
    });

    const [previewUrl, setPreviewUrl] = useState(null);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setData('image', file);
        if (file) {
            setPreviewUrl(URL.createObjectURL(file));
        } else {
            setPreviewUrl(null);
        }
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('community.store'), {
            onSuccess: () => {
                reset();
                setPreviewUrl(null);
                toast.success('Post shared successfully!');
            },
            onError: () => toast.error('Could not share post. Please check the fields.'),
        });
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-gradient-to-br from-orange-500 to-pink-600 rounded-xl shadow-lg shadow-orange-200 dark:shadow-none">
                        <Users className="w-6 h-6 text-white" />
                    </div>
                    <h2 className="font-extrabold text-3xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-pink-600 dark:from-orange-400 dark:to-pink-400">
                        Community Hub
                    </h2>
                </div>
            }
        >
            <Head title="Community" />

            {/* Decorative background */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-[-1]">
                <div className="absolute top-[10%] left-[-10%] w-[50%] h-[50%] bg-fuchsia-400/10 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] right-[-10%] w-[50%] h-[50%] bg-orange-400/10 rounded-full blur-[120px]" />
            </div>

            <div className="py-8 min-h-screen">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    
                    {/* 2-Column Layout */}
                    <div className="flex flex-col lg:flex-row gap-8 items-start">
                        
                        {/* LEFT COLUMN: Feed */}
                        <div className="w-full lg:w-2/3 order-2 lg:order-1 space-y-8">
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2 mb-2">
                                <MessageSquare className="text-fuchsia-500 w-6 h-6" /> Recent Discussions
                            </h3>
                            
                            {discussions.length === 0 ? (
                                <div className="text-center py-24 bg-white/40 dark:bg-gray-800/40 backdrop-blur-md rounded-3xl border border-dashed border-gray-300 dark:border-gray-600">
                                    <MessageSquare className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">It's quiet here.</h3>
                                    <p className="text-gray-500 dark:text-gray-400 mt-2 text-lg">Be the first to share a post or a photo with the community!</p>
                                </div>
                            ) : (
                                <div className="space-y-6">
                                    {discussions.map((discussion) => (
                                        <PostCard key={discussion.id} discussion={discussion} />
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* RIGHT COLUMN: Sticky Sidebar Form */}
                        <div className="w-full lg:w-1/3 order-1 lg:order-2 lg:sticky lg:top-24">
                            <motion.div 
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-xl overflow-hidden shadow-xl shadow-fuchsia-100 dark:shadow-none rounded-3xl border border-white/50 dark:border-gray-700 p-6"
                            >
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Create a Post</h3>
                                <form onSubmit={submit} className="space-y-5">
                                    <div>
                                        <input
                                            type="text"
                                            placeholder="Catchy Title..."
                                            value={data.title}
                                            onChange={e => setData('title', e.target.value)}
                                            className="w-full rounded-xl bg-gray-50/50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-700 shadow-inner focus:border-fuchsia-500 focus:ring-fuchsia-500 font-semibold text-gray-900 dark:text-gray-100"
                                        />
                                        {errors.title && <div className="text-red-500 text-sm mt-1">{errors.title}</div>}
                                    </div>
                                    
                                    <div>
                                        <textarea
                                            placeholder="What's on your mind? Share your thoughts on a book..."
                                            value={data.body}
                                            onChange={e => setData('body', e.target.value)}
                                            rows="4"
                                            className="w-full rounded-xl bg-gray-50/50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-700 shadow-inner focus:border-fuchsia-500 focus:ring-fuchsia-500 resize-none text-gray-900 dark:text-gray-100 text-sm"
                                        />
                                        {errors.body && <div className="text-red-500 text-sm mt-1">{errors.body}</div>}
                                    </div>

                                    {/* Image Preview */}
                                    {previewUrl && (
                                        <div className="relative w-full rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm">
                                            <img src={previewUrl} alt="Preview" className="w-full h-auto object-cover max-h-48" />
                                            <button 
                                                type="button" 
                                                onClick={() => { setData('image', null); setPreviewUrl(null); }}
                                                className="absolute top-2 right-2 bg-black/60 hover:bg-black text-white rounded-full p-1.5 transition-colors backdrop-blur-sm"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    )}

                                    <div className="space-y-3">
                                        <label className="flex items-center justify-center gap-2 w-full border-2 border-dashed border-gray-300 dark:border-gray-600 p-3 rounded-xl cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-sm text-gray-600 dark:text-gray-300 font-medium">
                                            <ImageIcon className="w-5 h-5 text-gray-400 dark:text-gray-400" />
                                            {data.image ? 'Photo Attached' : 'Attach a Photo'}
                                            <input
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageChange}
                                                className="hidden"
                                            />
                                        </label>
                                        {errors.image && <div className="text-red-500 text-sm mt-1">{errors.image}</div>}
                                        
                                        <div className="relative w-full">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                                <Book className="h-5 w-5 text-gray-400" />
                                            </div>
                                            <select
                                                value={data.book_id}
                                                onChange={e => setData('book_id', e.target.value)}
                                                className="w-full pl-10 rounded-xl bg-gray-50/50 dark:bg-gray-900/50 border-gray-200 dark:border-gray-700 shadow-inner focus:border-fuchsia-500 focus:ring-fuchsia-500 text-sm text-gray-900 dark:text-gray-100"
                                            >
                                                <option value="">Link a related book (optional)...</option>
                                                {books.map(book => (
                                                    <option key={book.id} value={book.id}>{book.title}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>

                                    <div className="pt-4">
                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-fuchsia-600 to-orange-500 hover:from-fuchsia-700 hover:to-orange-600 text-white font-bold py-3 px-8 rounded-xl shadow-lg transition-all disabled:opacity-50"
                                        >
                                            <Send className="w-4 h-4" /> Share Post
                                        </button>
                                    </div>
                                </form>
                            </motion.div>
                        </div>
                    </div>

                </div>
            </div>
        </AuthenticatedLayout>
    );
}
