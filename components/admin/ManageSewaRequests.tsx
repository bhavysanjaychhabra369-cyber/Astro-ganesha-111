import React, { useState, useMemo } from 'react';
import { MY_BOOKINGS } from '../../constants';
import type { MyBooking } from '../../types';

const getStatusClass = (status: MyBooking['status']) => {
    switch (status) {
        case 'Upcoming': return 'bg-blue-100 text-blue-800';
        case 'Completed': return 'bg-green-100 text-green-800';
        case 'Cancelled': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const ManageSewaRequests: React.FC = () => {
    const sewaRequests = useMemo(() => MY_BOOKINGS.filter(b => b.type === 'Sewa Donation'), []);
    const [requests, setRequests] = useState(sewaRequests);

    return (
        <div className="p-4 bg-white rounded-xl shadow-soft">
             <h3 className="font-bold text-lg text-celestial-navy mb-3">All Sewa Donations ({requests.length})</h3>
             <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2">
                {requests.map(request => (
                    <div key={request.id} className="p-3 bg-cosmic-latte/50 rounded-lg border border-gold-light/20">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="font-bold text-celestial-navy">{request.name}</p>
                                <p className="text-xs text-gray-500">Request ID: {request.id}</p>
                                <p className="text-xs text-gray-500">Date: {request.date}</p>
                            </div>
                            <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${getStatusClass(request.status)}`}>
                                {request.status}
                            </span>
                        </div>
                        <div className="flex justify-between items-center mt-2 pt-2 border-t border-gold-light/30">
                            <p className="font-bold text-md text-celestial-navy">{request.amount}</p>
                            <button className="text-xs font-bold bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600">Acknowledge</button>
                        </div>
                    </div>
                ))}
             </div>
        </div>
    );
};

export default ManageSewaRequests;