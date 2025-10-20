import React from 'react';
import { SEWAS } from '../constants';
import type { Sewa } from '../types';
import SewaIcon from './icons/SewaIcon';

interface SewaPageProps {
    onSelectSewa: (sewa: Sewa) => void;
}

const SewaPage: React.FC<SewaPageProps> = ({ onSelectSewa }) => {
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
                    <p className="font-bold text-sm text-gold-light uppercase tracking-wider">SELFLESS SERVICE</p>
                    <h2 className="text-2xl font-bold mt-1">Earn Divine Merit</h2>
                    <p className="text-sm text-white/80 mt-2 max-w-xs">Contribute to a cause and receive boundless blessings through the noble act of Sewa.</p>
                </div>
                <SewaIcon className="w-16 h-16 text-gold-dark opacity-20" />
            </div>

            <div className="space-y-5">
                {SEWAS.map((sewa, index) => (
                    <div 
                        key={sewa.id} 
                        onClick={() => onSelectSewa(sewa)}
                        className="bg-white rounded-xl shadow-soft overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
                        style={{ animation: `fade-in 0.5s ease-in-out ${index * 100}ms forwards`, opacity: 0 }}
                    >
                        <div className="overflow-hidden h-40">
                             <img src={sewa.imageUrl} alt={sewa.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="p-4">
                            <h3 className="text-xl font-bold text-celestial-navy">{sewa.name}</h3>
                            <p className="text-gray-500 text-sm mt-1">{sewa.description}</p>
                            <div className="text-right mt-3">
                                <button className="bg-celestial-navy text-white font-bold py-2 px-5 rounded-lg text-sm hover:opacity-90 transition-opacity">
                                    Contribute Now
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SewaPage;