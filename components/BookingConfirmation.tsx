
import React from 'react';
import type { BookingDetails } from '../types';

// FIX: Define the BookingConfirmationProps interface to resolve the TypeScript error.
interface BookingConfirmationProps {
    bookingDetails: BookingDetails;
    onGoHome: () => void;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ bookingDetails, onGoHome }) => {
    
    const formattedDate = new Date(bookingDetails.date + 'T00:00:00').toLocaleDateString('en-US', { 
        year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' 
    });
    
    const formattedTime = new Date('1970-01-01T' + bookingDetails.time).toLocaleTimeString('en-US', {
        hour: 'numeric', minute: 'numeric', hour12: true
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
                    Thank you, <span className="font-semibold text-celestial-navy">{bookingDetails.name}</span>.
                </p>
                <div className="mt-6 p-4 bg-cosmic-latte border border-gray-200 rounded-lg text-left text-sm space-y-2">
                    <p className="font-bold text-celestial-navy text-base">Booking Summary:</p>
                    <div>
                        <span className="font-semibold text-gray-500 w-16 inline-block">Pooja:</span> 
                        <span className="ml-2 text-celestial-navy font-medium">{bookingDetails.pooja.name}</span>
                    </div>
                     <div>
                        <span className="font-semibold text-gray-500 w-16 inline-block">Gotra:</span> 
                        <span className="ml-2 text-celestial-navy font-medium">{bookingDetails.gotra}</span>
                    </div>
                    <div>
                        <span className="font-semibold text-gray-500 w-16 inline-block">Date:</span> 
                        <span className="ml-2 text-celestial-navy font-medium">{formattedDate}</span>
                    </div>
                    <div>
                        <span className="font-semibold text-gray-500 w-16 inline-block">Time:</span> 
                        <span className="ml-2 text-celestial-navy font-medium">{formattedTime}</span>
                    </div>
                </div>
                <p className="text-gray-600 mt-4 text-center text-sm leading-relaxed">
                    Your request has been received. Our priests will perform the Pooja on your behalf.
                    <br/>
                    May you receive divine blessings!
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

export default BookingConfirmation;
