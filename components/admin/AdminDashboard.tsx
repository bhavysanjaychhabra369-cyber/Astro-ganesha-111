import React from 'react';
import type { AdminView } from '../AdminPanel';
import ShopIcon from '../icons/ShopIcon';
import PoojaIcon from '../icons/PoojaIcon';
import BhajanIcon from '../icons/BhajanIcon';
import TrackerIcon from '../icons/admin/TrackerIcon';
import ChevronRightIcon from '../icons/ChevronRightIcon';
import YaatraIcon from '../icons/YaatraIcon';
import SewaIcon from '../icons/SewaIcon';
import SpellsIcon from '../icons/remedies/SpellsIcon';
import OrderHistoryIcon from '../icons/OrderHistoryIcon';
import BookingsIcon from '../icons/BookingsIcon';
import UsersIcon from '../icons/UsersIcon';

const AdminCard: React.FC<{ title: string; description: string; icon: React.ReactNode; onClick: () => void; }> = ({ title, description, icon, onClick }) => (
    <div
        onClick={onClick}
        className="bg-white p-4 rounded-xl shadow-soft border border-gold-light/20 flex items-center gap-4 group transition-all duration-300 hover:shadow-lg hover:bg-gold-light/20 cursor-pointer"
    >
        <div className="bg-gradient-to-br from-gold-light to-saffron text-celestial-navy w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0">
            {icon}
        </div>
        <div className="flex-grow">
            <h3 className="font-bold text-lg text-celestial-navy">{title}</h3>
            <p className="text-xs text-gray-500">{description}</p>
        </div>
        <ChevronRightIcon className="w-6 h-6 text-gray-400 group-hover:text-celestial-navy transition-colors" />
    </div>
);

interface AdminDashboardProps {
    setAdminView: (view: AdminView) => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ setAdminView }) => {
    return (
        <div className="space-y-8">
            <div>
                <h3 className="text-2xl font-bold text-celestial-navy/80 px-1">Listings Management</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-4">
                    <AdminCard 
                        title="Manage Astrologers"
                        description="Add, edit, or remove AI astrologer profiles"
                        icon={<UsersIcon className="w-7 h-7" />}
                        onClick={() => setAdminView('astrologers')}
                    />
                    <AdminCard 
                        title="Manage Products"
                        description="Add or edit items in the Astro Shop"
                        icon={<ShopIcon className="w-7 h-7" />}
                        onClick={() => setAdminView('products')}
                    />
                    <AdminCard 
                        title="Manage Poojas"
                        description="Add or edit pooja service listings"
                        icon={<PoojaIcon className="w-7 h-7" />}
                        onClick={() => setAdminView('poojas')}
                    />
                     <AdminCard 
                        title="Manage Spells"
                        description="Add or edit mystical spell services"
                        icon={<SpellsIcon className="w-7 h-7" />}
                        onClick={() => setAdminView('spells')}
                    />
                    <AdminCard 
                        title="Manage Bhajans"
                        description="Add or edit bhajans in the player"
                        icon={<BhajanIcon className="w-7 h-7" />}
                        onClick={() => setAdminView('bhajans')}
                    />
                </div>
            </div>
            
            <div>
                 <h3 className="text-2xl font-bold text-celestial-navy/80 px-1">Requests & Analytics</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mt-4">
                     <AdminCard 
                        title="Pooja Bookings"
                        description="View and manage new pooja requests"
                        icon={<BookingsIcon className="w-7 h-7" />}
                        onClick={() => setAdminView('poojaBookings')}
                    />
                    <AdminCard 
                        title="Yaatra Bookings"
                        description="View spiritual journey bookings"
                        icon={<YaatraIcon className="w-7 h-7" />}
                        onClick={() => setAdminView('yaatraBookings')}
                    />
                    <AdminCard 
                        title="Sewa Requests"
                        description="Track and acknowledge selfless donations"
                        icon={<SewaIcon className="w-7 h-7" />}
                        onClick={() => setAdminView('sewaRequests')}
                    />
                     <AdminCard 
                        title="Shop Orders"
                        description="Manage and track customer orders"
                        icon={<OrderHistoryIcon className="w-7 h-7" />}
                        onClick={() => setAdminView('orders')}
                    />
                     <AdminCard 
                        title="Service Tracker"
                        description="View analytics for all services"
                        icon={<TrackerIcon className="w-7 h-7" />}
                        onClick={() => setAdminView('tracker')}
                    />
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;