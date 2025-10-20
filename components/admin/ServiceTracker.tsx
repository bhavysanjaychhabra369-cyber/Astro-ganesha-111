import React, { useEffect, useState } from 'react';
import { MY_BOOKINGS, ORDER_HISTORY } from '../../constants';
import BookingsIcon from '../icons/BookingsIcon';
import PackageIcon from '../icons/PackageIcon';
import WalletIcon from '../icons/WalletIcon';
import ChartBarIcon from '../icons/ChartBarIcon';

const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; }> = ({ title, value, icon }) => (
    <div className="bg-white p-4 rounded-xl shadow-soft">
        <div className="flex items-center gap-4">
            <div className="bg-cosmic-latte text-celestial-navy p-3 rounded-full">{icon}</div>
            <div>
                <p className="text-sm text-gray-500 font-semibold">{title}</p>
                <p className="text-2xl font-bold text-celestial-navy">{value}</p>
            </div>
        </div>
    </div>
);

interface BarChartProps {
    title: string;
    data: { label: string; value: number; color: string }[];
}

const BarChart: React.FC<BarChartProps> = ({ title, data }) => {
    const [animate, setAnimate] = useState(false);
    
    useEffect(() => {
        // Trigger animation shortly after mount
        const timer = setTimeout(() => setAnimate(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const maxValue = Math.max(...data.map(item => item.value), 1); // Avoid division by zero

    return (
        <div className="bg-white p-4 rounded-xl shadow-soft">
            <h4 className="font-bold text-lg text-celestial-navy mb-4">{title}</h4>
            <div className="h-48 flex items-end justify-around gap-4 border-l border-b border-gray-200 pl-2 pb-2">
                {data.map(item => (
                    <div key={item.label} className="w-full flex flex-col items-center">
                        <p className="text-sm font-bold text-celestial-navy">{item.value.toLocaleString('en-IN')}</p>
                        <div
                            className={`w-full ${item.color} rounded-t-md mt-1 transition-all duration-1000 ease-out origin-bottom`}
                            style={{ 
                                height: animate ? `${(item.value / maxValue) * 100}%` : '0%',
                            }}
                        ></div>
                        <p className="text-xs font-semibold text-gray-500 mt-2">{item.label}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};


const ServiceTracker: React.FC = () => {
    const totalBookings = MY_BOOKINGS.length;
    const totalOrders = ORDER_HISTORY.length;
    
    const parseAmount = (amount: string): number => {
        return parseFloat(amount.replace('₹', '').replace(',', ''));
    };

    const totalBookingRevenue = MY_BOOKINGS.reduce((acc, booking) => {
        if (booking.status !== 'Cancelled') {
            return acc + parseAmount(booking.amount);
        }
        return acc;
    }, 0);

    const totalOrderRevenue = ORDER_HISTORY.reduce((acc, order) => {
         if (order.status !== 'Cancelled') {
            return acc + order.totalAmount;
        }
        return acc;
    }, 0);

    const totalRevenue = totalBookingRevenue + totalOrderRevenue;

    const recentActivity = [...MY_BOOKINGS, ...ORDER_HISTORY]
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, 5);

    const volumeData = [
        { label: 'Bookings', value: totalBookings, color: 'bg-blue-400' },
        { label: 'Orders', value: totalOrders, color: 'bg-green-400' },
    ];

    const revenueData = [
        { label: 'Bookings', value: totalBookingRevenue, color: 'bg-orange-400' },
        { label: 'Orders', value: totalOrderRevenue, color: 'bg-purple-400' },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Total Bookings" value={String(totalBookings)} icon={<BookingsIcon className="w-6 h-6" />} />
                <StatCard title="Total Orders" value={String(totalOrders)} icon={<PackageIcon className="w-6 h-6" />} />
                <StatCard title="Total Revenue" value={`₹${totalRevenue.toLocaleString('en-IN')}`} icon={<WalletIcon className="w-6 h-6" />} />
            </div>

            <div>
                <h3 className="text-xl font-bold text-celestial-navy/80 mb-3 flex items-center gap-2">
                    <ChartBarIcon className="w-6 h-6" />
                    Visual Analytics
                </h3>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                    <BarChart title="Volume Overview" data={volumeData} />
                    <BarChart title="Revenue Overview (₹)" data={revenueData} />
                </div>
            </div>

            <div className="p-4 bg-white rounded-xl shadow-soft">
                 <h3 className="font-bold text-lg text-celestial-navy mb-3">Recent Activity</h3>
                 <div className="space-y-3">
                    {recentActivity.map((activity) => {
                        if ('type' in activity) { // It's a booking
                            return (
                                <div key={`booking-${activity.id}`} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                                    <BookingsIcon className="w-5 h-5 text-saffron flex-shrink-0"/>
                                    <div className="flex-grow">
                                        <p className="text-sm font-semibold text-celestial-navy">{activity.name}</p>
                                        <p className="text-xs text-gray-500">{activity.type} on {activity.date}</p>
                                    </div>
                                    <p className="font-bold text-sm text-green-600">{activity.amount}</p>
                                </div>
                            )
                        } else { // It's an order
                             return (
                                <div key={`order-${activity.id}`} className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg">
                                    <PackageIcon className="w-5 h-5 text-saffron flex-shrink-0"/>
                                    <div className="flex-grow">
                                        <p className="text-sm font-semibold text-celestial-navy">Order #{activity.id.replace('#AG', '')}</p>
                                        <p className="text-xs text-gray-500">{activity.items.length} item(s) on {activity.date}</p>
                                    </div>
                                    <p className="font-bold text-sm text-green-600">₹{activity.totalAmount.toFixed(2)}</p>
                                </div>
                            )
                        }
                    })}
                 </div>
            </div>
        </div>
    );
};

export default ServiceTracker;
