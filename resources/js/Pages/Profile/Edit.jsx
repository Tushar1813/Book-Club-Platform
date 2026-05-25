import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, usePage } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { Book, MessageSquare, Grid, Bookmark } from 'lucide-react';
import { useState } from 'react';

export default function Edit({ mustVerifyEmail, status, discussionsCount = 0, booksCount = 0, userPosts = [], userBooks = [] }) {
    const user = usePage().props.auth.user;
    const [activeTab, setActiveTab] = useState('posts');

    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Profile
                </h2>
            }
        >
            <Head title="Profile" />

            <div className="py-12 bg-gray-50 dark:bg-gray-900 min-h-screen">
                <div className="mx-auto max-w-5xl space-y-8 sm:px-6 lg:px-8">
                    
                    {/* Instagram-style Profile Header */}
                    <div className="bg-white dark:bg-gray-800 p-6 md:p-10 shadow-sm sm:rounded-2xl border border-gray-100 dark:border-gray-700 flex flex-col md:flex-row items-center md:items-start gap-8">
                        <div className="w-32 h-32 md:w-40 md:h-40 flex-shrink-0 rounded-full border-4 border-gray-50 dark:border-gray-800 overflow-hidden shadow-lg bg-gradient-to-tr from-fuchsia-600 to-orange-500 flex items-center justify-center">
                            {user.avatar ? (
                                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                            ) : (
                                <span className="text-5xl font-bold text-white">{user.name.charAt(0).toUpperCase()}</span>
                            )}
                        </div>
                        
                        <div className="flex-1 text-center md:text-left flex flex-col justify-center pt-2">
                            <h3 className="text-3xl font-light text-gray-900 dark:text-white mb-6">{user.name}</h3>
                            
                            <div className="flex justify-center md:justify-start gap-8 md:gap-12 text-gray-800 dark:text-gray-200">
                                <div className="text-center">
                                    <span className="font-bold text-xl block">{discussionsCount}</span>
                                    <span className="text-sm text-gray-500">posts</span>
                                </div>
                                <div className="text-center">
                                    <span className="font-bold text-xl block">{booksCount}</span>
                                    <span className="text-sm text-gray-500">books added</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Feed Tabs */}
                    <div className="border-t border-gray-200 dark:border-gray-700">
                        <div className="flex justify-center gap-12">
                            <button 
                                onClick={() => setActiveTab('posts')}
                                className={`flex items-center gap-2 py-4 text-sm font-semibold uppercase tracking-widest transition-colors ${activeTab === 'posts' ? 'text-gray-900 dark:text-white border-t border-gray-900 dark:border-white -mt-[1px]' : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-300'}`}
                            >
                                <Grid className="w-4 h-4" /> Posts
                            </button>
                            <button 
                                onClick={() => setActiveTab('books')}
                                className={`flex items-center gap-2 py-4 text-sm font-semibold uppercase tracking-widest transition-colors ${activeTab === 'books' ? 'text-gray-900 dark:text-white border-t border-gray-900 dark:border-white -mt-[1px]' : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-300'}`}
                            >
                                <Bookmark className="w-4 h-4" /> Books
                            </button>
                            <button 
                                onClick={() => setActiveTab('settings')}
                                className={`flex items-center gap-2 py-4 text-sm font-semibold uppercase tracking-widest transition-colors ${activeTab === 'settings' ? 'text-gray-900 dark:text-white border-t border-gray-900 dark:border-white -mt-[1px]' : 'text-gray-500 hover:text-gray-900 dark:hover:text-gray-300'}`}
                            >
                                Settings
                            </button>
                        </div>
                    </div>

                    {/* Feed Grid */}
                    {activeTab === 'posts' && (
                        <div className="grid grid-cols-3 gap-1 md:gap-4">
                            {userPosts.length === 0 ? (
                                <div className="col-span-3 text-center py-12 text-gray-500">No posts yet</div>
                            ) : userPosts.map(post => (
                                <div key={post.id} className="aspect-square bg-gray-100 dark:bg-gray-800 group relative overflow-hidden cursor-pointer">
                                    {post.image_url ? (
                                        <img src={post.image_url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    ) : (
                                        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                                            <MessageSquare className="w-8 h-8 text-gray-400 mb-2" />
                                            <p className="text-xs font-bold text-gray-600 line-clamp-2">{post.title}</p>
                                        </div>
                                    )}
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white p-4 text-center">
                                        <p className="font-semibold text-sm line-clamp-2">{post.title}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'books' && (
                        <div className="grid grid-cols-3 gap-1 md:gap-4">
                            {userBooks.length === 0 ? (
                                <div className="col-span-3 text-center py-12 text-gray-500">No books added yet</div>
                            ) : userBooks.map(book => (
                                <div key={book.id} className="aspect-square bg-gray-100 dark:bg-gray-800 group relative overflow-hidden cursor-pointer">
                                    {book.cover_image_url ? (
                                        <img src={book.cover_image_url} alt={book.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                    ) : (
                                        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
                                            <Book className="w-8 h-8 text-gray-400 mb-2" />
                                            <p className="text-xs font-bold text-gray-600 dark:text-gray-300 line-clamp-2">{book.title}</p>
                                        </div>
                                    )}
                                    {book.cover_image_url && (
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white p-4 text-center">
                                            <p className="font-semibold text-sm line-clamp-2">{book.title}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === 'settings' && (
                        <div className="space-y-6">
                            <div className="bg-white p-4 shadow sm:rounded-lg sm:p-8 dark:bg-gray-800">
                                <UpdateProfileInformationForm
                                    mustVerifyEmail={mustVerifyEmail}
                                    status={status}
                                    className="max-w-xl"
                                />
                            </div>

                            <div className="bg-white p-4 shadow sm:rounded-lg sm:p-8 dark:bg-gray-800">
                                <UpdatePasswordForm className="max-w-xl" />
                            </div>

                            <div className="bg-white p-4 shadow sm:rounded-lg sm:p-8 dark:bg-gray-800">
                                <DeleteUserForm className="max-w-xl" />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
