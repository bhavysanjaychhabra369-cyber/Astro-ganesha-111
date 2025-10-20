
import React, { useState, useEffect, useMemo } from 'react';
import { GoogleGenAI, Type } from '@google/genai';
import type { MoneyCalculatorInput, MoneyCalculatorReportData } from '../types';
import MoneyCalculatorIcon from './icons/MoneyCalculatorIcon';
import ThumbsUpIcon from './icons/ThumbsUpIcon';
import ThumbsDownIcon from './icons/ThumbsDownIcon';

interface MoneyCalculatorReportProps {
    input: MoneyCalculatorInput;
}

const MoneyCalculating: React.FC = () => {
    const messages = useMemo(() => [
        "Calculating your wealth potential...",
        "Consulting the financial cosmos...",
        "Aligning your stars with fortune...",
        "Analyzing your monetary karma...",
        "Forecasting fiscal opportunities...",
        "Crafting your prosperity report...",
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
                <MoneyCalculatorIcon className="w-12 h-12 text-celestial-navy z-10" />
            </div>
            <h2 className="text-2xl font-bold text-celestial-navy">Analyzing Your Finances</h2>
            <p className="text-gray-500 mt-2 transition-opacity duration-500">{messages[messageIndex]}</p>
        </div>
    );
}

const ScoreGauge: React.FC<{ score: number }> = ({ score }) => {
    const percentage = score;
    const circumference = 2 * Math.PI * 45;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    const getScoreColor = () => {
        if (score > 75) return 'text-green-500';
        if (score > 40) return 'text-yellow-500';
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
                <span className={`text-4xl font-bold ${getScoreColor()}`}>{Math.round(score)}</span>
                <span className="text-sm font-semibold text-gray-500">/ 100</span>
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


const MoneyCalculatorReport: React.FC<MoneyCalculatorReportProps> = ({ input }) => {
    const [report, setReport] = useState<MoneyCalculatorReportData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const ai = useMemo(() => new GoogleGenAI({ apiKey: process.env.API_KEY as string }), []);

    useEffect(() => {
        const generateReport = async () => {
            setIsLoading(true);
            setError(null);

             const prompt = `
                Act as a wise financial astrologer. Based on the user's details, provide an insightful and encouraging financial analysis. The tone should be positive yet realistic.

                User Details:
                - Name: ${input.name}
                - Age: ${input.age}
                - Monthly Income: ${input.monthlyIncome}
                - Monthly Expenses: ${input.monthlyExpenses}
                - Current Savings/Investments: ${input.currentSavings}
                - Financial Goal: "${input.financialGoal}"

                Generate a report in the specified JSON format only.
                - financialHealthScore: A score from 0-100. Calculate it based on savings rate ((income-expenses)/income), savings-to-income ratio, and age. Younger users can have lower scores.
                - overallSummary: A personalized paragraph summarizing their current financial situation and future potential.
                - strengths: An array of 2-3 strings highlighting positive financial habits.
                - weaknesses: An array of 2-3 strings highlighting areas for improvement.
                - investmentAdvice: A paragraph with actionable, personalized investment suggestions based on their age and goal.
                - auspiciousPeriods: A short, fun astrological prediction about good times for financial decisions in the near future (e.g., "The upcoming Jupiter transit in your second house favors long-term investments...").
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
                                financialHealthScore: { type: Type.NUMBER },
                                overallSummary: { type: Type.STRING },
                                strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
                                weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
                                investmentAdvice: { type: Type.STRING },
                                auspiciousPeriods: { type: Type.STRING },
                            }
                        }
                    }
                });
                const parsedJson = JSON.parse(response.text);
                setReport(parsedJson);
            } catch (err) {
                 console.error("Failed to generate Money Calculator report:", err);
                 setError("The financial cosmos is unclear at the moment. Failed to generate your report. Please check your details and try again.");
            } finally {
                setIsLoading(false);
            }
        };

        generateReport();
    }, [input, ai]);
    
    if (isLoading) return <MoneyCalculating />;
    if (error) return <div className="p-4 text-center text-red-600 bg-red-100 rounded-lg m-4">{error}</div>;
    if (!report) return <div className="p-4 text-center">Could not generate report data.</div>;
    
    const { financialHealthScore, overallSummary, strengths, weaknesses, investmentAdvice, auspiciousPeriods } = report;

    return (
        <div className="p-2 sm:p-4 space-y-4 animate-[fade-in_0.5s_ease-in-out]">
            <style>{`
                @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
            `}</style>

            <div className="p-4 bg-white rounded-lg shadow-soft text-center">
                <h2 className="text-xl font-bold text-celestial-navy">Financial Health Score</h2>
                <p className="text-sm text-gray-500 mb-4">A snapshot of your financial wellness</p>
                <ScoreGauge score={financialHealthScore} />
                 <p className="text-sm text-gray-600 mt-4 leading-relaxed">{overallSummary}</p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
                 <ReportCard title="Strengths" icon={<ThumbsUpIcon className="w-5 h-5 text-green-500" />}>
                    <ul className="list-disc list-inside space-y-1">
                        {strengths.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </ReportCard>

                <ReportCard title="Challenges" icon={<ThumbsDownIcon className="w-5 h-5 text-red-500" />}>
                     <ul className="list-disc list-inside space-y-1">
                        {weaknesses.map((item, index) => <li key={index}>{item}</li>)}
                    </ul>
                </ReportCard>
            </div>
            
            <ReportCard title="Personalized Investment Advice">
                <p>{investmentAdvice}</p>
            </ReportCard>

            <ReportCard title="Auspicious Periods for Investment">
                <p className="italic text-saffron">{auspiciousPeriods}</p>
            </ReportCard>

        </div>
    );
};

export default MoneyCalculatorReport;
