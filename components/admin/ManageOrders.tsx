import React, { useState } from 'react';
import { ORDER_HISTORY } from '../../constants';
import type { Order } from '../../types';

const getStatusClass = (status: Order['status']) => {
    switch (status) {
        case 'Delivered': return 'bg-green-100 text-green-800';
        case 'Processing': return 'bg-yellow-100 text-yellow-800';
        case 'Cancelled': return 'bg-red-100 text-red-800';
        default: return 'bg-gray-100 text-gray-800';
    }
};

const ManageOrders: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>(ORDER_HISTORY);

    return (
        <div className="p-4 bg-white rounded-xl shadow-soft">
             <h3 className="font-bold text-lg text-celestial-navy mb-3">All Shop Orders ({orders.length})</h3>
             <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2">
                {orders.map(order => (
                    <div key={order.id} className="p-3 bg-cosmic-latte/50 rounded-lg border border-gold-light/20">
                        <div className="flex justify-between items-start">
                             <div>
                                <p className="font-bold text-celestial-navy">{order.id}</p>
                                <p className="text-xs text-gray-500">{order.date}</p>
                            </div>
                            <span className={`px-2 py-0.5 text-[10px] font-bold rounded-full ${getStatusClass(order.status)}`}>
                                {order.status}
                            </span>
                        </div>
                        <div className="text-xs text-gray-600 mt-2">
                             {order.items.map(item => (
                                <p key={item.id}>{item.name} x {item.quantity}</p>
                             ))}
                        </div>
                        <div className="flex justify-between items-center mt-2 pt-2 border-t border-gold-light/30">
                            <p className="font-bold text-md text-celestial-navy">₹{order.totalAmount.toFixed(2)}</p>
                            <div className="flex gap-2">
                                <button className="text-xs font-bold bg-white text-celestial-navy px-2 py-1 rounded border border-gray-300 hover:bg-gray-50">Mark Shipped</button>
                                <button className="text-xs font-bold bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">Cancel</button>
                            </div>
                        </div>
                    </div>
                ))}
             </div>
        </div>
    );
};

export default ManageOrders;