import React from 'react';
import { YAATRAS } from '../constants';
import type { Yaatra } from '../types';

interface YaatraPageProps {
    onSelectYaatra: (yaatra: Yaatra) => void;
}

const YaatraPage: React.FC<YaatraPageProps> = ({ onSelectYaatra }) => {
    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out]">
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            <div className="text-center mb-8">
                 <h2 className="text-3xl font-bold text-celestial-navy tracking-tight">Spiritual Journeys</h2>
                 <p className="text-gray-500 mt-1">Embark on a path of devotion and discovery.</p>
            </div>

            <div className="grid grid-cols-2 gap-5">
                {YAATRAS.map((yaatra, index) => (
                    <div 
                        key={yaatra.id} 
                        onClick={() => onSelectYaatra(yaatra)}
                        className="bg-white rounded-xl shadow-soft overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer"
                        style={{ animation: `fade-in 0.5s ease-in-out ${index * 100}ms forwards`, opacity: 0 }}
                    >
                        <div className="overflow-hidden">
                             <img src={yaatra.imageUrl} alt={yaatra.name} className="w-full aspect-square object-cover group-hover:scale-110 transition-transform duration-300" />
                        </div>
                        <div className="p-3 flex flex-col flex-grow">
                            <h3 className="text-sm font-bold text-celestial-navy flex-grow h-10 flex items-center">{yaatra.name}</h3>
                            <div className="flex justify-between items-center mt-2">
                                <span className="text-md font-bold text-celestial-navy">{yaatra.price}</span>
                                <div className="bg-celestial-navy text-white font-bold py-1 px-2.5 rounded-lg text-xs">
                                    Details
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default YaatraPage;