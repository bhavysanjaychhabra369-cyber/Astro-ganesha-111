import React, { useState } from 'react';
import type { MoneyCalculatorInput } from '../types';
import MoneyCalculatorIcon from './icons/MoneyCalculatorIcon';

interface MoneyCalculatorFormProps {
    onGenerate: (details: MoneyCalculatorInput) => void;
}

const MoneyCalculatorForm: React.FC<MoneyCalculatorFormProps> = ({ onGenerate }) => {
    const [input, setInput] = useState({
        name: '',
        age: '',
        monthlyIncome: '',
        monthlyExpenses: '',
        currentSavings: '',
        financialGoal: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const isFormValid = 
        input.name.trim() && 
        input.age && 
        input.monthlyIncome && 
        input.monthlyExpenses && 
        input.currentSavings &&
        input.financialGoal.trim() &&
        parseInt(input.age) > 0 &&
        parseFloat(input.monthlyIncome) >= 0 &&
        parseFloat(input.monthlyExpenses) >= 0 &&
        parseFloat(input.currentSavings) >= 0;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isFormValid) {
            onGenerate({
                name: input.name.trim(),
                age: parseInt(input.age),
                monthlyIncome: parseFloat(input.monthlyIncome),
                monthlyExpenses: parseFloat(input.monthlyExpenses),
                currentSavings: parseFloat(input.currentSavings),
                financialGoal: input.financialGoal.trim()
            });
        }
    };

    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out]">
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
            <div className="p-6 bg-white rounded-xl shadow-soft max-w-md mx-auto mt-4">
                <div className="text-center mb-6">
                    <div className="mx-auto bg-gradient-to-br from-gold-light to-saffron text-celestial-navy w-16 h-16 rounded-full flex items-center justify-center mb-4">
                        <MoneyCalculatorIcon className="w-10 h-10"/>
                    </div>
                    <h2 className="text-2xl font-bold text-celestial-navy mb-1">Financial Astrology</h2>
                    <p className="text-gray-500">Get insights into your financial future.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                           <label htmlFor="name" className="block text-sm font-bold text-celestial-navy mb-1">Name</label>
                            <input type="text" name="name" id="name" value={input.name} onChange={handleChange} required placeholder="Your Name" className="mt-1 block w-full px-4 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy" />
                        </div>
                        <div>
                           <label htmlFor="age" className="block text-sm font-bold text-celestial-navy mb-1">Age</label>
                            <input type="number" name="age" id="age" value={input.age} onChange={handleChange} required placeholder="e.g. 30" className="mt-1 block w-full px-4 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="monthlyIncome" className="block text-sm font-bold text-celestial-navy mb-1">Monthly Income (₹)</label>
                            <input type="number" name="monthlyIncome" id="monthlyIncome" value={input.monthlyIncome} onChange={handleChange} required placeholder="e.g. 50000" className="mt-1 block w-full px-4 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy" />
                        </div>
                        <div>
                            <label htmlFor="monthlyExpenses" className="block text-sm font-bold text-celestial-navy mb-1">Monthly Expenses (₹)</label>
                            <input type="number" name="monthlyExpenses" id="monthlyExpenses" value={input.monthlyExpenses} onChange={handleChange} required placeholder="e.g. 30000" className="mt-1 block w-full px-4 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy" />
                        </div>
                    </div>
                     <div>
                        <label htmlFor="currentSavings" className="block text-sm font-bold text-celestial-navy mb-1">Current Savings (₹)</label>
                        <input type="number" name="currentSavings" id="currentSavings" value={input.currentSavings} onChange={handleChange} required placeholder="e.g. 200000" className="mt-1 block w-full px-4 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy" />
                    </div>
                     <div>
                        <label htmlFor="financialGoal" className="block text-sm font-bold text-celestial-navy mb-1">Primary Financial Goal</label>
                        <input type="text" name="financialGoal" id="financialGoal" value={input.financialGoal} onChange={handleChange} required placeholder="e.g. Buy a new car, Retirement" className="mt-1 block w-full px-4 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy" />
                    </div>
                    <button
                        type="submit"
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                        disabled={!isFormValid}
                    >
                        Calculate Financial Future
                    </button>
                </form>
            </div>
        </div>
    );
};

export default MoneyCalculatorForm;