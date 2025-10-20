import React from 'react';
import { REMEDY_CATEGORIES } from '../constants';
import type { RemedyCategory, View } from '../types';
import RemedyIcon from './icons/RemedyIcon';

interface RemediesProps {
    setView: (view: View) => void;
}

const Remedies: React.FC<RemediesProps> = ({ setView }) => {
    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out] space-y-6">
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            {/* Banner */}
            <div className="p-5 bg-gradient-to-br from-celestial-navy to-indigo-800 rounded-2xl shadow-xl text-white flex items-center justify-between">
                <div>
                    <p className="font-bold text-sm text-gold-light uppercase tracking-wider">VEDIC SOLUTIONS</p>
                    <h2 className="text-2xl font-bold mt-1">Astro Remedies</h2>
                    <p className="text-sm text-white/80 mt-2 max-w-xs">Find divine solutions and expert guidance for all of life's challenges.</p>
                </div>
                <RemedyIcon className="w-16 h-16 text-gold-dark opacity-20" />
            </div>

            {/* Remedy Categories */}
            {REMEDY_CATEGORIES.map((category: RemedyCategory) => (
                <div key={category.name}>
                    <h3 className="text-xl font-bold text-celestial-navy mb-3 px-1">{category.name}</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {category.remedies.map((remedy, index) => (
                            <div
                                key={remedy.id}
                                onClick={() => setView('consultants')}
                                className="bg-white rounded-xl shadow-soft p-3 flex flex-col items-center text-center group transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
                                style={{ animation: `fade-in 0.5s ease-in-out ${index * 50}ms forwards`, opacity: 0 }}
                            >
                                <div className="bg-gradient-to-br from-gold-light to-saffron text-celestial-navy w-14 h-14 rounded-full flex items-center justify-center mb-3 transition-all duration-300 group-hover:scale-110">
                                    <remedy.icon className="w-8 h-8" />
                                </div>
                                <h4 className="text-sm font-bold text-celestial-navy leading-tight flex-grow">{remedy.name}</h4>
                                <p className="text-xs text-gray-500 mt-1">{remedy.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Remedies;
