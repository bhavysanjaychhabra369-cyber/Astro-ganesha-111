import React, { useState, useEffect, useMemo } from 'react';
import { GoogleGenAI } from '@google/genai';
import type { Pooja } from '../types';
import BenefitsIcon from './icons/BenefitsIcon';
import IncludedIcon from './icons/IncludedIcon';
import ProcessIcon from './icons/ProcessIcon';
import SparkleIcon from './icons/SparkleIcon';
import CheckIcon from './icons/CheckIcon';

interface PoojaDetailProps {
    pooja: Pooja;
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


const PoojaDetail: React.FC<PoojaDetailProps> = ({ pooja, onProceedToBook }) => {
    const [ritualInfo, setRitualInfo] = useState<string | null>(null);
    const [isGeneratingInfo, setIsGeneratingInfo] = useState(true);
    
    const ai = useMemo(() => new GoogleGenAI({ apiKey: process.env.API_KEY as string }), []);

    useEffect(() => {
        const fetchRitualInfo = async () => {
            if (!pooja) return;
            setIsGeneratingInfo(true);
            try {
                const prompt = `In a single, insightful paragraph, briefly describe the core ritual and significance of the Hindu ${pooja.name}. Explain what the ceremony involves and why it is performed. Keep the tone reverent and informative. Do not use markdown.`;
                
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt,
                });
                
                setRitualInfo(response.text);
            } catch (error) {
                console.error("Error generating ritual info:", error);
                setRitualInfo("Detailed information about this sacred ritual is being compiled by our priests. It is performed with utmost devotion to bring you divine blessings.");
            } finally {
                setIsGeneratingInfo(false);
            }
        };

        fetchRitualInfo();
    }, [pooja, ai]);


    return (
        <div className="animate-[fade-in_0.5s_ease-in-out] relative">
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
            `}</style>
            
            <img src={pooja.imageUrl} alt={pooja.name} className="w-full aspect-square object-cover" />
            
            <div className="p-4 space-y-4 pb-28"> {/* Padding bottom to clear the fixed button */}
                <div className="p-4 bg-white rounded-xl shadow-soft -mt-24 relative z-10">
                    <div className="flex justify-between items-start">
                        <div>
                            <h2 className="text-2xl font-bold text-celestial-navy">{pooja.name}</h2>
                            <p className="text-gray-500">{pooja.description}</p>
                        </div>
                        <span className="text-xl font-bold text-celestial-navy bg-gold-light px-3 py-1 rounded-lg shadow-sm whitespace-nowrap">{pooja.price}</span>
                    </div>
                </div>

                <div className="p-4 bg-white rounded-xl shadow-soft border border-gold-light/20 flex justify-around text-center">
                    {pooja.highlights.map((highlight, index) => (
                        <div key={index} className="flex flex-col items-center text-xs font-semibold text-celestial-navy w-1/3 px-1">
                           <CheckIcon className="w-6 h-6 text-green-500 mb-1" />
                           <span>{highlight}</span>
                        </div>
                    ))}
                </div>

                <DetailCard 
                    title="The Ritual & Significance" 
                    icon={<SparkleIcon className="w-6 h-6" />}
                    className="bg-gradient-to-br from-white to-gold-light/20"
                >
                    {isGeneratingInfo ? (
                        <InfoLoader />
                    ) : (
                        <p className="text-sm text-gray-600 leading-relaxed">{ritualInfo}</p>
                    )}
                </DetailCard>

                <DetailCard title="Pooja Benefits" icon={<BenefitsIcon className="w-6 h-6" />}>
                     <ul className="space-y-2 text-sm text-gray-600">
                         {pooja.details.map((detail, index) => (
                             <li key={index} className="flex items-start">
                                <CheckIcon className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                                <span>{detail}</span>
                            </li>
                         ))}
                     </ul>
                </DetailCard>

                 <DetailCard title="What's Included" icon={<IncludedIcon className="w-6 h-6" />}>
                     <ul className="space-y-2 text-sm text-gray-600">
                         {pooja.whatsIncluded.map((item, index) => (
                             <li key={index} className="flex items-start">
                                <CheckIcon className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                                <span>{item}</span>
                            </li>
                         ))}
                     </ul>
                </DetailCard>

                <DetailCard title="How It Works" icon={<ProcessIcon className="w-6 h-6" />}>
                    <ol className="space-y-3 text-sm text-gray-600">
                        <li className="flex items-start"><strong className="text-celestial-navy bg-gold-light/50 rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3">1</strong><span>Enter your booking details and confirm the Pooja.</span></li>
                        <li className="flex items-start"><strong className="text-celestial-navy bg-gold-light/50 rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3">2</strong><span>Receive a link to join the Sankalp (oath) live with our priest.</span></li>
                        <li className="flex items-start"><strong className="text-celestial-navy bg-gold-light/50 rounded-full w-6 h-6 flex items-center justify-center text-xs mr-3">3</strong><span>The Pooja is performed on your behalf, and Prasad is mailed to you.</span></li>
                    </ol>
                </DetailCard>
                
            </div>
             <div className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto p-4 bg-cosmic-latte/80 backdrop-blur-lg border-t border-gray-200/80 shadow-t-soft z-20">
                <button
                    onClick={onProceedToBook}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy transition-all duration-300 transform active:scale-95"
                >
                    Book This Pooja
                </button>
            </div>
        </div>
    );
};

export default PoojaDetail;