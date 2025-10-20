import React from 'react';
import GaneshaIcon from '../icons/GaneshaIcon';

interface Step1Props {
    onNext: () => void;
}

const Step1Welcome: React.FC<Step1Props> = ({ onNext }) => {
    return (
        <div className="flex flex-col items-center text-center text-celestial-navy animate-[fade-in-up_0.6s_ease-out]">
            <style>{`
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
            
            <div className="relative w-32 h-32 flex items-center justify-center mb-6">
                 <div className="absolute inset-0 bg-white/30 rounded-full blur-xl"></div>
                 <div className="relative bg-white/80 p-6 rounded-full shadow-lg">
                    <GaneshaIcon className="w-20 h-20" />
                 </div>
            </div>

            <h1 className="text-3xl font-bold tracking-tight">Welcome to Astro Ganesha</h1>
            <p className="mt-2 text-lg text-celestial-navy/80 max-w-xs">Your personal guide to cosmic wisdom and spiritual growth.</p>

            <button
                onClick={onNext}
                className="w-full mt-12 py-4 px-4 rounded-xl shadow-lg text-lg font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy transition-all duration-300 transform active:scale-95"
            >
                Get Started
            </button>
        </div>
    );
};

export default Step1Welcome;
