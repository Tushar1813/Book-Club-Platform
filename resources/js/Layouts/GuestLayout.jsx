import ApplicationLogo from '@/Components/ApplicationLogo';
import { Link, usePage } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { Toaster, toast } from 'react-hot-toast';

export default function GuestLayout({ children }) {
    const { flash } = usePage().props;

    useEffect(() => {
        if (flash?.success) {
            toast.success(flash.success);
        }
        if (flash?.error) {
            toast.error(flash.error);
        }
    }, [flash]);

    return (
        <div className="flex min-h-screen bg-gray-50 dark:bg-gray-900 font-sans text-gray-900 antialiased">
            <Toaster position="bottom-right" toastOptions={{ className: 'dark:bg-gray-800 dark:text-white' }} />
            
            {/* Left Side: Beautiful Hero / Gradient */}
            <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-indigo-900">
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-700 to-indigo-900 opacity-90 z-10" />
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')] bg-cover bg-center mix-blend-overlay z-0" />
                
                <div className="relative z-20 flex flex-col justify-center px-12 lg:px-24 h-full text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <Link href="/">
                            <ApplicationLogo className="h-16 w-auto fill-current text-white mb-12 drop-shadow-lg hover:scale-105 transition-transform" />
                        </Link>
                        <h1 className="text-5xl font-extrabold tracking-tight mb-6 leading-tight">
                            Your next great read <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-300 to-indigo-300">awaits you.</span>
                        </h1>
                        <p className="text-lg text-indigo-100/90 font-medium max-w-md leading-relaxed">
                            Join our community to track your reading, discover curated lists, and share your thoughts with fellow book lovers.
                        </p>
                    </motion.div>
                    
                    {/* Decorative Elements */}
                    <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-indigo-900/50 to-transparent pointer-events-none" />
                </div>
            </div>

            {/* Right Side: The Form */}
            <div className="flex w-full lg:w-1/2 flex-col items-center justify-center p-8 sm:p-12 lg:p-24 bg-white dark:bg-gray-900 relative">
                {/* Mobile Logo */}
                <div className="lg:hidden absolute top-8 left-8">
                    <Link href="/">
                        <ApplicationLogo className="h-10 w-10 fill-current text-indigo-600 dark:text-indigo-400" />
                    </Link>
                </div>
                
                <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="w-full max-w-md space-y-8"
                >
                    {children}
                </motion.div>
            </div>
        </div>
    );
}
