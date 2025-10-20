
import React from 'react';
import BackIcon from './icons/BackIcon';
import CartIcon from './icons/CartIcon';
import MenuIcon from './icons/MenuIcon';


interface HeaderProps {
    title: string;
    showBackButton?: boolean;
    onBack?: () => void;
    showMenuButton?: boolean;
    onMenuClick?: () => void;
    onCartClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, showBackButton, onBack, showMenuButton, onMenuClick, onCartClick }) => {
    return (
        <header className="bg-gradient-to-r from-gold-light to-gold-dark shadow-soft text-celestial-navy p-4 flex items-center justify-center relative flex-shrink-0 z-20">
            <div className="absolute left-4">
                {showMenuButton && (
                    <button onClick={onMenuClick} className="p-2 rounded-full hover:bg-white/20 transition-colors">
                        <MenuIcon className="h-6 w-6" />
                    </button>
                )}
                {showBackButton && (
                    <button onClick={onBack} className="p-2 rounded-full hover:bg-white/20 transition-colors">
                        <BackIcon className="h-6 w-6" />
                    </button>
                )}
            </div>
            
            <h1 className="text-xl font-bold tracking-wide">{title}</h1>
            
            {onCartClick && (
                 <button onClick={onCartClick} className="absolute right-4 p-2 rounded-full hover:bg-white/20 transition-colors">
                    <div className="relative">
                        <CartIcon className="h-7 w-7" />
                    </div>
                </button>
            )}
        </header>
    );
};

export default Header;