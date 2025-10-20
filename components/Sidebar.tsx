import React from 'react';
import type { View } from '../types';
import GaneshaIcon from './icons/GaneshaIcon';
import CloseIcon from './icons/CloseIcon';
import HomeIcon from './icons/HomeIcon';
import StarIcon from './icons/StarIcon';
import ChatIcon from './icons/ChatIcon';
import PoojaIcon from './icons/PoojaIcon';
import ShopIcon from './icons/ShopIcon';
import HelpIcon from './icons/HelpIcon';
import WalletIcon from './icons/WalletIcon';
import OrderHistoryIcon from './icons/OrderHistoryIcon';
import BookingsIcon from './icons/BookingsIcon';
import RemedyIcon from './icons/RemedyIcon';
import CalendarIcon from './icons/CalendarIcon';
import MeditationIcon from './icons/MeditationIcon';
import BhajanIcon from './icons/BhajanIcon';
import DarshanIcon from './icons/DarshanIcon';
import SewaIcon from './icons/SewaIcon';
import YaatraIcon from './icons/YaatraIcon';
import UserPlusIcon from './icons/UserPlusIcon';
import HeartFilledIcon from './icons/HeartFilledIcon';
import AdminIcon from './icons/AdminIcon';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
    setView: (view: View) => void;
    activeView: View;
}

const SidebarSection: React.FC<{ title: string }> = ({ title }) => (
    <h3 className="px-4 pt-4 pb-2 text-xs font-semibold text-celestial-navy/60 uppercase tracking-wider">{title}</h3>
);

const SidebarItem: React.FC<{
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center space-x-4 px-4 py-2.5 text-left text-base rounded-lg transition-all duration-200 ${
                isActive 
                ? 'bg-gold-light text-celestial-navy font-bold shadow-inner' 
                : 'text-celestial-navy/90 hover:bg-gold-light/40 font-medium'
            }`}
        >
            <div className={isActive ? 'text-celestial-navy' : 'text-saffron'}>{icon}</div>
            <span>{label}</span>
        </button>
    );
};

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, setView, activeView }) => {
    const handleNavigation = (view: View) => {
        if (view === 'signupAsAstrologer') {
             setView('astrologerSignup');
        } else {
             setView(view);
        }
    };

    return (
        <>
            {/* Overlay */}
            <div
                onClick={onClose}
                className={`fixed inset-0 bg-black z-30 transition-opacity duration-300 ${
                    isOpen ? 'opacity-50' : 'opacity-0 pointer-events-none'
                }`}
            />
            {/* Sidebar */}
            <div
                className={`fixed top-0 left-0 h-full w-4/5 max-w-sm bg-cosmic-latte shadow-2xl z-40 transform transition-transform duration-300 ease-in-out ${
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between p-4 border-b border-gold-dark/20">
                        <div className="flex items-center space-x-2">
                             <GaneshaIcon className="w-8 h-8" />
                             <span className="text-xl font-bold text-celestial-navy">Astro Ganesha</span>
                        </div>
                        <button onClick={onClose} className="p-2 text-celestial-navy hover:bg-gold-light/30 rounded-full">
                            <CloseIcon className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-grow p-3 space-y-1 overflow-y-auto">
                        <SidebarSection title="Main Menu" />
                        <SidebarItem label="Home" icon={<HomeIcon className="w-6 h-6" />} isActive={activeView === 'home'} onClick={() => handleNavigation('home')} />
                        <SidebarItem label="Daily Horoscope" icon={<StarIcon className="w-6 h-6" />} isActive={activeView === 'horoscope'} onClick={() => handleNavigation('horoscope')} />
                        <SidebarItem label="Chat with Astrologer" icon={<ChatIcon className="w-6 h-6" />} isActive={activeView === 'consultants'} onClick={() => handleNavigation('consultants')} />
                        <SidebarItem label="Book a Pooja" icon={<PoojaIcon className="w-6 h-6" />} isActive={activeView === 'pooja'} onClick={() => handleNavigation('pooja')} />
                        <SidebarItem label="Astro Store" icon={<ShopIcon className="w-6 h-6" />} isActive={activeView === 'shop'} onClick={() => handleNavigation('shop')} />
                        <SidebarItem label="Astro Remedies" icon={<RemedyIcon className="w-6 h-6" />} isActive={activeView === 'remedies'} onClick={() => handleNavigation('remedies')} />
                        
                        <SidebarSection title="My Account" />
                        <SidebarItem label="My Wallet" icon={<WalletIcon className="w-6 h-6" />} isActive={activeView === 'myWallet'} onClick={() => handleNavigation('myWallet')} />
                        <SidebarItem label="Order History" icon={<OrderHistoryIcon className="w-6 h-6" />} isActive={activeView === 'orderHistory'} onClick={() => handleNavigation('orderHistory')} />
                        <SidebarItem label="My Bookings" icon={<BookingsIcon className="w-6 h-6" />} isActive={activeView === 'myBookings'} onClick={() => handleNavigation('myBookings')} />
                        <SidebarItem label="My Favorites" icon={<HeartFilledIcon className="w-6 h-6" />} isActive={activeView === 'myFavorites'} onClick={() => handleNavigation('myFavorites')} />

                        
                        <SidebarSection title="Explore" />
                        <SidebarItem label="Astro Calendar" icon={<CalendarIcon className="w-6 h-6" />} isActive={activeView === 'astroCalendar'} onClick={() => handleNavigation('astroCalendar')} />
                        <SidebarItem label="Meditation" icon={<MeditationIcon className="w-6 h-6" />} isActive={activeView === 'meditation'} onClick={() => handleNavigation('meditation')} />
                        <SidebarItem label="Bhajans" icon={<BhajanIcon className="w-6 h-6" />} isActive={activeView === 'bhajan'} onClick={() => handleNavigation('bhajan')} />
                        <SidebarItem label="Live Darshan" icon={<DarshanIcon className="w-6 h-6" />} isActive={activeView === 'liveDarshan'} onClick={() => handleNavigation('liveDarshan')} />
                        <SidebarItem label="Sewa (Service)" icon={<SewaIcon className="w-6 h-6" />} isActive={activeView === 'sewa'} onClick={() => handleNavigation('sewa')} />
                        <SidebarItem label="Yaatra Booking" icon={<YaatraIcon className="w-6 h-6" />} isActive={activeView === 'yaatra'} onClick={() => handleNavigation('yaatra')} />

                        <div className="pt-4 mt-2 border-t border-gold-dark/20 space-y-1">
                            <SidebarItem label="Help & Support" icon={<HelpIcon className="w-6 h-6" />} isActive={activeView === 'helpSupport'} onClick={() => handleNavigation('helpSupport')} />
                            <SidebarItem label="Join as an Astrologer" icon={<UserPlusIcon className="w-6 h-6" />} isActive={activeView === 'astrologerSignup'} onClick={() => handleNavigation('signupAsAstrologer')} />
                        </div>
                        
                        <SidebarSection title="App Admin" />
                        <SidebarItem label="Admin Panel" icon={<AdminIcon className="w-6 h-6" />} isActive={activeView === 'admin'} onClick={() => handleNavigation('admin')} />
                    </nav>
                </div>
            </div>
        </>
    );
};

export default Sidebar;