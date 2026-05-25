import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import { Image as ImageIcon, X } from 'lucide-react';
import { toast } from 'react-hot-toast';

export default function Create({ auth }) {
    // This handles all our form state automatically!
    const { data, setData, post, processing, errors } = useForm({
        title: '',
        author: '',
        description: '',
        image: null,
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
        post(route('books.store'), {
            onError: () => toast.error('Failed to add book. Please check the fields.'),
        }); 
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Add a New Book</h2>}
        >
            <Head title="Add Book" />

            <div className="py-12">
                <div className="max-w-3xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 border-t-4 border-indigo-500">
                        
                        <form onSubmit={submit} className="space-y-6">
                            {/* Title */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Book Title</label>
                                <input
                                    type="text"
                                    value={data.title}
                                    onChange={e => setData('title', e.target.value)}
                                    placeholder="e.g. The Great Gatsby"
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                {errors.title && <div className="text-red-500 text-sm mt-1">{errors.title}</div>}
                            </div>

                            {/* Author */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Author</label>
                                <input
                                    type="text"
                                    value={data.author}
                                    onChange={e => setData('author', e.target.value)}
                                    placeholder="e.g. F. Scott Fitzgerald"
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                                {errors.author && <div className="text-red-500 text-sm mt-1">{errors.author}</div>}
                            </div>

                            {/* Cover Image Upload */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Book Cover Thumbnail</label>
                                
                                {previewUrl && (
                                    <div className="relative w-32 h-48 mb-3 rounded-md overflow-hidden shadow-sm border border-gray-200">
                                        <img src={previewUrl} alt="Cover Preview" className="w-full h-full object-cover" />
                                        <button 
                                            type="button" 
                                            onClick={() => { setData('image', null); setPreviewUrl(null); }}
                                            className="absolute top-1 right-1 bg-black/50 hover:bg-black/70 text-white rounded-full p-1 transition-colors"
                                        >
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                )}

                                <label className="flex items-center justify-center gap-2 w-full md:w-1/2 border-2 border-dashed border-gray-300 p-3 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors text-sm text-gray-600 font-medium">
                                    <ImageIcon className="w-5 h-5 text-gray-400" />
                                    {data.image ? 'Cover Selected' : 'Upload Cover Image'}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                </label>
                                {errors.image && <div className="text-red-500 text-sm mt-1">{errors.image}</div>}
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1">Description (Optional)</label>
                                <textarea
                                    value={data.description}
                                    onChange={e => setData('description', e.target.value)}
                                    rows="4"
                                    placeholder="What is this book about?"
                                    className="block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                ></textarea>
                            </div>

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={processing}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-md shadow-sm disabled:opacity-50 w-full md:w-auto transition-colors"
                            >
                                Save Book to Library
                            </button>
                        </form>

                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}