import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { complaintService, authService } from '../services/api';
import {
    Shield, Users, Activity, BarChart,
    Search, Filter, Edit2, LogOut, Trash2
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import ComplaintModal from '../components/ComplaintModal';
import Profile from './Profile';

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('complaints'); // 'complaints' | 'users' | 'profile'
    const [complaints, setComplaints] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [editingComplaint, setEditingComplaint] = useState(null);
    const [adminUser, setAdminUser] = useState(null);
    const [selectedComplaint, setSelectedComplaint] = useState(null);

    // Filters for complaints
    const [deptFilter, setDeptFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');

    useEffect(() => {
        const checkAuth = async () => {
            try {
                const userData = await authService.getCurrentUser();
                if (userData.role !== 'ADMIN') {
                    navigate('/login');
                    return;
                }
                setAdminUser(userData);
                loadData();
            } catch (err) {
                navigate('/login');
            }
        };
        checkAuth();
    }, [navigate]);

    const loadData = async () => {
        setLoading(true);
        try {
            const [complaintsData, usersData] = await Promise.all([
                complaintService.getAdminComplaints({ department: deptFilter, status: statusFilter }),
                complaintService.getUsers()
            ]);
            setComplaints(complaintsData);
            setUsers(usersData);
        } catch (error) {
            console.error("Failed to load admin data:", error);
        } finally {
            setLoading(false);
        }
    };

    // Re-fetch when filters change
    useEffect(() => {
        if (adminUser) loadData();
    }, [deptFilter, statusFilter]);

    const handleOverrideString = async (id, field, value) => {
        try {
            await complaintService.adminOverride(id, { [field]: value });
            // Refresh local state
            setComplaints(prev => prev.map(c =>
                c.id === id ? { ...c, [field]: value } : c
            ));
            setEditingComplaint(null);
        } catch (error) {
            alert("Update failed");
        }
    };

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    if (!adminUser) return <div className="min-h-screen flex items-center justify-center bg-background text-primary">Loading...</div>;

    const sidebarItems = [
        { id: 'complaints', label: 'Complaints', icon: Activity },
        { id: 'users', label: 'Users', icon: Users },
        { id: 'profile', label: 'Profile', icon: Users },
    ];

    return (
        <div className="min-h-screen bg-background flex text-primary">
            <Sidebar
                user={adminUser}
                menuItems={sidebarItems}
                activeTab={activeTab}
                onTabChange={setActiveTab}
                onLogout={handleLogout}
            />

            {/* Content */}
            <div className="flex-1 p-8 overflow-y-auto h-screen">
                {activeTab === 'profile' ? (
                    <Profile isTab={true} />
                ) : (
                    <>
                        <header className="flex justify-between items-center mb-8">
                            <div>
                                <h1 className="text-3xl font-bold text-primary">
                                    {activeTab === 'complaints' ? 'System Complaints' : 'User Management'}
                                </h1>
                                <p className="text-secondary mt-1">
                                    {activeTab === 'complaints' ? 'Manage and override grievance details' : 'View registered users'}
                                </p>
                            </div>
                            <div className="px-4 py-2 bg-surface border border-border rounded-lg shadow-sm">
                                <span className="text-sm font-bold text-secondary">Total: </span>
                                <span className="text-lg font-bold text-primary">
                                    {activeTab === 'complaints' ? complaints.length : users.length}
                                </span>
                            </div>
                        </header>

                        {activeTab === 'complaints' && (
                            <div className="space-y-6">
                                {/* Filters */}
                                <div className="flex gap-4 p-4 bg-surface rounded-xl border border-border shadow-sm">
                                    <div className="flex items-center gap-2 text-secondary">
                                        <Filter size={18} />
                                        <span className="font-bold text-sm">Filters:</span>
                                    </div>
                                    <select
                                        className="bg-background text-primary p-2 rounded-lg border border-border focus:ring-2 focus:ring-accent outline-none"
                                        onChange={(e) => setDeptFilter(e.target.value)}
                                        value={deptFilter}
                                    >
                                        <option value="">All Departments</option>
                                        <option value="Roads">Roads</option>
                                        <option value="Water">Water</option>
                                        <option value="Electricity">Electricity</option>
                                        <option value="Sanitation">Sanitation</option>
                                        <option value="Others">Others</option>
                                    </select>

                                    <select
                                        className="bg-background text-primary p-2 rounded-lg border border-border focus:ring-2 focus:ring-accent outline-none"
                                        onChange={(e) => setStatusFilter(e.target.value)}
                                        value={statusFilter}
                                    >
                                        <option value="">All Statuses</option>
                                        <option value="Pending">Pending</option>
                                        <option value="Assigned">Assigned</option>
                                        <option value="In Progress">In Progress</option>
                                        <option value="Resolved">Resolved</option>
                                        <option value="Rejected">Rejected</option>
                                    </select>
                                </div>

                                {/* List */}
                                <div className="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
                                    <table className="w-full text-left text-sm text-secondary">
                                        <thead className="bg-background uppercase font-bold text-xs border-b border-border">
                                            <tr>
                                                <th className="px-6 py-4">ID</th>
                                                <th className="px-6 py-4">Title</th>
                                                <th className="px-6 py-4">Department</th>
                                                <th className="px-6 py-4">Priority</th>
                                                <th className="px-6 py-4">Status</th>
                                                <th className="px-6 py-4">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-border">
                                            {complaints.map(c => (
                                                <tr key={c.id} className="hover:bg-background transition-colors">
                                                    <td className="px-6 py-4 font-mono text-xs">#{c.id}</td>
                                                    <td className="px-6 py-4 text-primary font-bold">{c.name}</td>
                                                    <td className="px-6 py-4">
                                                        <select
                                                            className="bg-transparent border border-border rounded p-1 text-xs text-primary focus:border-accent outline-none cursor-pointer hover:bg-background"
                                                            value={c.sector}
                                                            onChange={(e) => handleOverrideString(c.id, 'sector', e.target.value)}
                                                        >
                                                            <option value="Roads">Roads</option>
                                                            <option value="Water">Water</option>
                                                            <option value="Electricity">Electricity</option>
                                                            <option value="Sanitation">Sanitation</option>
                                                            <option value="Others">Others</option>
                                                        </select>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <select
                                                            className="bg-transparent border border-border rounded p-1 text-xs text-primary focus:border-accent outline-none cursor-pointer hover:bg-background"
                                                            value={c.priority}
                                                            onChange={(e) => handleOverrideString(c.id, 'priority', e.target.value)}
                                                        >
                                                            <option value="Low">Low</option>
                                                            <option value="Medium">Medium</option>
                                                            <option value="High">High</option>
                                                            <option value="Critical">Critical</option>
                                                        </select>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className={`px-2 py-1 rounded text-xs font-bold 
                                                                    ${c.status === 'Pending' ? 'bg-amber-100 text-amber-700' :
                                                                c.status === 'Resolved' ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'}
                                                                `}>
                                                            {c.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <button
                                                            onClick={() => setSelectedComplaint(c)}
                                                            className="text-accent hover:text-brand transition-colors"
                                                            title="View Full Details"
                                                        >
                                                            <Edit2 size={16} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                    {complaints.length === 0 && (
                                        <div className="p-12 text-center text-secondary">
                                            No complaints found matching filters.
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                        {activeTab === 'users' && (
                            <div className="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
                                <table className="w-full text-left text-sm text-secondary">
                                    <thead className="bg-background uppercase font-bold text-xs border-b border-border">
                                        <tr>
                                            <th className="px-6 py-4">ID</th>
                                            <th className="px-6 py-4">Name</th>
                                            <th className="px-6 py-4">Role</th>
                                            <th className="px-6 py-4">Department</th>
                                            <th className="px-6 py-4">Mobile</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-border">
                                        {users.map(u => (
                                            <tr key={u.id} className="hover:bg-background transition-colors">
                                                <td className="px-6 py-4 font-mono text-xs">#{u.id}</td>
                                                <td className="px-6 py-4 text-primary font-bold">{u.full_name}</td>
                                                <td className="px-6 py-4">
                                                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${u.role === 'ADMIN' ? 'bg-red-100 text-red-700' :
                                                        u.role === 'OFFICER' ? 'bg-blue-100 text-blue-700' :
                                                            'bg-slate-100 text-slate-700'
                                                        }`}>
                                                        {u.role}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4">{u.department || '-'}</td>
                                                <td className="px-6 py-4">{u.mobile}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Complaint Modal */}
            {selectedComplaint && (
                <ComplaintModal
                    complaint={selectedComplaint}
                    onClose={() => setSelectedComplaint(null)}
                />
            )}
        </div>
    );
};

export default AdminDashboard;
