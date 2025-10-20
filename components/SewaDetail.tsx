import React, { useState, useEffect, useMemo } from 'react';
import { GoogleGenAI } from '@google/genai';
import type { Sewa } from '../types';
import SparkleIcon from './icons/SparkleIcon';
import MeritIcon from './icons/MeritIcon';
import DonationIcon from './icons/DonationIcon';
import CheckIcon from './icons/CheckIcon';

interface SewaDetailProps {
    sewa: Sewa;
    onProceedToDonate: () => void;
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

const SewaDetail: React.FC<SewaDetailProps> = ({ sewa, onProceedToDonate }) => {
    const [meritInfo, setMeritInfo] = useState<string | null>(null);
    const [isGeneratingInfo, setIsGeneratingInfo] = useState(true);
    
    const ai = useMemo(() => new GoogleGenAI({ apiKey: process.env.API_KEY as string }), []);

    useEffect(() => {
        const fetchMeritInfo = async () => {
            if (!sewa) return;
            setIsGeneratingInfo(true);
            try {
                const prompt = `In a single, insightful paragraph, describe the spiritual merit and significance of performing "${sewa.name}" as a form of Sewa (selfless service) in Hindu and Vedic traditions. Explain the karmic benefits and blessings one receives. The tone should be reverent and inspiring. Do not use markdown.`;
                
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt,
                });
                
                setMeritInfo(response.text);
            } catch (error) {
                console.error("Error generating merit info:", error);
                setMeritInfo("This act of selfless service is a profound deed that purifies the soul, accumulates immense positive karma, and attracts divine blessings, leading to spiritual growth and well-being.");
            } finally {
                setIsGeneratingInfo(false);
            }
        };

        fetchMeritInfo();
    }, [sewa, ai]);

    return (
        <div className="animate-[fade-in_0.5s_ease-in-out] relative">
            <style>{`@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }`}</style>
            
            <img src={sewa.imageUrl} alt={sewa.name} className="w-full aspect-square object-cover" />
            
            <div className="p-4 space-y-4 pb-28">
                <div className="p-4 bg-white rounded-xl shadow-soft -mt-24 relative z-10">
                    <h2 className="text-2xl font-bold text-celestial-navy">{sewa.name}</h2>
                    <p className="text-gray-500">{sewa.description}</p>
                </div>

                <DetailCard 
                    title="Spiritual Merit & Significance" 
                    icon={<SparkleIcon className="w-6 h-6" />}
                    className="bg-gradient-to-br from-white to-gold-light/20"
                >
                    {isGeneratingInfo ? (
                        <InfoLoader />
                    ) : (
                        <p className="text-sm text-gray-600 leading-relaxed">{meritInfo}</p>
                    )}
                </DetailCard>

                <DetailCard title="How Your Contribution Helps" icon={<MeritIcon className="w-6 h-6" />}>
                     <ul className="space-y-2 text-sm text-gray-600">
                         {sewa.howItHelps.map((detail, index) => (
                             <li key={index} className="flex items-start">
                                <CheckIcon className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                                <span>{detail}</span>
                            </li>
                         ))}
                     </ul>
                </DetailCard>
            </div>

             <div className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto p-4 bg-cosmic-latte/80 backdrop-blur-lg border-t border-gray-200/80 shadow-t-soft z-20">
                <button
                    onClick={onProceedToDonate}
                    className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy transition-all duration-300 transform active:scale-95"
                >
                    <DonationIcon className="w-6 h-6 mr-2" />
                    Donate Now
                </button>
            </div>
        </div>
    );
};

export default SewaDetail;