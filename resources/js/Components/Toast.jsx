import { useState, useEffect } from 'react';

export default function Toast({ message }) {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (message) {
            setVisible(true);
            // Hide the toast after 3 seconds
            const timer = setTimeout(() => {
                setVisible(false);
            }, 3000);
            return () => clearTimeout(timer);
        }
    }, [message]);

    if (!visible || !message) return null;

    return (
        <div className="fixed bottom-4 right-4 z-50 animate-fade-in-up">
            <div className="flex items-center gap-3 bg-green-500 text-white px-6 py-4 rounded-lg shadow-lg">
                {/* Checkmark Icon */}
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <span className="font-semibold">{message}</span>
                
                {/* Close Button */}
                <button 
                    onClick={() => setVisible(false)} 
                    className="ml-4 text-green-200 hover:text-white"
                >
                    &times;
                </button>
            </div>
        </div>
    );
}