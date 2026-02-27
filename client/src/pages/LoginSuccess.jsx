import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Shield } from 'lucide-react';

const LoginSuccess = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Determine dashboard path
    const getDashboardPath = () => {
        if (user?.role === 'ADMIN') return '/admin-dashboard';
        if (user?.role === 'OFFICER') return '/department-dashboard';
        return '/dashboard';
    };

    // Auto-redirect after 3 seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            navigate(getDashboardPath());
        }, 3000);
        return () => clearTimeout(timer);
    }, [navigate, user]);

    return (
        <div className="min-h-[80vh] bg-background flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-surface p-8 rounded-2xl shadow-xl text-center border border-border animate-fade-in-down">
                <div className="mx-auto h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle className="h-10 w-10 text-green-600" />
                </div>

                <h2 className="text-3xl font-extrabold text-text mb-2">Login Successful!</h2>
                <p className="text-muted mb-6">Welcome back to the platform.</p>

                <div className="bg-secondary/10 p-6 rounded-xl border border-secondary/20 mb-8">
                    <div className="flex flex-col items-center gap-2">
                        <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center text-primary font-bold text-2xl mb-2 shadow-sm">
                            {user?.full_name?.charAt(0) || 'U'}
                        </div>
                        <h3 className="text-xl font-bold text-text">{user?.full_name}</h3>
                        <span className="px-3 py-1 bg-white text-primary text-xs font-semibold rounded-full uppercase tracking-wide flex items-center gap-1 shadow-sm">
                            <Shield size={12} /> {user?.role}
                        </span>
                    </div>
                </div>

                <div className="space-y-3">
                    <button
                        onClick={() => navigate(getDashboardPath())}
                        className="w-full py-3 px-4 bg-primary hover:bg-orange-700 text-white font-semibold rounded-lg shadow-md transition flex items-center justify-center gap-2 group"
                    >
                        Go to Dashboard <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
                    </button>
                    <p className="text-xs text-muted mt-4">Redirecting automatically in 3 seconds...</p>
                </div>
            </div>
        </div>
    );
};

export default LoginSuccess;
