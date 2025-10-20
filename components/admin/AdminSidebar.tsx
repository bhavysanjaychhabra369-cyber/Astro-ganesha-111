import React from 'react';
import type { AdminView } from '../AdminPanel';
import GaneshaIcon from '../icons/GaneshaIcon';
import LogoutIcon from '../icons/LogoutIcon';
import ShopIcon from '../icons/ShopIcon';
import PoojaIcon from '../icons/PoojaIcon';
import BhajanIcon from '../icons/BhajanIcon';
import TrackerIcon from '../icons/admin/TrackerIcon';
import YaatraIcon from '../icons/YaatraIcon';
import SewaIcon from '../icons/SewaIcon';
import SpellsIcon from '../icons/remedies/SpellsIcon';
import OrderHistoryIcon from '../icons/OrderHistoryIcon';
import BookingsIcon from '../icons/BookingsIcon';
import UsersIcon from '../icons/UsersIcon';
import AdminIcon from '../icons/AdminIcon';

interface AdminSidebarProps {
    activeView: AdminView;
    setView: (view: AdminView) => void;
    onExit: () => void;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
}

const navItems = [
    { view: 'dashboard' as AdminView, label: 'Dashboard', icon: <AdminIcon className="w-5 h-5" /> },
    { view: 'tracker' as AdminView, label: 'Service Tracker', icon: <TrackerIcon className="w-5 h-5" /> },
    { section: 'Listings' },
    { view: 'astrologers' as AdminView, label: 'Astrologers', icon: <UsersIcon className="w-5 h-5" /> },
    { view: 'products' as AdminView, label: 'Products', icon: <ShopIcon className="w-5 h-5" /> },
    { view: 'poojas' as AdminView, label: 'Poojas', icon: <PoojaIcon className="w-5 h-5" /> },
    { view: 'spells' as AdminView, label: 'Spells', icon: <SpellsIcon className="w-5 h-5" /> },
    { view: 'bhajans' as AdminView, label: 'Bhajans', icon: <BhajanIcon className="w-5 h-5" /> },
    { section: 'Bookings' },
    { view: 'poojaBookings' as AdminView, label: 'Pooja Bookings', icon: <BookingsIcon className="w-5 h-5" /> },
    { view: 'yaatraBookings' as AdminView, label: 'Yaatra Bookings', icon: <YaatraIcon className="w-5 h-5" /> },
    { view: 'sewaRequests' as AdminView, label: 'Sewa Donations', icon: <SewaIcon className="w-5 h-5" /> },
    { view: 'orders' as AdminView, label: 'Shop Orders', icon: <OrderHistoryIcon className="w-5 h-5" /> },
];

const SidebarItem: React.FC<{ icon: React.ReactNode; label: string; isActive: boolean; onClick: () => void; }> = ({ icon, label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center space-x-3 px-3 py-2.5 text-left text-sm rounded-lg transition-all duration-200 ${
            isActive ? 'bg-celestial-navy text-white font-bold shadow-md' : 'text-gray-600 hover:bg-gray-200 font-semibold'
        }`}
    >
        {icon}
        <span>{label}</span>
    </button>
);

const AdminSidebar: React.FC<AdminSidebarProps> = ({ activeView, setView, onExit, isOpen, setIsOpen }) => {
    
    const handleNav = (view: AdminView) => {
        setView(view);
        setIsOpen(false);
    }
    
    const sidebarContent = (
         <div className="flex flex-col h-full bg-white border-r border-gray-200">
            {/* Header */}
            <div className="flex items-center justify-center p-4 border-b h-16">
                <div className="flex items-center space-x-2">
                     <GaneshaIcon className="w-8 h-8" />
                     <span className="text-xl font-bold text-celestial-navy">Admin Panel</span>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-grow p-3 space-y-1 overflow-y-auto">
                {navItems.map((item, index) => 
                    item.section ? (
                        <h3 key={index} className="px-3 pt-4 pb-2 text-xs font-bold text-gray-400 uppercase tracking-wider">{item.section}</h3>
                    ) : (
                        <SidebarItem 
                            key={item.view}
                            label={item.label}
                            icon={item.icon}
                            isActive={activeView === item.view}
                            onClick={() => handleNav(item.view!)}
                        />
                    )
                )}
            </nav>

             {/* Footer */}
            <div className="p-3 border-t">
                <SidebarItem label="Exit Admin" icon={<LogoutIcon className="w-5 h-5"/>} isActive={false} onClick={onExit} />
            </div>
        </div>
    );
    
    return (
        <>
            {/* Overlay for mobile */}
            <div
                onClick={() => setIsOpen(false)}
                className={`fixed inset-0 bg-black z-20 transition-opacity duration-300 lg:hidden ${
                    isOpen ? 'opacity-50' : 'opacity-0 pointer-events-none'
                }`}
            />
            {/* Sidebar */}
            <aside
                className={`fixed inset-y-0 left-0 w-64 bg-white z-30 transform transition-transform duration-300 ease-in-out lg:static lg:inset-auto lg:translate-x-0 lg:flex-shrink-0 ${
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                {sidebarContent}
            </aside>
        </>
    );
};

export default AdminSidebar;