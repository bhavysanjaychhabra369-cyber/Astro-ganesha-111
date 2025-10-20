import React, { useState, useEffect, useMemo } from 'react';
import { GoogleGenAI } from '@google/genai';
import type { Yaatra } from '../types';
import SparkleIcon from './icons/SparkleIcon';
import ItineraryIcon from './icons/ItineraryIcon';
import IncludedIcon from './icons/IncludedIcon';
import DurationIcon from './icons/DurationIcon';
import SeasonIcon from './icons/SeasonIcon';

interface YaatraDetailProps {
    yaatra: Yaatra;
    onProceedToBook: () => void;
}

const DetailCard: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode; className?: string; }> = ({ title, icon, children, className = '' }) => (
    <div className={`p-4 bg-white rounded-xl shadow-soft border border-gold-light/20 ${className}`}>
        <h3 className="font-bold text-lg text-celestial-navy mb-3 flex items-center">
            <span className="text-saffron mr-3">{icon}</span>
            {title}
        </h3>
        {children}
    </div>
);

const InfoLoader: React.FC = () => (
    <div className="space-y-2">
        <div className="h-3 bg-gray-200 rounded-full animate-pulse w-5/6"></div>
        <div className="h-3 bg-gray-200 rounded-full animate-pulse w-full"></div>
        <div className="h-3 bg-gray-200 rounded-full animate-pulse w-4/5"></div>
    </div>
);

const YaatraDetail: React.FC<YaatraDetailProps> = ({ yaatra, onProceedToBook }) => {
    const [significanceInfo, setSignificanceInfo] = useState<string | null>(null);
    const [isGeneratingInfo, setIsGeneratingInfo] = useState(true);
    
    const ai = useMemo(() => new GoogleGenAI({ apiKey: process.env.API_KEY as string }), []);

    useEffect(() => {
        const fetchSignificanceInfo = async () => {
            if (!yaatra) return;
            setIsGeneratingInfo(true);
            try {
                const prompt = `In a single, insightful paragraph, briefly describe the spiritual significance of undertaking the "${yaatra.name}". Explain why pilgrims make this journey and the divine blessings they seek. The tone should be reverent and inspiring. Do not use markdown.`;
                
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt,
                });
                
                setSignificanceInfo(response.text);
            } catch (error) {
                console.error("Error generating significance info:", error);
                setSignificanceInfo("This sacred pilgrimage is a profound journey of faith, offering devotees a chance for spiritual cleansing, divine blessings, and a deeper connection with the divine powers that govern the cosmos.");
            } finally {
                setIsGeneratingInfo(false);
            }
        };

        fetchSignificanceInfo();
    }, [yaatra, ai]);


    return (
        <div className="animate-[fade-in_0.5s_ease-in-out] relative">
            <style>{`@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }`}</style>
            
            <img src={yaatra.imageUrl} alt={yaatra.name} className="w-full aspect-square object-cover" />
            
            <div className="p-4 space-y-4 pb-28">
                <div className="p-4 bg-white rounded-xl shadow-soft -mt-24 relative z-10">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-2xl font-bold text-celestial-navy">{yaatra.name}</h2>
                            <p className="text-gray-500">{yaatra.description}</p>
                        </div>
                        <div className="text-right ml-2">
                             <span className="text-xl font-bold text-celestial-navy bg-gold-light px-3 py-1 rounded-lg shadow-sm whitespace-nowrap">{yaatra.price}</span>
                             <p className="text-xs text-gray-500 mt-1">per person</p>
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-white rounded-xl shadow-soft border border-gold-light/20 flex justify-around text-center">
                    <div className="flex flex-col items-center text-xs font-semibold text-celestial-navy w-1/2 px-1">
                        <DurationIcon className="w-7 h-7 text-saffron mb-1" />
                        <span>{yaatra.duration}</span>
                    </div>
                    <div className="flex flex-col items-center text-xs font-semibold text-celestial-navy w-1/2 px-1">
                        <SeasonIcon className="w-7 h-7 text-saffron mb-1" />
                        <span>{yaatra.bestTimeToVisit}</span>
                    </div>
                </div>

                <DetailCard 
                    title="Spiritual Significance" 
                    icon={<SparkleIcon className="w-6 h-6" />}
                    className="bg-gradient-to-br from-white to-gold-light/20"
                >
                    {isGeneratingInfo ? (
                        <InfoLoader />
                    ) : (
                        <p className="text-sm text-gray-600 leading-relaxed">{significanceInfo}</p>
                    )}
                </DetailCard>

                <DetailCard title="Daily Itinerary" icon={<ItineraryIcon className="w-6 h-6" />}>
                     <div className="space-y-3 text-sm text-gray-600">
                         {yaatra.itinerary.map((item) => (
                             <div key={item.day} className="flex items-start">
                                <strong className="text-celestial-navy bg-gold-light/50 rounded-md w-12 text-center py-1 text-xs mr-3">Day {item.day}</strong>
                                <span>{item.description}</span>
                            </div>
                         ))}
                     </div>
                </DetailCard>

                 <DetailCard title="Inclusions" icon={<IncludedIcon className="w-6 h-6" />}>
                     <ul className="space-y-2 text-sm text-gray-600 grid grid-cols-2 gap-x-4">
                         {yaatra.inclusions.map((item, index) => (
                             <li key={index} className="flex items-start">
                                <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                                <span>{item}</span>
                            </li>
                         ))}
                     </ul>
                </DetailCard>
            </div>

             <div className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto p-4 bg-cosmic-latte/80 backdrop-blur-lg border-t border-gray-200/80 shadow-t-soft z-20">
                <button
                    onClick={onProceedToBook}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy transition-all duration-300 transform active:scale-95"
                >
                    Book This Yaatra
                </button>
            </div>
        </div>
    );
};

export default YaatraDetail;
