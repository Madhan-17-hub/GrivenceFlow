import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Globe, Shield, ArrowLeft } from 'lucide-react';

const Profile = ({ isTab = false }) => {
    const { user } = useAuth();
    const navigate = useNavigate();

    if (!user) return <div>Loading...</div>;

    return (
        <div className={`bg-background min-h-screen ${isTab ? '' : 'py-8'}`}>
            <div className={`container mx-auto px-4 ${isTab ? '' : 'max-w-3xl'}`}>
                <div className="mb-8">
                    {!isTab && (
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="flex items-center text-muted hover:text-text mb-4 transition"
                        >
                            <ArrowLeft size={20} className="mr-1" /> Back to Dashboard
                        </button>
                    )}
                    <h1 className="text-2xl font-bold text-text">My Profile</h1>
                    <p className="text-muted">Manage your personal information and preferences.</p>
                </div>

                <div className="bg-surface rounded-2xl shadow-sm border border-border overflow-hidden">
                    {/* Header */}
                    <div className="bg-gradient-to-r from-primary to-orange-600 p-8 text-white relative">
                        <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase flex items-center gap-1">
                            <Shield size={12} /> {user.role}
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="w-24 h-24 bg-surface text-primary rounded-full flex items-center justify-center text-4xl font-bold shadow-lg">
                                {user.full_name?.charAt(0)}
                            </div>
                            <div>
                                <h2 className="text-2xl font-bold">{user.full_name}</h2>
                                <p className="text-orange-100">{user.mobile}</p>
                            </div>
                        </div>
                    </div>

                    {/* Details */}
                    <div className="p-8">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <ProfileField icon={<User size={20} />} label="Full Name" value={user.full_name} />
                            <ProfileField icon={<Phone size={20} />} label="Mobile Number" value={user.mobile} />
                            <ProfileField icon={<Mail size={20} />} label="Email Address" value={user.email || 'Not provided'} />
                            <ProfileField icon={<Globe size={20} />} label="Language" value={user.language || 'English'} />
                            <ProfileField icon={<MapPin size={20} />} label="District" value={user.district || 'Not provided'} />
                            <ProfileField icon={<MapPin size={20} />} label="Pincode" value={user.pincode || 'Not provided'} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const ProfileField = ({ icon, label, value }) => (
    <div className="flex items-start gap-4">
        <div className="w-10 h-10 bg-background rounded-lg flex items-center justify-center text-muted shrink-0">
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-muted">{label}</p>
            <p className="text-text font-medium mt-0.5">{value}</p>
        </div>
    </div>
);

export default Profile;
