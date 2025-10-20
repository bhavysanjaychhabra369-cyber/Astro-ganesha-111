import React from 'react';
import { POOJAS } from '../constants';
import type { Pooja } from '../types';
import PoojaIcon from './icons/PoojaIcon';

interface PoojaPageProps {
    onSelectPooja: (pooja: Pooja) => void;
}

const PoojaPage: React.FC<PoojaPageProps> = ({ onSelectPooja }) => {
    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out]">
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            {/* Promotional Banner */}
            <div className="mb-8 p-5 bg-gradient-to-br from-celestial-navy to-indigo-800 rounded-2xl shadow-xl text-white flex items-center justify-between">
                <div>
                    <p className="font-bold text-sm text-gold-light uppercase tracking-wider">ONLINE POOJA SERVICES</p>
                    <h2 className="text-2xl font-bold mt-1">Connect with the Divine</h2>
                    <p className="text-sm text-white/80 mt-2 max-w-xs">Book personalized Poojas performed by our expert priests for your well-being.</p>
                </div>
                <PoojaIcon className="w-16 h-16 text-gold-dark opacity-20" />
            </div>


            <div className="grid grid-cols-2 gap-5">
                {POOJAS.map((pooja, index) => (
                    <div key={pooja.id} 
                        onClick={() => onSelectPooja(pooja)}
                        className="bg-white rounded-xl shadow-soft overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
                        style={{ animation: `fade-in 0.5s ease-in-out ${index * 100}ms forwards`, opacity: 0 }}
                        >
                        <div className="overflow-hidden aspect-[4/3]">
                            <img src={pooja.imageUrl} alt={pooja.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="p-3 flex flex-col flex-grow">
                            <h3 className="text-md font-bold text-celestial-navy flex-grow">{pooja.name}</h3>
                            <div className="flex justify-between items-center mt-3">
                                <span className="text-lg font-bold text-celestial-navy">{pooja.price}</span>
                                <button 
                                    className="bg-celestial-navy text-white font-bold py-1.5 px-3 rounded-lg text-xs hover:opacity-90 transition-opacity">
                                    Details
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PoojaPage;