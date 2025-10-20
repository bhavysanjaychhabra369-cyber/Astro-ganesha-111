
import React from 'react';
import { FACE_READING_CONSULTANTS } from '../constants';
import type { Consultant } from '../types';
import FaceIcon from './icons/FaceIcon';

interface FaceReadingPageProps {
    onSelectConsultant: (consultant: Consultant) => void;
}

const FaceReadingPage: React.FC<FaceReadingPageProps> = ({ onSelectConsultant }) => {
    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out]">
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            <div className="mb-8 p-5 bg-gradient-to-br from-celestial-navy to-indigo-800 rounded-2xl shadow-xl text-white flex items-center justify-between">
                <div>
                    <p className="font-bold text-sm text-gold-light uppercase tracking-wider">SAMUDRIKA SHASTRA</p>
                    <h2 className="text-2xl font-bold mt-1">Your Face, Your Fortune</h2>
                    <p className="text-sm text-white/80 mt-2 max-w-xs">Chat with our experts to understand the secrets your facial features hold about your personality and destiny.</p>
                </div>
                <FaceIcon className="w-16 h-16 text-gold-dark opacity-30" />
            </div>

            <div className="text-center mb-8">
                 <h2 className="text-3xl font-bold text-celestial-navy tracking-tight">Face Reading Experts</h2>
                 <p className="text-gray-500 mt-1">Discover what your features reveal about you.</p>
            </div>

            <div className="space-y-4">
                {FACE_READING_CONSULTANTS.map((consultant, index) => (
                    <div 
                        key={consultant.id} 
                        onClick={() => onSelectConsultant(consultant)}
                        className="bg-white rounded-xl shadow-soft p-4 flex items-center gap-4 group transition-all duration-300 hover:shadow-lg hover:bg-gold-light/20 cursor-pointer"
                        style={{ animation: `fade-in 0.5s ease-in-out ${index * 75}ms forwards`, opacity: 0 }}
                    >
                        <img src={consultant.avatarUrl} alt={consultant.name} className="w-20 h-20 rounded-full border-4 border-saffron/50 group-hover:border-saffron transition-colors" />
                        <div className="flex-grow">
                            <h3 className="text-lg font-bold text-celestial-navy">{consultant.name}</h3>
                            <p className="text-sm text-gray-600">{consultant.specialty}</p>
                            <div className="mt-2 text-sm font-bold text-celestial-navy group-hover:underline">
                                Chat Now &rarr;
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FaceReadingPage;
