import React, { useState } from 'react';
import type { Yaatra, YaatraBookingDetails } from '../types';

interface YaatraBookingFormProps {
    yaatra: Yaatra;
    onConfirmBooking: (details: YaatraBookingDetails) => void;
}

const YaatraBookingForm: React.FC<YaatraBookingFormProps> = ({ yaatra, onConfirmBooking }) => {
    const [name, setName] = useState('');
    const [travelDate, setTravelDate] = useState('');
    const [numberOfTravelers, setNumberOfTravelers] = useState(1);
    const [phone, setPhone] = useState('');

    const isFormValid = name.trim() && travelDate && numberOfTravelers > 0 && phone.trim().length >= 10;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isFormValid) {
            onConfirmBooking({ yaatra, name, travelDate, numberOfTravelers, phone });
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
                    <h2 className="text-2xl font-bold text-celestial-navy mb-1">Enter Traveler Details</h2>
                    <p className="text-lg font-semibold text-saffron">{yaatra.name}</p>
                </div>
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label htmlFor="name" className="block text-sm font-bold text-celestial-navy mb-1">Lead Traveler's Name</label>
                        <input
                            type="text" id="name" value={name} onChange={(e) => setName(e.target.value)}
                            required placeholder="e.g. Rohan Mehra"
                            className="mt-1 block w-full px-4 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy"
                        />
                    </div>
                     <div>
                        <label htmlFor="phone" className="block text-sm font-bold text-celestial-navy mb-1">Contact Number</label>
                        <input
                            type="tel" id="phone" value={phone} onChange={(e) => setPhone(e.target.value)}
                            required placeholder="e.g. 9876543210"
                            className="mt-1 block w-full px-4 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy"
                        />
                    </div>
                     <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="travelDate" className="block text-sm font-bold text-celestial-navy mb-1">Travel Date</label>
                            <input
                                type="date" id="travelDate" value={travelDate} onChange={(e) => setTravelDate(e.target.value)}
                                required
                                className="mt-1 block w-full px-4 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy"
                                min={new Date().toISOString().split("T")[0]}
                            />
                        </div>
                         <div>
                            <label htmlFor="numberOfTravelers" className="block text-sm font-bold text-celestial-navy mb-1">No. of Travelers</label>
                            <input
                                type="number" id="numberOfTravelers" value={numberOfTravelers} onChange={(e) => setNumberOfTravelers(parseInt(e.target.value))}
                                required min="1"
                                className="mt-1 block w-full px-4 py-2.5 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy"
                            />
                        </div>
                    </div>
                    <button
                        type="submit"
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                        disabled={!isFormValid}
                    >
                        Confirm Booking
                    </button>
                </form>
            </div>
        </div>
    );
};

export default YaatraBookingForm;