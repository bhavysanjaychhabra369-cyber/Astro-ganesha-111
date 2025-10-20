import React, { useState } from 'react';
// FIX: Import the now-exported `KundliInput` type.
import type { KundliInput, MatchMakingInput } from '../types';
import MatchMakingIcon from './icons/MatchMakingIcon';
import LinkIcon from './icons/LinkIcon';

interface MatchMakingFormProps {
    onGenerate: (details: MatchMakingInput) => void;
}

const PartnerInput: React.FC<{
    title: string;
    partnerData: KundliInput;
    setPartnerData: React.Dispatch<React.SetStateAction<KundliInput>>;
}> = ({ title, partnerData, setPartnerData }) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setPartnerData({
            ...partnerData,
            [e.target.name]: e.target.value,
        });
    };

    return (
        <div className="p-4 bg-cosmic-latte/60 rounded-lg border border-gold-light/30">
            <h3 className="font-bold text-lg text-celestial-navy mb-4 text-center">{title}</h3>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-bold text-celestial-navy mb-1">Full Name</label>
                    <input type="text" name="name" value={partnerData.name} onChange={handleChange} required placeholder="Full Name" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-saffron focus:border-saffron sm:text-sm text-celestial-navy" />
                </div>
                 <div>
                    <label className="block text-sm font-bold text-celestial-navy mb-1">Place of Birth</label>
                    <input type="text" name="place" value={partnerData.place} onChange={handleChange} required placeholder="e.g. Delhi, India" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-saffron focus:border-saffron sm:text-sm text-celestial-navy" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <div>
                        <label className="block text-sm font-bold text-celestial-navy mb-1">Birth Date</label>
                        <input type="date" name="date" value={partnerData.date} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-saffron focus:border-saffron sm:text-sm text-celestial-navy" max={new Date().toISOString().split("T")[0]} />
                    </div>
                    <div>
                        <label className="block text-sm font-bold text-celestial-navy mb-1">Birth Time</label>
                        <input type="time" name="time" value={partnerData.time} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-saffron focus:border-saffron sm:text-sm text-celestial-navy" />
                    </div>
                </div>
            </div>
        </div>
    );
};

const MatchMakingForm: React.FC<MatchMakingFormProps> = ({ onGenerate }) => {
    const [partner1, setPartner1] = useState<KundliInput>({ name: '', date: '', time: '', place: '' });
    const [partner2, setPartner2] = useState<KundliInput>({ name: '', date: '', time: '', place: '' });

    const isFormValid = 
        partner1.name.trim() && partner1.date && partner1.time && partner1.place.trim() &&
        partner2.name.trim() && partner2.date && partner2.time && partner2.place.trim();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isFormValid) {
            onGenerate({ partner1, partner2 });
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
                        <MatchMakingIcon className="w-10 h-10"/>
                    </div>
                    <h2 className="text-2xl font-bold text-celestial-navy mb-1">Horoscope Matching</h2>
                    <p className="text-gray-500">Enter birth details to check cosmic compatibility.</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <PartnerInput title="Partner 1 Details" partnerData={partner1} setPartnerData={setPartner1} />
                    
                    <div className="flex justify-center my-2">
                        <LinkIcon className="w-8 h-8 text-saffron" />
                    </div>

                    <PartnerInput title="Partner 2 Details" partnerData={partner2} setPartnerData={setPartner2} />
                    
                    <button
                        type="submit"
                        disabled={!isFormValid}
                        className="w-full mt-6 flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                    >
                        Check Compatibility
                    </button>
                </form>
            </div>
        </div>
    );
};

export default MatchMakingForm;