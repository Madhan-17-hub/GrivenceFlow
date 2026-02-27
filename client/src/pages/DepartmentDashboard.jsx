import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../services/api';
import Sidebar from '../components/Sidebar';
import OfficerDashboard from '../components/OfficerDashboard';
import Profile from './Profile';
import WorkersManager from '../components/WorkersManager';
import { LayoutDashboard, User, Users } from 'lucide-react'; // Added Users icon

const DepartmentDashboard = () => {
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const [activeTab, setActiveTab] = useState('dashboard');

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const userData = await authService.getCurrentUser();
                if (userData.role !== 'OFFICER') {
                    navigate('/login');
                    return;
                }
                setUser(userData);
            } catch (err) {
                navigate('/login');
            } finally {
                setLoading(false);
            }
        };
        checkAuth();
    }, [navigate]);

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center bg-gray-50">Loading...</div>;
    if (!user) return null;

    const sidebarItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'workers', label: 'Workers', icon: Users },
        { id: 'profile', label: 'Profile', icon: User },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex">
            <Sidebar
                user={user}
                menuItems={sidebarItems}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onLogout={handleLogout}
            />
            <div className="flex-1 p-8 overflow-y-auto h-screen">
                {activeTab === 'profile' ? (
                    <Profile isTab={true} />
                ) : activeTab === 'workers' ? (
                    <WorkersManager />
                ) : (
                    <>
                        <div className="mb-8">
                            <h1 className="text-2xl font-bold text-gray-800">Department Overview</h1>
                            <p className="text-gray-500 text-sm">Manage Master Tickets for {user.department}</p>
                        </div>
                        <OfficerDashboard user={user} />
                    </>
                )}
            </div>
        </div>
    );
};

export default DepartmentDashboard;
