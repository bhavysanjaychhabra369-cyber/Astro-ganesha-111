import React from 'react';
import type { SewaDonationDetails } from '../types';

interface SewaConfirmationProps {
    donationDetails: SewaDonationDetails;
    onGoHome: () => void;
}

const SewaConfirmation: React.FC<SewaConfirmationProps> = ({ donationDetails, onGoHome }) => {
    
    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out]">
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>
            <div className="p-6 bg-white rounded-xl shadow-soft max-w-md mx-auto mt-4 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-celestial-navy mb-2">Thank You For Your Contribution!</h2>
                <p className="text-gray-600">
                    Your selfless act of Sewa has been received, <span className="font-semibold text-celestial-navy">{donationDetails.name}</span>.
                </p>
                <div className="mt-6 p-4 bg-cosmic-latte border border-gray-200 rounded-lg text-left text-sm space-y-2">
                    <p className="font-bold text-celestial-navy text-base">Donation Summary:</p>
                    <div>
                        <span className="font-semibold text-gray-500 w-20 inline-block">Sewa:</span> 
                        <span className="ml-2 text-celestial-navy font-medium">{donationDetails.sewa.name}</span>
                    </div>
                     <div>
                        <span className="font-semibold text-gray-500 w-20 inline-block">Amount:</span> 
                        <span className="ml-2 text-celestial-navy font-bold">₹{donationDetails.amount}</span>
                    </div>
                    <div>
                        <span className="font-semibold text-gray-500 w-20 inline-block">Name:</span> 
                        <span className="ml-2 text-celestial-navy font-medium">{donationDetails.name} ({donationDetails.gotra})</span>
                    </div>
                </div>
                <p className="text-gray-600 mt-4 text-center text-sm leading-relaxed">
                    Your donation will make a real difference.
                    <br/>
                    May the divine bless you for your kindness and generosity!
                </p>
                <button
                    onClick={onGoHome}
                    className="mt-6 w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy transition-colors"
                >
                    Back to Home
                </button>
            </div>
        </div>
    );
};

export default SewaConfirmation;
