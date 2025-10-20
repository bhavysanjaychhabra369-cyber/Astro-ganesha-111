import React, { useState, useMemo } from 'react';
import { MY_BOOKINGS } from '../constants';
import type { MyBooking } from '../types';
import BookingsIcon from './icons/BookingsIcon';

type BookingStatusFilter = 'All' | 'Upcoming' | 'Completed' | 'Cancelled';

const getStatusClass = (status: MyBooking['status']) => {
    switch (status) {
        case 'Upcoming': return 'bg-blue-100 text-blue-800';
        case 'Completed': return 'bg-green-100 text-green-800';
        case 'Cancelled': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const getTypeClass = (type: MyBooking['type']) => {
    switch (type) {
        case 'Pooja': return 'bg-orange-100 text-orange-800';
        case 'Yaatra': return 'bg-purple-100 text-purple-800';
        case 'Sewa Donation': return 'bg-pink-100 text-pink-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};


const MyBookingsPage: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState<BookingStatusFilter>('All');

    const filteredBookings = useMemo(() => {
        if (activeFilter === 'All') return MY_BOOKINGS;
        return MY_BOOKINGS.filter(booking => booking.status === activeFilter);
    }, [activeFilter]);

    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out] space-y-4">
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            {/* Filter Tabs */}
            <div className="flex justify-center bg-white/70 rounded-full p-1 shadow-inner gap-1 backdrop-blur-sm sticky top-2 z-10">
                {(['All', 'Upcoming', 'Completed', 'Cancelled'] as BookingStatusFilter[]).map(status => (
                    <button
                        key={status}
                        onClick={() => setActiveFilter(status)}
                        className={`relative z-10 flex-1 py-1.5 px-2 text-xs font-bold rounded-full transition-colors duration-300 ${activeFilter === status ? 'bg-celestial-navy text-white shadow' : 'text-celestial-navy/70'}`}
                    >
                        {status}
                    </button>
                ))}
            </div>

            {/* Bookings List */}
            {filteredBookings.length > 0 ? (
                <div className="space-y-4">
                    {filteredBookings.map(booking => (
                        <div key={booking.id} className="bg-white rounded-xl shadow-soft flex items-center p-3 gap-4">
                            <img src={booking.imageUrl} alt={booking.name} className="w-20 h-20 rounded-lg object-cover" />
                            <div className="flex-grow">
                                <div className="flex justify-between items-start mb-1">
                                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${getTypeClass(booking.type)}`}>
                                        {booking.type}
                                    </span>
                                    <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${getStatusClass(booking.status)}`}>
                                        {booking.status}
                                    </span>
                                </div>
                                <h3 className="font-bold text-celestial-navy text-sm">{booking.name}</h3>
                                <p className="text-xs text-gray-500">Date: {new Date(booking.date + 'T00:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' })}</p>
                                <p className="text-md font-bold text-saffron mt-1">{booking.amount}</p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-80 text-center p-4">
                    <BookingsIcon className="h-20 w-20 text-gray-300 mb-4" />
                    <h2 className="text-xl font-bold text-celestial-navy">No Bookings Found</h2>
                    <p className="text-gray-500 mt-1">You have no {activeFilter !== 'All' ? activeFilter.toLowerCase() : ''} bookings yet.</p>
                </div>
            )}
        </div>
    );
};

export default MyBookingsPage;