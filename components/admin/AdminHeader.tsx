import React from 'react';
import MenuIcon from '../icons/MenuIcon';

interface AdminHeaderProps {
    title: string;
    onToggleSidebar: () => void;
}

const AdminHeader: React.FC<AdminHeaderProps> = ({ title, onToggleSidebar }) => {
    return (
        <header className="flex-shrink-0 bg-white shadow-md z-10">
            <div className="flex items-center justify-between p-4">
                <button
                    onClick={onToggleSidebar}
                    className="p-2 rounded-full text-gray-600 hover:bg-gray-100 lg:hidden"
                    aria-label="Open sidebar"
                >
                    <MenuIcon className="h-6 w-6" />
                </button>
                <h1 className="text-xl font-bold text-celestial-navy ml-2 lg:ml-0">{title}</h1>
                <div className="w-8 h-8 rounded-full bg-saffron flex items-center justify-center font-bold text-celestial-navy">A</div>
            </div>
        </header>
    );
};

export default AdminHeader;
