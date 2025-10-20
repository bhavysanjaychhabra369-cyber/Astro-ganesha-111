
import React, { useState, useEffect, useMemo } from 'react';
import KundliIcon from '../icons/KundliIcon';

interface Step4Props {
    onComplete: () => void;
}

const Step4Finalizing: React.FC<Step4Props> = ({ onComplete }) => {
    const messages = useMemo(() => [
        "Aligning your stars...",
        "Preparing your cosmic profile...",
        "Unlocking your destiny...",
        "Almost there...",
    ], []);
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const messageInterval = setInterval(() => {
            setMessageIndex(prev => (prev + 1) % messages.length);
        }, 2000);

        const completionTimeout = setTimeout(() => {
            clearInterval(messageInterval);
            onComplete();
        }, 6000);

        return () => {
            clearInterval(messageInterval);
            clearTimeout(completionTimeout);
        };
    }, [onComplete, messages]);

    return (
        <div className="flex flex-col items-center text-center text-celestial-navy animate-[fade-in-up_0.6s_ease-out]">
            <style>{`
                @keyframes spin-glow { 
                    0% { transform: rotate(0deg); box-shadow: 0 0 15px rgba(255,255,255,0.5); } 
                    50% { transform: rotate(180deg); box-shadow: 0 0 25px rgba(255,255,255,0.8); } 
                    100% { transform: rotate(360deg); box-shadow: 0 0 15px rgba(255,255,255,0.5); } 
                } 
                .animate-spin-glow { animation: spin-glow 4s linear infinite; }
            `}</style>

            <div className="relative w-32 h-32 flex items-center justify-center mb-6">
                <div className="absolute inset-0 bg-white/50 rounded-full animate-spin-glow"></div>
                <KundliIcon className="w-16 h-16 text-celestial-navy z-10" />
            </div>

            <h1 className="text-3xl font-bold tracking-tight">Finalizing Setup</h1>
            <p className="mt-2 text-lg text-celestial-navy/80 max-w-xs transition-opacity duration-500">
                {messages[messageIndex]}
            </p>
        </div>
    );
};

export default Step4Finalizing;
