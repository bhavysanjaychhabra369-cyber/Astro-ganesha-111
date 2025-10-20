import React from 'react';
import type { View } from '../types';
import HomeIcon from './icons/HomeIcon';
import ChatIcon from './icons/ChatIcon';
import PoojaIcon from './icons/PoojaIcon';
import ShopIcon from './icons/ShopIcon';
import RemedyIcon from './icons/RemedyIcon';

interface BottomNavProps {
    activeView: View;
    setView: (view: View) => void;
}

const NavItem: React.FC<{
    label: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${
            isActive ? 'text-celestial-navy' : 'text-celestial-navy/60 hover:text-celestial-navy'
        }`}
        aria-label={`Go to ${label}`}
        aria-current={isActive ? 'page' : undefined}
    >
        {icon}
        <span className={`text-xs mt-1 font-bold`}>{label}</span>
    </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ activeView, setView }) => {
    const navItems: { view: View; label: string; icon: React.ReactNode }[] = [
        { view: 'home', label: 'Home', icon: <HomeIcon className="w-6 h-6" /> },
        { view: 'consultants', label: 'Chat', icon: <ChatIcon className="w-6 h-6" /> },
        { view: 'pooja', label: 'Pooja', icon: <PoojaIcon className="w-6 h-6" /> },
        { view: 'shop', label: 'Shop', icon: <ShopIcon className="w-6 h-6" /> },
        { view: 'remedies', label: 'Remedy', icon: <RemedyIcon className="w-6 h-6" /> },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto bg-gradient-to-r from-gold-light to-gold-dark shadow-t-soft z-20 border-t border-white/20">
            <div className="flex justify-around items-center h-16">
                {navItems.map(item => (
                    <NavItem
                        key={item.view}
                        label={item.label}
                        icon={item.icon}
                        isActive={activeView === item.view}
                        onClick={() => setView(item.view)}
                    />
                ))}
            </div>
        </nav>
    );
};

export default BottomNav;