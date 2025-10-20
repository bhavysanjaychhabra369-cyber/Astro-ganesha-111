import React, { useState } from 'react';
import type { Sewa, SewaDonationDetails } from '../types';
import DonationIcon from './icons/DonationIcon';

const amountOptions = [101, 251, 501, 1100];

// FIX: Define the SewaDonationFormProps interface to resolve the TypeScript error.
interface SewaDonationFormProps {
    sewa: Sewa;
    onConfirmDonation: (details: SewaDonationDetails) => void;
}

const SewaDonationForm: React.FC<SewaDonationFormProps> = ({ sewa, onConfirmDonation }) => {
    const [name, setName] = useState('');
    const [gotra, setGotra] = useState('');
    const [amount, setAmount] = useState<number>(amountOptions[1]);
    const [customAmount, setCustomAmount] = useState('');

    const isCustom = !amountOptions.includes(amount);

    const handleAmountSelect = (selectedAmount: number) => {
        setAmount(selectedAmount);
        setCustomAmount('');
    };

    const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setCustomAmount(value);
        if (value && !isNaN(Number(value))) {
            setAmount(Number(value));
        } else {
            // Select a default if custom is cleared or invalid
            setAmount(amountOptions[1]);
        }
    };

    const isFormValid = name.trim() && gotra.trim() && amount > 0;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isFormValid) {
            onConfirmDonation({ sewa, name, gotra, amount });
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
                        <DonationIcon className="w-10 h-10"/>
                    </div>
                    <h2 className="text-2xl font-bold text-celestial-navy mb-1">Make a Donation</h2>
                    <p className="text-lg font-semibold text-saffron">{sewa.name}</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-bold text-celestial-navy mb-2">Select Amount (₹)</label>
                        <div className="grid grid-cols-2 gap-3">
                            {amountOptions.map(opt => (
                                <button
                                    key={opt} type="button" onClick={() => handleAmountSelect(opt)}
                                    className={`py-3 px-4 rounded-lg font-bold border-2 transition-colors ${amount === opt && !isCustom ? 'bg-celestial-navy text-white border-celestial-navy' : 'bg-cosmic-latte border-gray-300 text-celestial-navy'}`}
                                >
                                    ₹{opt}
                                </button>
                            ))}
                        </div>
                        <input
                            type="number"
                            value={customAmount} onChange={handleCustomAmountChange}
                            placeholder="Or enter custom amount"
                            className={`mt-3 block w-full px-4 py-2.5 bg-cosmic-latte border-2 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 sm:text-sm transition text-celestial-navy ${isCustom ? 'border-celestial-navy' : 'border-gray-300'}`}
                        />
                    </div>

                    <div>
                        <label htmlFor="name" className="block text-sm font-bold text-celestial-navy mb-1">Your Name</label>
                        <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="e.g., Priya Sharma"
                            className="mt-1 block w-full px-4 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy" />
                    </div>
                    <div>
                        <label htmlFor="gotra" className="block text-sm font-bold text-celestial-navy mb-1">Gotra (for blessings)</label>
                        <input type="text" id="gotra" value={gotra} onChange={(e) => setGotra(e.target.value)} required placeholder="e.g., Bharadwaj"
                            className="mt-1 block w-full px-4 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy" />
                    </div>
                    
                    <button type="submit"
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                        disabled={!isFormValid}>
                        Proceed to Pay ₹{amount}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SewaDonationForm;