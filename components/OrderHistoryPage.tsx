import React, { useState, useMemo } from 'react';
import { ORDER_HISTORY } from '../constants';
import type { Order } from '../types';
import PackageIcon from './icons/PackageIcon';

type OrderStatus = 'All' | 'Delivered' | 'Processing' | 'Cancelled';

const OrderHistoryPage: React.FC = () => {
    const [activeFilter, setActiveFilter] = useState<OrderStatus>('All');

    const filteredOrders = useMemo(() => {
        if (activeFilter === 'All') return ORDER_HISTORY;
        return ORDER_HISTORY.filter(order => order.status === activeFilter);
    }, [activeFilter]);
    
    const getStatusClass = (status: Order['status']) => {
        switch (status) {
            case 'Delivered': return 'bg-green-100 text-green-800';
            case 'Processing': return 'bg-yellow-100 text-yellow-800';
            case 'Cancelled': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out] space-y-4">
             <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            {/* Filter Tabs */}
            <div className="flex justify-center bg-white/70 rounded-full p-1 shadow-inner gap-1 backdrop-blur-sm">
                {(['All', 'Delivered', 'Processing', 'Cancelled'] as OrderStatus[]).map(status => (
                    <button
                        key={status}
                        onClick={() => setActiveFilter(status)}
                        className={`relative z-10 flex-1 py-1.5 px-2 text-sm font-bold rounded-full transition-colors duration-300 ${activeFilter === status ? 'bg-celestial-navy text-white shadow' : 'text-celestial-navy/70'}`}
                    >
                        {status}
                    </button>
                ))}
            </div>

            {/* Orders List */}
            {filteredOrders.length > 0 ? (
                <div className="space-y-4">
                    {filteredOrders.map(order => (
                        <div key={order.id} className="bg-white rounded-xl shadow-soft overflow-hidden">
                            <div className="p-3 bg-cosmic-latte/60 flex justify-between items-center text-sm border-b">
                                <div>
                                    <p className="font-bold text-celestial-navy">Order ID: {order.id}</p>
                                    <p className="text-xs text-gray-500">{order.date}</p>
                                </div>
                                <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${getStatusClass(order.status)}`}>
                                    {order.status}
                                </span>
                            </div>
                            <div className="p-3 space-y-2">
                                {order.items.map(item => (
                                    <div key={item.id} className="flex items-center gap-3">
                                        <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded-md object-cover" />
                                        <div className="flex-grow">
                                            <p className="text-xs font-bold text-celestial-navy">{item.name}</p>
                                            <p className="text-xs text-gray-500">Qty: {item.quantity}</p>
                                        </div>
                                        <p className="text-xs font-semibold text-celestial-navy">{item.price}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="p-3 bg-cosmic-latte/60 border-t flex justify-between items-center">
                                 <p className="text-sm font-bold text-celestial-navy">Total: ₹{order.totalAmount.toFixed(2)}</p>
                                <div className="flex gap-2">
                                    <button className="text-xs font-bold bg-white text-celestial-navy px-3 py-1.5 rounded-md border border-gray-300 hover:bg-gray-50">View Details</button>
                                    <button className="text-xs font-bold bg-celestial-navy text-white px-3 py-1.5 rounded-md hover:opacity-90">Track Order</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                 <div className="flex flex-col items-center justify-center h-80 text-center p-4">
                    <PackageIcon className="h-20 w-20 text-gray-300 mb-4" />
                    <h2 className="text-xl font-bold text-celestial-navy">No Orders Found</h2>
                    <p className="text-gray-500 mt-1">You haven't placed any orders in this category yet.</p>
                </div>
            )}
        </div>
    );
};

export default OrderHistoryPage;