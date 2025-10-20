import React, { useState } from 'react';
import { WALLET_TRANSACTIONS } from '../constants';
import WalletIcon from './icons/WalletIcon';
import ArrowUpCircleIcon from './icons/ArrowUpCircleIcon';
import ArrowDownCircleIcon from './icons/ArrowDownCircleIcon';

const amountOptions = [500, 1000, 2000, 5000];

const MyWalletPage: React.FC = () => {
    const [addAmount, setAddAmount] = useState(amountOptions[1]);
    const [customAmount, setCustomAmount] = useState('');

    const currentBalance = WALLET_TRANSACTIONS.reduce((acc, t) => {
        return t.type === 'credit' ? acc + t.amount : acc - t.amount;
    }, 0);

    const isCustom = !amountOptions.includes(addAmount);

    const handleAmountSelect = (selectedAmount: number) => {
        setAddAmount(selectedAmount);
        setCustomAmount('');
    };

    const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setCustomAmount(value);
        if (value && !isNaN(Number(value))) {
            setAddAmount(Number(value));
        } else {
            setAddAmount(amountOptions[1]);
        }
    };

    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out] space-y-6">
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            {/* Balance Card */}
            <div className="p-6 bg-gradient-to-br from-celestial-navy to-indigo-800 rounded-2xl shadow-xl text-white text-center">
                <p className="font-semibold text-sm text-gold-light uppercase tracking-wider">Current Balance</p>
                <p className="text-5xl font-bold mt-2">₹{currentBalance.toLocaleString('en-IN')}</p>
            </div>
            
            {/* Add Money Section */}
            <div className="p-4 bg-white rounded-xl shadow-soft">
                <h3 className="font-bold text-lg text-celestial-navy mb-3 text-center">Add Money to Wallet</h3>
                <div className="grid grid-cols-2 gap-3">
                    {amountOptions.map(opt => (
                        <button
                            key={opt} type="button" onClick={() => handleAmountSelect(opt)}
                            className={`py-3 px-4 rounded-lg font-bold border-2 transition-colors ${addAmount === opt && !isCustom ? 'bg-celestial-navy text-white border-celestial-navy' : 'bg-cosmic-latte border-gray-300 text-celestial-navy'}`}
                        >
                            + ₹{opt}
                        </button>
                    ))}
                </div>
                <input
                    type="number" value={customAmount} onChange={handleCustomAmountChange}
                    placeholder="Or enter custom amount"
                    className={`mt-3 block w-full px-4 py-2.5 bg-cosmic-latte border-2 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 sm:text-sm transition text-celestial-navy ${isCustom ? 'border-celestial-navy' : 'border-gray-300'}`}
                />
                <button
                    className="mt-4 w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy transition-all duration-300 transform active:scale-95"
                >
                    <WalletIcon className="w-6 h-6 mr-2" />
                    Add ₹{addAmount}
                </button>
            </div>
            
            {/* Recent Transactions */}
            <div>
                 <h3 className="text-xl font-bold text-celestial-navy mb-2">Recent Transactions</h3>
                 <div className="bg-white rounded-xl shadow-soft p-2 space-y-1">
                    {WALLET_TRANSACTIONS.map(t => (
                        <div key={t.id} className="flex items-center p-2 rounded-lg hover:bg-gold-light/10">
                            <div className="mr-3">
                                {t.type === 'credit' 
                                    ? <ArrowUpCircleIcon className="w-8 h-8 text-green-500"/> 
                                    : <ArrowDownCircleIcon className="w-8 h-8 text-red-500"/>
                                }
                            </div>
                            <div className="flex-grow">
                                <p className="font-bold text-celestial-navy text-sm">{t.description}</p>
                                <p className="text-xs text-gray-500">{t.date}</p>
                            </div>
                            <div className="text-right">
                                <p className={`font-bold text-md ${t.type === 'credit' ? 'text-green-600' : 'text-red-600'}`}>
                                    {t.type === 'credit' ? '+' : '-'} ₹{t.amount}
                                </p>
                                 <p className={`text-xs font-semibold ${
                                     t.status === 'Success' ? 'text-green-500' : 
                                     t.status === 'Pending' ? 'text-yellow-500' : 'text-red-500'}`
                                 }>
                                     {t.status}
                                 </p>
                            </div>
                        </div>
                    ))}
                 </div>
            </div>
        </div>
    );
};

export default MyWalletPage;