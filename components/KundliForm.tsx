import React, { useState } from 'react';
import type { KundliInput } from '../types';
import KundliIcon from './icons/KundliIcon';

interface KundliFormProps {
    onGenerate: (details: KundliInput) => void;
}

const KundliForm: React.FC<KundliFormProps> = ({ onGenerate }) => {
    const [details, setDetails] = useState<KundliInput>({ name: '', date: '', time: '', place: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setDetails({
            ...details,
            [e.target.name]: e.target.value,
        });
    };

    const isFormValid = details.name.trim() && details.date && details.time && details.place.trim();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isFormValid) {
            onGenerate(details);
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
            <div className="p-4 sm:p-6 bg-white rounded-xl shadow-soft max-w-md mx-auto mt-4">
                <div className="text-center mb-6">
                    <div className="mx-auto bg-gradient-to-br from-gold-light to-saffron text-celestial-navy w-16 h-16 rounded-full flex items-center justify-center mb-4">
                        <KundliIcon className="w-10 h-10"/>
                    </div>
                    <h2 className="text-2xl font-bold text-celestial-navy mb-1">Generate Free Kundli</h2>
                    <p className="text-gray-500">Enter your birth details for a personalized astrological report.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-bold text-celestial-navy mb-1">Full Name</label>
                        <input type="text" name="name" value={details.name} onChange={handleChange} required placeholder="Full Name" className="mt-1 block w-full px-3 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy" />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-celestial-navy mb-1">Place of Birth</label>
                        <input type="text" name="place" value={details.place} onChange={handleChange} required placeholder="e.g. Delhi, India" className="mt-1 block w-full px-3 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-bold text-celestial-navy mb-1">Birth Date</label>
                            <input type="date" name="date" value={details.date} onChange={handleChange} required className="mt-1 block w-full px-3 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy" max={new Date().toISOString().split("T")[0]} />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-celestial-navy mb-1">Birth Time</label>
                            <input type="time" name="time" value={details.time} onChange={handleChange} required className="mt-1 block w-full px-3 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy" />
                        </div>
                    </div>
                     <button
                        type="submit"
                        disabled={!isFormValid}
                        className="w-full mt-6 flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                    >
                        Generate Kundli
                    </button>
                </form>
            </div>
        </div>
    );
};

export default KundliForm;