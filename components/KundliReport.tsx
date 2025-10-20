
import React, { useState, useEffect, useMemo, ReactNode } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import type { KundliInput, KundliReportData, LifePrediction } from '../types';
import KundliIcon from './icons/KundliIcon';
import AstroChart from './AstroChart';
import InfoIcon from './icons/kundli/InfoIcon';
import PlanetsIcon from './icons/kundli/PlanetsIcon';
import ChartIcon from './icons/kundli/ChartIcon';
import YogaIcon from './icons/kundli/YogaIcon';
import PredictionIcon from './icons/kundli/PredictionIcon';
import DashaIcon from './icons/kundli/DashaIcon';
import RemedyIcon from './icons/kundli/RemedyIcon';

interface KundliReportProps {
    input: KundliInput;
}

const KundliGenerating: React.FC = () => {
    const messages = useMemo(() => [
        "Consulting the cosmic energies...", "Mapping your karmic path...", "Calculating planetary positions...",
        "Unveiling your destiny...", "Crafting your detailed Kundli report...",
    ], []);
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex(prev => (prev + 1) % messages.length);
        }, 2500);
        return () => clearInterval(interval);
    }, [messages]);

    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4 min-h-[400px]">
             <style>{`@keyframes spin-glow { 0% { transform: rotate(0deg); box-shadow: 0 0 15px #FBBF24; } 50% { transform: rotate(180deg); box-shadow: 0 0 25px #FCD34D; } 100% { transform: rotate(360deg); box-shadow: 0 0 15px #FBBF24; } } .animate-spin-glow { animation: spin-glow 4s linear infinite; }`}</style>
            <div className="relative w-24 h-24 flex items-center justify-center mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-gold-light to-saffron rounded-full animate-spin-glow"></div>
                <KundliIcon className="w-12 h-12 text-celestial-navy z-10" />
            </div>
            <h2 className="text-2xl font-bold text-celestial-navy">Generating Your Kundli</h2>
            <p className="text-gray-500 mt-2 transition-opacity duration-500">{messages[messageIndex]}</p>
        </div>
    );
}

const TabButton: React.FC<{ icon: ReactNode, label: string, isActive: boolean, onClick: () => void }> = ({ icon, label, isActive, onClick }) => (
    <button onClick={onClick} className={`flex flex-col items-center justify-center w-full p-2 transition-colors duration-200 ${isActive ? 'text-celestial-navy' : 'text-celestial-navy/60 hover:text-celestial-navy'}`}>
        <div className={`p-2 rounded-full ${isActive ? 'bg-celestial-navy text-white' : 'bg-gray-200'}`}>{icon}</div>
        <span className={`text-[10px] mt-1 font-bold`}>{label}</span>
    </button>
);


const KundliReport: React.FC<KundliReportProps> = ({ input }) => {
    const [report, setReport] = useState<KundliReportData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState('Basic');
    
    const ai = useMemo(() => new GoogleGenAI({ apiKey: process.env.API_KEY as string }), []);

    useEffect(() => {
        const generateReport = async () => {
            setIsLoading(true);
            setError(null);

            const prompt = `Generate a comprehensive Vedic astrology Kundli (horoscope) for the following individual. Provide the output strictly in the specified JSON format.

            Birth Details:
            - Name: ${input.name}
            - Date of Birth: ${input.date}
            - Time of Birth: ${input.time}
            - Place of Birth: ${input.place}

            Use Lahiri ayanamsa. The report should cover basic details, planetary positions, Lagna and Navamsa charts (South Indian style), major doshas, important yogas, life predictions, major Vimshottari dasha periods, and some general remedies. Ensure all fields in the JSON schema are populated with accurate astrological data. For chart data, provide the planet placements in all 12 zodiac signs.
            `;
            
            try {
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt,
                    config: {
                        responseMimeType: 'application/json',
                        responseSchema: {
                            type: Type.OBJECT,
                            properties: {
                                basicDetails: {
                                    type: Type.OBJECT,
                                    properties: {
                                        lagna: { type: Type.STRING }, lagnaLord: { type: Type.STRING }, rashi: { type: Type.STRING }, rashiLord: { type: Type.STRING }, nakshatra: { type: Type.STRING }, nakshatraLord: { type: Type.STRING }, tithi: { type: Type.STRING }, karana: { type: Type.STRING }, yoga: { type: Type.STRING }, varna: { type: Type.STRING }, vashya: { type: Type.STRING }, gana: { type: Type.STRING }, yoni: { type: Type.STRING }, nadi: { type: Type.STRING }, sunSign: { type: Type.STRING }, moonSign: { type: Type.STRING }
                                    }
                                },
                                planetaryPositions: {
                                    type: Type.ARRAY,
                                    items: {
                                        type: Type.OBJECT,
                                        properties: {
                                            planet: { type: Type.STRING }, sign: { type: Type.STRING }, house: { type: Type.INTEGER }, degrees: { type: Type.STRING }, nakshatra: { type: Type.STRING }, nakshatraPada: { type: Type.INTEGER }, state: { type: Type.STRING }
                                        }
                                    }
                                },
                                lagnaChart: {
                                    type: Type.OBJECT,
                                    properties: {
                                        signs: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { signName: { type: Type.STRING }, planets: { type: Type.ARRAY, items: { type: Type.STRING } } } } }
                                    }
                                },
                                navamsaChart: {
                                    type: Type.OBJECT,
                                    properties: {
                                        signs: { type: Type.ARRAY, items: { type: Type.OBJECT, properties: { signName: { type: Type.STRING }, planets: { type: Type.ARRAY, items: { type: Type.STRING } } } } }
                                    }
                                },
                                doshas: {
                                    type: Type.ARRAY,
                                    items: {
                                        type: Type.OBJECT,
                                        properties: {
                                            name: { type: Type.STRING }, isPresent: { type: Type.BOOLEAN }, description: { type: Type.STRING }, remedy: { type: Type.STRING }
                                        }
                                    }
                                },
                                yogas: {
                                    type: Type.ARRAY,
                                    items: {
                                        type: Type.OBJECT,
                                        properties: {
                                            name: { type: Type.STRING }, description: { type: Type.STRING }
                                        }
                                    }
                                },
                                predictions: {
                                    type: Type.ARRAY,
                                    items: {
                                        type: Type.OBJECT,
                                        properties: {
                                            category: { type: Type.STRING, enum: ['Personality', 'Career', 'Finance', 'Health', 'Marriage'] }, prediction: { type: Type.STRING }
                                        }
                                    }
                                },
                                majorDashaPeriods: {
                                    type: Type.ARRAY,
                                    items: {
                                        type: Type.OBJECT,
                                        properties: {
                                            planet: { type: Type.STRING }, startDate: { type: Type.STRING }, endDate: { type: Type.STRING }
                                        }
                                    }
                                },
                                remedies: {
                                    type: Type.ARRAY,
                                    items: {
                                        type: Type.OBJECT,
                                        properties: {
                                            type: { type: Type.STRING, enum: ['Gemstone', 'Mantra', 'Charity', 'Puja'] }, recommendation: { type: Type.STRING }, details: { type: Type.STRING }
                                        }
                                    }
                                }
                            }
                        }
                    }
                });
                const parsedJson = JSON.parse(response.text);
                setReport(parsedJson);
            } catch (err) {
                 console.error("Failed to generate Kundli report:", err);
                 setError("The cosmic connection is weak. Failed to generate your Kundli. Please ensure birth details are accurate and try again.");
            } finally {
                setIsLoading(false);
            }
        };
        generateReport();
    }, [input, ai]);

    if (isLoading) return <KundliGenerating />;
    if (error) return <div className="p-4 text-center text-red-600 bg-red-100 rounded-lg m-4">{error}</div>;
    if (!report) return <div className="p-4 text-center">Could not generate report data.</div>;
    
    const tabs = [
        { name: 'Basic', icon: <InfoIcon className="w-5 h-5" /> },
        { name: 'Planets', icon: <PlanetsIcon className="w-5 h-5" /> },
        { name: 'Charts', icon: <ChartIcon className="w-5 h-5" /> },
        { name: 'Doshas/Yogas', icon: <YogaIcon className="w-5 h-5" /> },
        { name: 'Predictions', icon: <PredictionIcon className="w-5 h-5" /> },
        { name: 'Dashas', icon: <DashaIcon className="w-5 h-5" /> },
        { name: 'Remedies', icon: <RemedyIcon className="w-5 h-5" /> },
    ];

    const PredictionCard: React.FC<{pred: LifePrediction}> = ({ pred }) => (
        <div className="bg-white p-3 rounded-lg shadow-soft">
            <h4 className="font-bold text-celestial-navy text-sm">{pred.category}</h4>
            <p className="text-xs text-gray-600 mt-1">{pred.prediction}</p>
        </div>
    );

    const renderContent = () => {
        switch (activeTab) {
            case 'Basic': return (
                <div className="grid grid-cols-2 gap-2 text-sm">
                    {Object.entries(report.basicDetails).map(([key, value]) => (
                        <div key={key} className="bg-white p-2 rounded-md shadow-sm">
                            <p className="text-xs text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                            <p className="font-semibold text-celestial-navy">{value}</p>
                        </div>
                    ))}
                </div>
            );
            case 'Planets': return (
                <div className="overflow-x-auto bg-white rounded-lg shadow-soft p-1">
                    <table className="w-full text-xs text-left">
                        <thead className="bg-cosmic-latte"><tr>{['Planet', 'Sign', 'House', 'Degrees', 'Nakshatra'].map(h => <th key={h} className="p-2 font-bold text-celestial-navy">{h}</th>)}</tr></thead>
                        <tbody>
                            {report.planetaryPositions.map(p => <tr key={p.planet} className="border-b last:border-0"><td className="p-2 font-semibold">{p.planet}</td><td className="p-2">{p.sign}</td><td className="p-2">{p.house}</td><td className="p-2">{p.degrees}</td><td className="p-2">{p.nakshatra}</td></tr>)}
                        </tbody>
                    </table>
                </div>
            );
            case 'Charts': return (
                <div className="grid md:grid-cols-2 gap-4">
                    <AstroChart data={report.lagnaChart} title="Lagna (Birth) Chart" />
                    <AstroChart data={report.navamsaChart} title="Navamsa Chart" />
                </div>
            );
            case 'Doshas/Yogas': return (
                <div className="space-y-3">
                    <h3 className="font-bold text-lg text-celestial-navy">Doshas Analysis</h3>
                    {report.doshas.map(d => <div key={d.name} className="bg-white p-3 rounded-lg shadow-soft"><p><strong className={d.isPresent ? 'text-red-600' : 'text-green-600'}>{d.name}: {d.isPresent ? 'Present' : 'Not Present'}</strong></p><p className="text-xs text-gray-600 mt-1">{d.description}</p></div>)}
                    <h3 className="font-bold text-lg text-celestial-navy pt-2">Major Yogas</h3>
                    {report.yogas.map(y => <div key={y.name} className="bg-white p-3 rounded-lg shadow-soft"><strong>{y.name}</strong><p className="text-xs text-gray-600 mt-1">{y.description}</p></div>)}
                </div>
            );
            case 'Predictions': return (
                <div className="space-y-2">{report.predictions.map(p => <PredictionCard key={p.category} pred={p} />)}</div>
            );
            case 'Dashas': return (
                 <div className="bg-white rounded-lg shadow-soft p-1">
                    <table className="w-full text-xs text-left">
                        <thead className="bg-cosmic-latte"><tr><th className="p-2 font-bold text-celestial-navy">Dasha Lord</th><th className="p-2 font-bold text-celestial-navy">Start Date</th><th className="p-2 font-bold text-celestial-navy">End Date</th></tr></thead>
                        <tbody>{report.majorDashaPeriods.map(d => <tr key={d.planet} className="border-b last:border-0"><td className="p-2 font-semibold">{d.planet}</td><td className="p-2">{d.startDate}</td><td className="p-2">{d.endDate}</td></tr>)}</tbody>
                    </table>
                </div>
            );
            case 'Remedies': return (
                <div className="space-y-2">{report.remedies.map(r => <div key={r.recommendation} className="bg-white p-3 rounded-lg shadow-soft"><strong className="text-celestial-navy">{r.type}: {r.recommendation}</strong><p className="text-xs text-gray-600 mt-1">{r.details}</p></div>)}</div>
            );
            default: return null;
        }
    };

    return (
        <div className="animate-[fade-in_0.5s_ease-in-out]">
            <div className="p-3 bg-white rounded-xl shadow-soft mb-3 text-center">
                <h2 className="text-xl font-bold text-celestial-navy">Kundli for {input.name}</h2>
                <p className="text-xs text-gray-500">{new Date(input.date + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}, {input.time}</p>
            </div>
            <div className="bg-white rounded-xl shadow-soft p-1 flex justify-around">
                {tabs.map(tab => (
                    <TabButton key={tab.name} icon={tab.icon} label={tab.name} isActive={activeTab === tab.name} onClick={() => setActiveTab(tab.name)} />
                ))}
            </div>
            <div className="p-3 bg-cosmic-latte/50 rounded-xl mt-3 min-h-[300px]">
                {renderContent()}
            </div>
        </div>
    );
};

export default KundliReport;
