import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Clock, CheckCircle, FileText, ChevronRight, Activity, X, LayoutDashboard, User } from 'lucide-react';
import { complaintService, authService } from '../services/api';
import Sidebar from '../components/Sidebar';
import Profile from './Profile';

const CitizenDashboard = ({ user }) => {
    const navigate = useNavigate();
    const [complaints, setComplaints] = useState([]);
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const [activeTab, setActiveTab] = useState('dashboard');
    const [stats, setStats] = useState([
        { label: 'Total Submitted', value: 0, icon: <FileText size={22} className="text-white" />, bg: 'bg-gradient-to-br from-indigo-500 to-indigo-600' },
        { label: 'Pending', value: 0, icon: <Clock size={22} className="text-white" />, bg: 'bg-gradient-to-br from-amber-500 to-amber-600' },
        { label: 'Resolved', value: 0, icon: <CheckCircle size={22} className="text-white" />, bg: 'bg-gradient-to-br from-emerald-500 to-emerald-600' },
    ]);

    useEffect(() => {
        const fetchComplaints = async () => {
            try {
                const data = await complaintService.getMyComplaints();
                setComplaints(data);

                // Calculate stats
                const total = data.length;
                const pending = data.filter(c => c.status === 'Pending' || c.status === 'In Progress' || c.status === 'Assigned').length;
                const resolved = data.filter(c => c.status === 'Resolved').length;

                setStats([
                    { label: 'Total Submitted', value: total, icon: <FileText size={22} className="text-white" />, bg: 'bg-gradient-to-br from-indigo-500 to-indigo-600' },
                    { label: 'Pending', value: pending, icon: <Clock size={22} className="text-white" />, bg: 'bg-gradient-to-br from-amber-500 to-amber-600' },
                    { label: 'Resolved', value: resolved, icon: <CheckCircle size={22} className="text-white" />, bg: 'bg-gradient-to-br from-emerald-500 to-emerald-600' },
                ]);

            } catch (error) {
                console.error("Failed to fetch complaints:", error);
            }
        };

        if (activeTab === 'dashboard') {
            fetchComplaints();
        }
    }, [activeTab]);

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    const sidebarItems = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'profile', label: 'My Profile', icon: User },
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
                ) : (
                    <div className="space-y-10 animate-fade-in-down">
                        {/* Stats Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {stats.map((stat, index) => (
                                <div key={index} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 transition-all group">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`p-3 rounded-xl shadow-md ${stat.bg} group-hover:scale-110 transition-transform duration-300`}>
                                            {stat.icon}
                                        </div>
                                        <span className="flex items-center gap-1 text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">+0 this week</span>
                                    </div>
                                    <div>
                                        <p className="text-slate-500 text-sm font-semibold uppercase tracking-wide">{stat.label}</p>
                                        <h3 className="text-3xl font-extrabold text-slate-900 mt-1">{stat.value}</h3>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Actions Banner */}
                        <div className="relative overflow-hidden bg-brand rounded-2xl p-8 lg:p-10 shadow-lg text-white">
                            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                                <div>
                                    <h2 className="text-2xl md:text-3xl font-bold mb-2">Notice a new issue?</h2>
                                    <p className="text-blue-100 text-lg max-w-xl">Don't ignore it. Report it now and help us make the city better for everyone.</p>
                                </div>
                                <Link
                                    to="/complaint/new"
                                    className="flex-shrink-0 px-8 py-4 bg-white text-brand font-bold rounded-xl hover:bg-gray-50 transition shadow-xl flex items-center gap-2 transform hover:-translate-y-1"
                                >
                                    <Plus size={20} /> Report Complaint
                                </Link>
                            </div>
                            {/* Decorative Circles */}
                            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl"></div>
                            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-white opacity-5 rounded-full blur-2xl"></div>
                        </div>

                        {/* Recent Complaints List */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                                <div className="flex items-center gap-2">
                                    <Activity size={20} className="text-brand" />
                                    <h3 className="text-lg font-bold text-slate-800">Recent Activity</h3>
                                </div>
                                <Link to="/complaint/history" className="text-sm text-brand hover:text-blue-700 font-bold flex items-center gap-1 hover:gap-2 transition-all">
                                    View All History <ChevronRight size={16} />
                                </Link>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="bg-slate-50 border-b border-gray-100">
                                            <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">ID</th>
                                            <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Subject</th>
                                            <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Sector/Priority</th>
                                            <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Date</th>
                                            <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Status</th>
                                            <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider text-right">Action</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {complaints.length === 0 ? (
                                            <tr>
                                                <td colSpan="6" className="px-6 py-8 text-center text-slate-500">
                                                    No complaints found. Start by reporting an issue!
                                                </td>
                                            </tr>
                                        ) : (
                                            complaints.map((complaint) => (
                                                <tr key={complaint.id} className="hover:bg-slate-50 transition duration-150">
                                                    <td className="px-6 py-4">
                                                        <span className="font-mono text-xs font-semibold bg-slate-100 text-slate-600 px-2 py-1 rounded">
                                                            {complaint.id}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm font-medium text-slate-800">{complaint.name}</td>
                                                    <td className="px-6 py-4 text-sm text-slate-600">
                                                        <div className="flex flex-col">
                                                            <span>{complaint.sector}</span>
                                                            <span className={`text-xs font-bold ${complaint.priority === 'Critical' ? 'text-red-500' :
                                                                complaint.priority === 'High' ? 'text-orange-500' :
                                                                    'text-blue-500'
                                                                }`}>{complaint.priority}</span>
                                                        </div>
                                                    </td>
                                                    <td className="px-6 py-4 text-sm text-slate-500">{new Date(complaint.created_at).toLocaleDateString()}</td>
                                                    <td className="px-6 py-4">
                                                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full border ${complaint.status === 'Resolved'
                                                            ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                                            : complaint.status === 'Rejected'
                                                                ? 'bg-red-50 text-red-700 border-red-100'
                                                                : 'bg-amber-50 text-amber-700 border-amber-100'
                                                            }`}>
                                                            <span className={`w-1.5 h-1.5 rounded-full ${complaint.status === 'Resolved' ? 'bg-emerald-600' :
                                                                complaint.status === 'Rejected' ? 'bg-red-600' : 'bg-amber-600'
                                                                }`}></span>
                                                            {complaint.status}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <button
                                                            onClick={() => setSelectedComplaint(complaint)}
                                                            className="text-sm font-semibold text-brand hover:text-blue-800 hover:underline"
                                                        >
                                                            View Details
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Complaint Details Modal */}
                        {selectedComplaint && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm animate-fade-in">
                                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col animate-scale-in">

                                    {/* Modal Header */}
                                    <div className="flex items-center justify-between p-6 border-b border-gray-100 sticky top-0 bg-white z-10">
                                        <div>
                                            <h3 className="text-xl font-bold text-slate-800">Complaint Details</h3>
                                            <p className="text-sm text-slate-500">ID: {selectedComplaint.id}</p>
                                        </div>
                                        <button
                                            onClick={() => setSelectedComplaint(null)}
                                            className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500 hover:text-slate-700"
                                        >
                                            <X size={24} />
                                        </button>
                                    </div>

                                    {/* Modal Body */}
                                    <div className="p-6 space-y-6">

                                        {/* Image Section */}
                                        {selectedComplaint.issue_photo_url && (
                                            <div className="rounded-xl overflow-hidden border border-gray-200">
                                                <img
                                                    src={`http://localhost:8000${selectedComplaint.issue_photo_url}`}
                                                    alt="Issue Evidence"
                                                    className="w-full h-64 object-cover"
                                                />
                                            </div>
                                        )}

                                        {/* Key Details Grid */}
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="bg-slate-50 p-4 rounded-xl">
                                                <p className="text-xs font-semibold text-slate-500 uppercase">Sector</p>
                                                <p className="text-slate-800 font-medium">{selectedComplaint.sector}</p>
                                            </div>
                                            <div className="bg-slate-50 p-4 rounded-xl">
                                                <p className="text-xs font-semibold text-slate-500 uppercase">Priority</p>
                                                <span className={`font-bold ${selectedComplaint.priority === 'Critical' ? 'text-red-500' :
                                                    selectedComplaint.priority === 'High' ? 'text-orange-500' :
                                                        'text-blue-500'
                                                    }`}>
                                                    {selectedComplaint.priority}
                                                </span>
                                            </div>
                                            <div className="bg-slate-50 p-4 rounded-xl">
                                                <p className="text-xs font-semibold text-slate-500 uppercase">Status</p>
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-bold rounded-full border mt-1 ${selectedComplaint.status === 'Resolved'
                                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-100'
                                                    : selectedComplaint.status === 'Rejected'
                                                        ? 'bg-red-50 text-red-700 border-red-100'
                                                        : 'bg-amber-50 text-amber-700 border-amber-100'
                                                    }`}>
                                                    {selectedComplaint.status}
                                                </span>
                                            </div>
                                            <div className="bg-slate-50 p-4 rounded-xl">
                                                <p className="text-xs font-semibold text-slate-500 uppercase">AI Confidence</p>
                                                <p className="text-slate-800 font-medium">
                                                    {selectedComplaint.ai_confidence_score ? `${(selectedComplaint.ai_confidence_score * 100).toFixed(1)}%` : 'N/A'}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Full Description & Location */}
                                        <div className="space-y-4">
                                            <div>
                                                <h4 className="text-sm font-semibold text-slate-700 mb-1">Subject</h4>
                                                <p className="text-slate-800 text-lg font-medium">{selectedComplaint.name}</p>
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-semibold text-slate-700 mb-1">Description</h4>
                                                <p className="text-slate-600 leading-relaxed bg-white border border-gray-100 p-4 rounded-xl text-sm">
                                                    {selectedComplaint.description}
                                                </p>
                                            </div>
                                            {selectedComplaint.location && (
                                                <div>
                                                    <h4 className="text-sm font-semibold text-slate-700 mb-1">Location</h4>
                                                    <p className="text-slate-600 flex items-center gap-2 text-sm">
                                                        📍 {selectedComplaint.location}
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Modal Footer */}
                                    <div className="p-6 border-t border-gray-100 bg-gray-50 rounded-b-2xl flex justify-end">
                                        <button
                                            onClick={() => setSelectedComplaint(null)}
                                            className="px-6 py-2.5 bg-white border border-gray-200 text-slate-700 font-semibold rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
                                        >
                                            Close
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default CitizenDashboard;
