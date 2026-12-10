import React, { useState, useEffect } from 'react';
import { XCircle, Home, RotateCcw } from 'lucide-react';
import { Link } from 'react-router';

const PaymentCancelled = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(true);
        }, 10);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="min-h-screen bg-base-100 flex items-center justify-center p-4">
            <style>{`
                @keyframes fadeInUp {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes scaleIn {
                    from { transform: scale(0); }
                    to { transform: scale(1); }
                }
                .animate-fadeInUp { animation: fadeInUp 0.6s ease-out forwards; }
                .animate-scaleIn { animation: scaleIn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
            `}</style>

            <div className={`max-w-md w-full transition-all duration-500 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
                <div className="bg-base-200 border border-base-300 rounded-2xl shadow-2xl p-8 sm:p-10 text-center">
                    <div className="flex justify-center mb-6">
                        <div className="relative animate-scaleIn">
                            <div className="absolute inset-0 bg-red-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
                            <XCircle className="w-24 h-24 text-red-500 relative" strokeWidth={2} />
                        </div>
                    </div>

                    <h1 className="text-3xl sm:text-4xl font-bold text-base-content mb-3">
                        Donation <span className="bg-gradient-to-r from-red-600 to-rose-600 bg-clip-text text-transparent">Cancelled</span>
                    </h1>
                    <p className="text-base-content/70 text-sm sm:text-base leading-relaxed mb-2">
                        Your donation was cancelled. No charges have been made to your account.
                    </p>
                    <p className="text-base-content/60 text-xs sm:text-sm mb-8">
                        You can try again anytime to support our life-saving mission.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-3">
                        <Link
                            to="/"
                            className="btn btn-outline border-2 border-base-300 hover:bg-base-300 text-base-content font-bold rounded-lg flex-1 flex items-center justify-center gap-2"
                        >
                            <Home size={16} />
                            <span>Back to Home</span>
                        </Link>
                        <Link
                            to="/donate"
                            className="btn bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700 text-white border-0 font-bold rounded-lg shadow-md flex-1 flex items-center justify-center gap-2"
                        >
                            <RotateCcw size={16} />
                            <span>Try Again</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentCancelled;
