import React, { useState, useEffect, useMemo, useRef } from 'react';
import { GoogleGenAI } from '@google/genai';
import type { ZodiacSign, HoroscopePeriod } from '../types';

interface HoroscopeDetailProps {
    sign: ZodiacSign;
}

// A simple component for a friendly loading state
const HoroscopeLoader: React.FC = () => (
    <div className="space-y-3 w-full p-4">
        <div className="h-4 bg-gray-200 rounded-full animate-pulse w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded-full animate-pulse w-full"></div>
        <div className="h-4 bg-gray-200 rounded-full animate-pulse w-4/5"></div>
        <div className="h-4 bg-gray-200 rounded-full animate-pulse w-2/3"></div>
    </div>
);

// A simple component for a friendly error state
const HoroscopeError: React.FC<{ message: string; onRetry: () => void }> = ({ message, onRetry }) => (
    <div className="text-center p-4">
        <div className="text-red-400 mb-3">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        </div>
        <p className="text-celestial-navy mb-4">{message}</p>
        <button onClick={onRetry} className="bg-celestial-navy text-white font-bold py-2 px-5 rounded-full text-sm hover:opacity-90 transition-opacity">
            Try Again
        </button>
    </div>
);


const HoroscopeDetail: React.FC<HoroscopeDetailProps> = ({ sign }) => {
    const [period, setPeriod] = useState<HoroscopePeriod>('today');
    const [predictions, setPredictions] = useState<Record<HoroscopePeriod, string | null>>({
        yesterday: null,
        today: null,
        tomorrow: null,
    });
    const [loadingState, setLoadingState] = useState<Record<HoroscopePeriod, boolean>>({
        yesterday: false,
        today: false,
        tomorrow: false,
    });
    const [error, setError] = useState<string | null>(null);
    const prevPeriodRef = useRef<HoroscopePeriod>(period);
    
    const ai = useMemo(() => new GoogleGenAI({ apiKey: process.env.API_KEY as string }), []);

    const fetchHoroscope = async (fetchPeriod: HoroscopePeriod) => {
        // Don't refetch if already loaded or currently loading
        if (predictions[fetchPeriod] || loadingState[fetchPeriod]) return;

        setLoadingState(prev => ({ ...prev, [fetchPeriod]: true }));
        setError(null);
        
        const prompt = `Generate a personal, one-paragraph daily horoscope for a ${sign.name} for ${fetchPeriod}. The tone should be positive, insightful, and encouraging, focusing on potential opportunities in love, career, or personal growth. Make it feel mystical and uplifting. Do not use markdown.`;

        try {
            const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: prompt,
            });
            setPredictions(prev => ({ ...prev, [fetchPeriod]: response.text }));
        } catch (err) {
            console.error(`Failed to fetch horoscope for ${fetchPeriod}:`, err);
            setError('Could not connect to the cosmic energies. Please try again.');
        } finally {
            setLoadingState(prev => ({ ...prev, [fetchPeriod]: false }));
        }
    };
    
    useEffect(() => {
        const fetchInitialHoroscopes = () => {
            fetchHoroscope('today');
            // Pre-fetch others for a smoother experience
            setTimeout(() => fetchHoroscope('yesterday'), 500);
            setTimeout(() => fetchHoroscope('tomorrow'), 1000);
        };
        fetchInitialHoroscopes();
    }, [sign, ai]);

    useEffect(() => {
        prevPeriodRef.current = period;
    }, [period]);

    const handlePeriodChange = (newPeriod: HoroscopePeriod) => {
        setPeriod(newPeriod);
        fetchHoroscope(newPeriod); // Fetch if not already loaded
    };

    const periodIndex = { yesterday: 0, today: 1, tomorrow: 2 };
    const currentPrediction = predictions[period];
    const isLoading = loadingState[period];

    const animationClass = periodIndex[period] > periodIndex[prevPeriodRef.current] 
        ? 'animate-[slide-in-right_0.5s_ease-in-out]' 
        : 'animate-[slide-in-left_0.5s_ease-in-out]';


    return (
        <div className="p-4 space-y-6 animate-[fade-in_0.5s_ease-in-out]">
             {/* Keyframes for animations */}
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes slide-in-right {
                    from { opacity: 0; transform: translateX(20px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                 @keyframes slide-in-left {
                    from { opacity: 0; transform: translateX(-20px); }
                    to { opacity: 1; transform: translateX(0); }
                }
                @keyframes float {
                    0% { transform: translateY(0px); }
                    50% { transform: translateY(-5px); }
                    100% { transform: translateY(0px); }
                }
                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
            `}</style>

            <div className="bg-gradient-to-br from-celestial-navy to-indigo-800 rounded-2xl shadow-xl p-6 flex flex-col items-center text-center text-white">
                 <div className="bg-white/10 p-5 rounded-full mb-4 animate-float">
                    <sign.icon className="w-16 h-16 text-gold-light"/>
                </div>
                <h2 className="text-3xl font-bold">{sign.name}</h2>
                <p className="text-gold-light/80 text-sm tracking-wider">{sign.dateRange}</p>
            </div>
            
            <div className="relative flex justify-center bg-white/70 rounded-full p-1 shadow-inner gap-1 backdrop-blur-sm">
                <div 
                    className="absolute top-1 bottom-1 w-1/3 bg-celestial-navy rounded-full shadow-md transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(${(periodIndex[period] - 1) * 100}%)` }}
                ></div>
                {['Yesterday', 'Today', 'Tomorrow'].map((label, index) => (
                    <button
                        key={label}
                        onClick={() => handlePeriodChange(Object.keys(periodIndex)[index] as HoroscopePeriod)}
                        className={`relative z-10 flex-1 py-2 px-4 text-sm font-bold rounded-full transition-colors duration-300 ${period === Object.keys(periodIndex)[index] ? 'text-white' : 'text-celestial-navy/70'}`}
                    >
                        {label}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-2xl shadow-soft p-6 min-h-[200px] flex items-center justify-center overflow-hidden">
                <div className="w-full">
                    {isLoading ? (
                        <HoroscopeLoader />
                    ) : error && !currentPrediction ? (
                        <HoroscopeError message={error} onRetry={() => fetchHoroscope(period)} />
                    ) : currentPrediction ? (
                        <p key={period} className={`text-celestial-navy text-center leading-relaxed ${period === prevPeriodRef.current ? '' : animationClass}`}>
                            {currentPrediction}
                        </p>
                    ) : null}
                </div>
            </div>
        </div>
    );
};

export default HoroscopeDetail;
