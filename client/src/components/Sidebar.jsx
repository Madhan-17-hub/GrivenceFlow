import React from 'react';
import { LogOut, Shield, Building2 } from 'lucide-react';

const Sidebar = ({ user, menuItems, activeTab, onTabChange, onLogout }) => {
    const isAdmin = user?.role === 'ADMIN';

    return (
        <div className="w-64 bg-surface border-r border-border h-screen flex flex-col p-6 shadow-sm sticky top-0 hidden md:flex">
            {/* Header */}
            <div className="flex items-center gap-3 mb-10">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white ${isAdmin ? 'bg-danger' : 'bg-brand'}`}>
                    {isAdmin ? 'A' : 'G'}
                </div>
                <span className="text-xl font-bold text-primary">
                    {isAdmin ? 'Admin Panel' : 'GrievanceFlow'}
                </span>
            </div>

            {/* User Info */}
            <div className="mb-6">
                <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-2">
                    {isAdmin ? 'Administrator' : 'Department'}
                </p>
                <div className="flex items-center gap-3 px-4 py-3 bg-background rounded-xl border border-border">
                    {isAdmin ? (
                        <Shield className="text-danger" size={20} />
                    ) : (
                        <Building2 className="text-brand" size={20} />
                    )}
                    <div className="overflow-hidden">
                        <h3 className="font-bold text-sm text-primary truncate">
                            {isAdmin ? 'Master Admin' : `${user?.department} Dept`}
                        </h3>
                        {!isAdmin && <p className="text-xs text-secondary capitalize truncate">{user?.full_name}</p>}
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1">
                {menuItems.map((item) => {
                    const isActive = activeTab === item.id;
                    // Determine styles based on role and state
                    let buttonClass = "w-full flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ";

                    if (isActive) {
                        if (isAdmin) {
                            buttonClass += "bg-danger text-white shadow-md shadow-red-200";
                        } else {
                            buttonClass += "bg-brand text-white shadow-md shadow-orange-200";
                        }
                    } else {
                        buttonClass += "text-secondary hover:text-primary hover:bg-background";
                    }

                    return (
                        <button
                            key={item.id}
                            onClick={() => onTabChange && onTabChange(item.id)}
                            className={buttonClass}
                        >
                            <item.icon size={20} />
                            {item.label}
                        </button>
                    );
                })}
            </nav>

            {/* Logout */}
            <button
                onClick={onLogout}
                className="flex items-center gap-3 px-4 py-3 text-secondary hover:text-danger hover:bg-red-50 rounded-xl font-medium transition-colors mt-auto"
            >
                <LogOut size={20} /> Logout
            </button>
        </div>
    );
};

export default Sidebar;
