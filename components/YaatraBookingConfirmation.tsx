import React from 'react';
import type { YaatraBookingDetails } from '../types';

interface YaatraBookingConfirmationProps {
    bookingDetails: YaatraBookingDetails;
    onGoHome: () => void;
}

const YaatraBookingConfirmation: React.FC<YaatraBookingConfirmationProps> = ({ bookingDetails, onGoHome }) => {
    
    const formattedDate = new Date(bookingDetails.travelDate + 'T00:00:00').toLocaleDateString('en-US', { 
        year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' 
    });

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
                <h2 className="text-2xl font-bold text-celestial-navy mb-2">Booking Confirmed!</h2>
                <p className="text-gray-600">
                    Your spiritual journey awaits, <span className="font-semibold text-celestial-navy">{bookingDetails.name}</span>.
                </p>
                <div className="mt-6 p-4 bg-cosmic-latte border border-gray-200 rounded-lg text-left text-sm space-y-2">
                    <p className="font-bold text-celestial-navy text-base">Booking Summary:</p>
                    <div>
                        <span className="font-semibold text-gray-500 w-24 inline-block">Yaatra:</span> 
                        <span className="ml-2 text-celestial-navy font-medium">{bookingDetails.yaatra.name}</span>
                    </div>
                     <div>
                        <span className="font-semibold text-gray-500 w-24 inline-block">Travelers:</span> 
                        <span className="ml-2 text-celestial-navy font-medium">{bookingDetails.numberOfTravelers}</span>
                    </div>
                    <div>
                        <span className="font-semibold text-gray-500 w-24 inline-block">Travel Date:</span> 
                        <span className="ml-2 text-celestial-navy font-medium">{formattedDate}</span>
                    </div>
                </div>
                <p className="text-gray-600 mt-4 text-center text-sm leading-relaxed">
                    Our team will contact you shortly with the detailed itinerary and next steps.
                    <br/>
                    Prepare for a blessed journey!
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

export default YaatraBookingConfirmation;
