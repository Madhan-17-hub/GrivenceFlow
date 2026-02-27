import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import CitizenDashboard from './CitizenDashboard';
import { LogOut, User } from 'lucide-react';


const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    if (!user) return <div className="min-h-screen flex items-center justify-center text-brand font-bold">Loading...</div>;

    // Redirect based on role
    if (user.role === 'WORKER') {
        window.location.href = '/worker-dashboard';
        return null;
    }
    if (user.role === 'OFFICER') {
        window.location.href = '/department-dashboard';
        return null;
    }
    if (user.role === 'ADMIN') {
        window.location.href = '/admin-dashboard';
        return null;
    }

    // Default: Citizen Dashboard
    // We import it from pages now, not components
    return <CitizenDashboard user={user} />;
};

export default Dashboard;
