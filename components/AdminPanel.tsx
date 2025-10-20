import React, { useState } from 'react';
import ManageProducts from './admin/ManageProducts';
import ManagePoojas from './admin/ManagePoojas';
import ManageBhajans from './admin/ManageBhajans';
import ServiceTracker from './admin/ServiceTracker';
import ManagePoojaBookings from './admin/ManagePoojaBookings';
import ManageYaatraBookings from './admin/ManageYaatraBookings';
import ManageSewaRequests from './admin/ManageSewaRequests';
import ManageOrders from './admin/ManageOrders';
import ManageSpells from './admin/ManageSpells';
import ManageAstrologers from './admin/ManageAstrologers';
import AdminDashboard from './admin/AdminDashboard';
import AdminSidebar from './admin/AdminSidebar';
import AdminHeader from './admin/AdminHeader';

export type AdminView = 'dashboard' | 'products' | 'poojas' | 'bhajans' | 'tracker' | 'poojaBookings' | 'yaatraBookings' | 'sewaRequests' | 'orders' | 'spells' | 'astrologers';

const AdminPanel: React.FC<{ onExitAdmin: () => void }> = ({ onExitAdmin }) => {
    const [adminView, setAdminView] = useState<AdminView>('dashboard');
    const [isSidebarOpen, setSidebarOpen] = useState(false);

    const viewTitles: Record<AdminView, string> = {
        dashboard: 'Admin Dashboard',
        products: 'Manage Products',
        poojas: 'Manage Poojas',
        bhajans: 'Manage Bhajans',
        tracker: 'Service Tracker',
        poojaBookings: 'Manage Pooja Bookings',
        yaatraBookings: 'Manage Yaatra Bookings',
        sewaRequests: 'Manage Sewa Requests',
        orders: 'Manage Shop Orders',
        spells: 'Manage Spells',
        astrologers: 'Manage Astrologers',
    };

    const renderAdminContent = () => {
        switch(adminView) {
            case 'dashboard': return <AdminDashboard setAdminView={setAdminView} />;
            case 'products': return <ManageProducts />;
            case 'poojas': return <ManagePoojas />;
            case 'bhajans': return <ManageBhajans />;
            case 'tracker': return <ServiceTracker />;
            case 'poojaBookings': return <ManagePoojaBookings />;
            case 'yaatraBookings': return <ManageYaatraBookings />;
            case 'sewaRequests': return <ManageSewaRequests />;
            case 'orders': return <ManageOrders />;
            case 'spells': return <ManageSpells />;
            case 'astrologers': return <ManageAstrologers />;
            default: return <AdminDashboard setAdminView={setAdminView} />;
        }
    };

    return (
        <div className="flex h-screen w-screen bg-gray-100 font-sans">
            <AdminSidebar 
                activeView={adminView}
                setView={setAdminView}
                onExit={onExitAdmin}
                isOpen={isSidebarOpen}
                setIsOpen={setSidebarOpen}
            />
            <div className="flex-1 flex flex-col overflow-hidden">
                <AdminHeader 
                    title={viewTitles[adminView]}
                    onToggleSidebar={() => setSidebarOpen(true)}
                />
                <main className="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-6">
                    {renderAdminContent()}
                </main>
            </div>
        </div>
    );
};

export default AdminPanel;
