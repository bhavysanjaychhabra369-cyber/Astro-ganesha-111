import React, { useState, useEffect, useMemo } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import type { MatchMakingInput, MatchMakingReportData } from '../types';
import MatchMakingIcon from './icons/MatchMakingIcon';
import ThumbsUpIcon from './icons/ThumbsUpIcon';
import ThumbsDownIcon from './icons/ThumbsDownIcon';

interface MatchMakingReportProps {
    input: MatchMakingInput;
}

const MatchMakingGenerating: React.FC = () => {
    const messages = useMemo(() => [
        "Comparing cosmic blueprints...",
        "Aligning the stars for two souls...",
        "Calculating Guna Milan scores...",
        "Analyzing planetary harmony...",
        "Checking for Mangal Dosha...",
        "Crafting your compatibility report...",
    ], []);
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex(prev => (prev + 1) % messages.length);
        }, 2500);
        return () => clearInterval(interval);
    }, [messages]);

    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-4">
             <style>{`
                @keyframes spin-glow {
                    0% { transform: rotate(0deg); box-shadow: 0 0 15px #FBBF24; }
                    50% { transform: rotate(180deg); box-shadow: 0 0 25px #FCD34D; }
                    100% { transform: rotate(360deg); box-shadow: 0 0 15px #FBBF24; }
                }
                .animate-spin-glow {
                    animation: spin-glow 4s linear infinite;
                }
            `}</style>
            <div className="relative w-24 h-24 flex items-center justify-center mb-6">
                <div className="absolute inset-0 bg-gradient-to-br from-gold-light to-saffron rounded-full animate-spin-glow"></div>
                <MatchMakingIcon className="w-12 h-12 text-celestial-navy z-10" />
            </div>
            <h2 className="text-2xl font-bold text-celestial-navy">Analyzing Compatibility</h2>
            <p className="text-gray-500 mt-2 transition-opacity duration-500">{messages[messageIndex]}</p>
        </div>
    );
}

const ScoreCircle: React.FC<{ score: number }> = ({ score }) => {
    const percentage = (score / 36) * 100;
    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    const getScoreColor = () => {
        if (score > 28) return 'text-green-500';
        if (score > 18) return 'text-yellow-500';
        return 'text-red-500';
    };

    return (
        <div className="relative w-40 h-40 mx-auto">
            <svg className="w-full h-full" viewBox="0 0 100 100">
                <circle className="text-gray-200" strokeWidth="10" stroke="currentColor" fill="transparent" r="45" cx="50" cy="50" />
                <circle
                    className={`${getScoreColor()} transition-all duration-1000 ease-out`}
                    strokeWidth="10"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="45"
                    cx="50"
                    cy="50"
                    style={{ transform: 'rotate(-90deg)', transformOrigin: '50% 50%' }}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-4xl font-bold ${getScoreColor()}`}>{score.toFixed(1)}</span>
                <span className="text-sm font-semibold text-gray-500">/ 36</span>
            </div>
        </div>
    );
};

const ReportCard: React.FC<{ title: string; icon?: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
    <div className="p-4 bg-white rounded-lg shadow-soft">
        <h3 className="font-bold text-lg text-celestial-navy mb-3 border-b-2 border-gold-light/50 pb-2 flex items-center">
            {icon && <span className="mr-2">{icon}</span>}
            {title}
        </h3>
        <div className="space-y-2 text-sm text-gray-600 leading-relaxed">
            {children}
        </div>
    </div>
);

const MatchMakingReport: React.FC<MatchMakingReportProps> = ({ input }) => {
    const [report, setReport] = useState<MatchMakingReportData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const ai = useMemo(() => new GoogleGenAI({ apiKey: process.env.API_KEY as string }), []);

    useEffect(() => {
        const generateReport = async () => {
            setIsLoading(true);
            setError(null);

            const prompt = `
                Analyze the Vedic astrological compatibility (Ashtakoot Milan) between these two individuals. Provide a comprehensive report in the specified JSON format only.

                Partner 1 (Male/Boy):
                Name: ${input.partner1.name}
                Date of Birth: ${input.partner1.date}
                Time of Birth: ${input.partner1.time}
                Place of Birth: ${input.partner1.place}

                Partner 2 (Female/Girl):
                Name: ${input.partner2.name}
                Date of Birth: ${input.partner2.date}
                Time of Birth: ${input.partner2.time}
                Place of Birth: ${input.partner2.place}

                The JSON output must strictly adhere to the provided schema.
                - gunaMilanScore: The total score out of 36.
                - ashtakootaTable: An array of 8 objects, for Varna, Vashya, Tara, Yoni, Graha Maitri, Gana, Bhakoot, and Nadi Kootas. Each object must have kootaName, obtainedScore, maxScore, and a brief, one-sentence description of the result for this couple.
                - mangalDoshaAnalysis: Analyze Mangal Dosha for both partners. State if each has it (partner1Dosha, partner2Dosha). Provide a final conclusion on whether it's a concern and if cancellation applies.
                - overallConclusion: A detailed summary paragraph of the match compatibility.
                - strengths: A paragraph on the positive aspects of the relationship.
                - weaknesses: A paragraph on the potential challenges in the relationship.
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
                                gunaMilanScore: { type: Type.NUMBER },
                                ashtakootaTable: {
                                    type: Type.ARRAY,
                                    items: {
                                        type: Type.OBJECT,
                                        properties: {
                                            kootaName: { type: Type.STRING },
                                            obtainedScore: { type: Type.NUMBER },
                                            maxScore: { type: Type.NUMBER },
                                            description: { type: Type.STRING }
                                        }
                                    }
                                },
                                mangalDoshaAnalysis: {
                                    type: Type.OBJECT,
                                    properties: {
                                        partner1Dosha: { type: Type.BOOLEAN },
                                        partner2Dosha: { type: Type.BOOLEAN },
                                        conclusion: { type: Type.STRING },
                                        isCancelled: { type: Type.BOOLEAN }
                                    }
                                },
                                overallConclusion: { type: Type.STRING },
                                strengths: { type: Type.STRING },
                                weaknesses: { type: Type.STRING },
                            }
                        }
                    }
                });
                const parsedJson = JSON.parse(response.text);
                setReport(parsedJson);
            } catch (err) {
                 console.error("Failed to generate Match Making report:", err);
                 setError("The cosmic connection is weak. Failed to generate the compatibility report. Please ensure birth details are accurate and try again.");
            } finally {
                setIsLoading(false);
            }
        };

        generateReport();
    }, [input, ai]);

    if (isLoading) return <MatchMakingGenerating />;
    if (error) return <div className="p-4 text-center text-red-600 bg-red-100 rounded-lg m-4">{error}</div>;
    if (!report) return <div className="p-4 text-center">Could not generate report data.</div>;
    
    const { gunaMilanScore, ashtakootaTable, mangalDoshaAnalysis, overallConclusion, strengths, weaknesses } = report;

    return (
        <div className="p-2 sm:p-4 space-y-4 animate-[fade-in_0.5s_ease-in-out]">
            <style>{`
                @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
            `}</style>

            <div className="p-4 bg-white rounded-lg shadow-soft text-center">
                <h2 className="text-xl font-bold text-celestial-navy">Compatibility Score</h2>
                <p className="text-sm text-gray-500 mb-4">{input.partner1.name} & {input.partner2.name}</p>
                <ScoreCircle score={gunaMilanScore} />
                 <p className="text-sm text-gray-600 mt-4 leading-relaxed">{overallConclusion}</p>
            </div>

            <ReportCard title="Ashtakoota Milan (Guna Milan)">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-xs text-black">
                        <thead className="bg-cosmic-latte/60">
                            <tr>
                                <th className="p-2 font-bold">Koota</th>
                                <th className="p-2 font-bold text-center">Score</th>
                                <th className="p-2 font-bold">Conclusion</th>
                            </tr>
                        </thead>
                        <tbody>
                            {ashtakootaTable.map(koota => (
                                <tr key={koota.kootaName} className="border-b border-gray-200/50">
                                    <td className="p-2 font-bold">{koota.kootaName}</td>
                                    <td className="p-2 font-semibold text-center">{koota.obtainedScore}/{koota.maxScore}</td>
                                    <td className="p-2">{koota.description}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </ReportCard>
            
            <ReportCard title="Mangal Dosha Analysis">
                <div className="space-y-2">
                    <p><strong>{input.partner1.name}:</strong> <span className={mangalDoshaAnalysis.partner1Dosha ? 'text-red-500 font-bold' : 'text-green-600 font-bold'}>{mangalDoshaAnalysis.partner1Dosha ? 'Dosha Present' : 'No Dosha'}</span></p>
                    <p><strong>{input.partner2.name}:</strong> <span className={mangalDoshaAnalysis.partner2Dosha ? 'text-red-500 font-bold' : 'text-green-600 font-bold'}>{mangalDoshaAnalysis.partner2Dosha ? 'Dosha Present' : 'No Dosha'}</span></p>
                    <p className="pt-2 border-t border-gray-200/80">{mangalDoshaAnalysis.conclusion}</p>
                </div>
            </ReportCard>
            
            <ReportCard title="Strengths" icon={<ThumbsUpIcon className="w-5 h-5 text-green-500" />}>
                <p>{strengths}</p>
            </ReportCard>

            <ReportCard title="Challenges" icon={<ThumbsDownIcon className="w-5 h-5 text-red-500" />}>
                 <p>{weaknesses}</p>
            </ReportCard>

        </div>
    );
};

export default MatchMakingReport;
