import React from 'react';
import type { ZodiacSign } from '../types';
import { ZODIAC_SIGNS } from '../constants';
import HoroscopeIcon from './icons/HoroscopeIcon';

interface HoroscopeProps {
    onSelectSign: (sign: ZodiacSign) => void;
}

const Horoscope: React.FC<HoroscopeProps> = ({ onSelectSign }) => {
    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out] space-y-6">
             {/* Keyframes for animations */}
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes card-fade-in {
                    from { opacity: 0; transform: scale(0.95) translateY(10px); }
                    to { opacity: 1; transform: scale(1) translateY(0); }
                }
                .animate-card-fade-in {
                    animation: card-fade-in 0.5s ease-in-out forwards;
                    opacity: 0; /* Start hidden and let animation handle visibility */
                }
            `}</style>

            {/* Banner */}
            <div className="relative p-5 bg-gradient-to-br from-celestial-navy to-indigo-800 rounded-2xl shadow-xl text-white overflow-hidden">
                <div className="relative z-10">
                    <p className="font-bold text-sm text-gold-light uppercase tracking-wider">CELESTIAL FORECAST</p>
                    <h2 className="text-2xl font-bold mt-1">Daily Horoscope</h2>
                    <p className="text-sm text-white/80 mt-2 max-w-xs">Tap into the cosmic energy and discover what the stars have in store for you today.</p>
                </div>
                <HoroscopeIcon className="absolute -right-4 -bottom-4 w-28 h-28 text-gold-dark opacity-20 z-0" />
            </div>

            <div className="text-center">
                 <h2 className="text-2xl font-bold text-celestial-navy tracking-tight">Choose Your Zodiac Sign</h2>
            </div>

            <div className="grid grid-cols-2 gap-5">
                {ZODIAC_SIGNS.map((sign, index) => (
                    <div
                        key={sign.id}
                        onClick={() => onSelectSign(sign)}
                        className="bg-gradient-to-br from-white to-slate-100/50 rounded-2xl p-4 flex flex-col items-center justify-center cursor-pointer shadow-soft hover:shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-1.5 border border-gold-light/20 animate-card-fade-in"
                        style={{ animationDelay: `${index * 75}ms` }}
                    >
                        <div className="relative w-20 h-20 flex items-center justify-center mb-3">
                            {/* Background glow */}
                            <div className="absolute inset-0 bg-gradient-to-br from-gold-light to-saffron rounded-full opacity-20 blur-md"></div>
                            {/* Icon container */}
                            <div className="relative bg-gradient-to-br from-gold-light to-saffron p-4 rounded-full text-celestial-navy shadow-inner shadow-black/10">
                               <sign.icon className="w-10 h-10"/>
                            </div>
                        </div>
                        <h3 className="font-bold text-celestial-navy mt-1 text-md">{sign.name}</h3>
                        <p className="text-xs text-gray-400">{sign.dateRange}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Horoscope;