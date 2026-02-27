import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ClipboardList, MapPin, CheckCircle, Play, Upload, Loader2, User, LayoutDashboard } from 'lucide-react';
import api, { authService, complaintService } from '../services/api';
import Sidebar from '../components/Sidebar';
import Profile from './Profile';
import ComplaintModal from '../components/ComplaintModal';
import { useNavigate } from 'react-router-dom';

const WorkerDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [tickets, setTickets] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [activeTab, setActiveTab] = useState('assignments'); // 'assignments' | 'profile'

    // Status update state
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [completionImage, setCompletionImage] = useState(null);
    const [showCompleteModal, setShowCompleteModal] = useState(false);
    const [viewingComplaint, setViewingComplaint] = useState(null);

    const handleViewDetails = async (ticket) => {
        try {
            const response = await api.get(`/worker/tickets/${ticket.id}/complaints`);
            if (response.data && response.data.length > 0) {
                // Determine which complaint to show. Ideally show the master one if exists, otherwise the first one.
                const master = response.data.find(c => c.is_master) || response.data[0];
                setViewingComplaint(master);
            } else {
                alert("No complaint details found for this ticket.");
            }
        } catch (error) {
            console.error("Failed to fetch ticket details:", error);
            alert("Failed to load details.");
        }
    };

    useEffect(() => {
        if (activeTab === 'assignments') {
            fetchTickets();
        }
    }, [activeTab]);

    const fetchTickets = async () => {
        setLoading(true);
        try {
            const response = await api.get('/worker/tickets');
            setTickets(response.data);
        } catch (error) {
            console.error("Failed to fetch tickets:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleStartWork = async (id) => {
        try {
            await api.put(`/worker/tickets/${id}/status`, {
                status: "Work in Progress"
            });
            fetchTickets();
        } catch (error) {
            console.error("Failed to start work:", error);
            alert("Failed to start work");
        }
    };

    const handleCompleteWork = async (e) => {
        e.preventDefault();
        if (!selectedTicket || !completionImage) return;

        setUploading(true);
        try {
            // Upload image
            const uploadResponse = await complaintService.uploadImage(completionImage);
            const imageUrl = uploadResponse.url; // Relative URL returned by backend

            // Prepend base URL if needed, or just store relative. 
            // Ideally frontend should handle display of relative URLs or backend stores full URL.
            // For now, let's assume backend serves from root, so we can store the relative path.
            // But to be safe and compatible with previous mock logic:
            const fullImageUrl = `http://localhost:8000${imageUrl}`;

            await api.put(`/worker/tickets/${selectedTicket.id}/status`, {
                status: "Work Completed",
                completion_images: [fullImageUrl]
            });

            setShowCompleteModal(false);
            setCompletionImage(null);
            fetchTickets();
        } catch (error) {
            console.error("Failed to complete work:", error);
            alert("Failed to complete work");
        } finally {
            setUploading(false);
        }
    };

    const handleLogout = () => {
        authService.logout();
        navigate('/login');
    };

    const sidebarItems = [
        { id: 'assignments', label: 'My Assignments', icon: ClipboardList },
        { id: 'profile', label: 'My Profile', icon: User },
    ];

    if (!user) return <div className="flex justify-center items-center h-screen">Loading...</div>;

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
                    <>
                        <header className="mb-8">
                            <h1 className="text-2xl font-bold text-gray-800">My Assignments</h1>
                            <p className="text-gray-500">Manage your assigned tasks and track progress</p>
                        </header>

                        {loading ? (
                            <div className="flex justify-center py-20"><Loader2 className="animate-spin text-brand" size={40} /></div>
                        ) : tickets.length === 0 ? (
                            <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-200 shadow-sm">
                                <ClipboardList className="mx-auto text-gray-300 mb-4" size={48} />
                                <h3 className="text-lg font-medium text-gray-600">No tickets assigned</h3>
                                <p className="text-gray-400">Great job! You have no pending work.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {tickets.map(ticket => (
                                    <div key={ticket.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                                        <div className="p-5">
                                            <div className="flex justify-between items-start mb-4">
                                                <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wide
                                                    ${ticket.priority === 'High' || ticket.priority === 'Critical' ? 'bg-red-50 text-red-700' :
                                                        ticket.priority === 'Medium' ? 'bg-amber-50 text-amber-700' : 'bg-blue-50 text-blue-700'}`}>
                                                    {ticket.priority}
                                                </span>
                                                <span className={`px-2 py-1 rounded-md text-xs font-bold uppercase tracking-wide
                                                    ${ticket.status === 'Work Completed' ? 'bg-green-50 text-green-700' :
                                                        ticket.status === 'Work in Progress' ? 'bg-indigo-50 text-indigo-700' : 'bg-gray-100 text-gray-600'}`}>
                                                    {ticket.status.replace(/_/g, " ")}
                                                </span>
                                            </div>

                                            <h3 className="font-bold text-lg text-gray-800 mb-2 truncate">Ticket #{ticket.id}</h3>
                                            <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                                                <MapPin size={16} />
                                                <span className="truncate">{ticket.location || "No location provided"}</span>
                                            </div>

                                            <div className="border-t border-gray-50 pt-4 flex gap-3 flex-wrap">
                                                <button
                                                    onClick={() => handleViewDetails(ticket)}
                                                    className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg font-medium text-sm transition-colors mb-2"
                                                >
                                                    View Details
                                                </button>

                                                {ticket.status === 'Assigned to Worker' && (
                                                    <button
                                                        onClick={() => handleStartWork(ticket.id)}
                                                        className="flex-1 bg-brand hover:bg-brand-dark text-white py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors"
                                                    >
                                                        <Play size={16} /> Start Work
                                                    </button>
                                                )}

                                                {ticket.status === 'Work in Progress' && (
                                                    <button
                                                        onClick={() => { setSelectedTicket(ticket); setShowCompleteModal(true); }}
                                                        className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium text-sm flex items-center justify-center gap-2 transition-colors"
                                                    >
                                                        <CheckCircle size={16} /> Complete
                                                    </button>
                                                )}

                                                {ticket.status === 'Work Completed' && (
                                                    <div className="w-full text-center py-2 text-green-600 font-medium text-sm flex items-center justify-center gap-2 bg-green-50 rounded-lg">
                                                        <CheckCircle size={16} /> Completed
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>

            {/* Completion Modal */}
            {showCompleteModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
                        <h2 className="text-xl font-bold text-gray-900 mb-4">Complete Assignment</h2>
                        <p className="text-gray-500 text-sm mb-6">Upload a photo proof to complete this ticket.</p>

                        <form onSubmit={handleCompleteWork}>
                            <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 mb-6 text-center hover:bg-gray-50 transition-colors cursor-pointer relative">
                                <input
                                    type="file"
                                    accept="image/*"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    onChange={(e) => setCompletionImage(e.target.files[0])}
                                    required
                                />
                                {completionImage ? (
                                    <div className="flex items-center justify-center gap-2 text-green-600 font-medium">
                                        <CheckCircle size={20} />
                                        {completionImage.name}
                                    </div>
                                ) : (
                                    <div className="flex flex-col items-center gap-2 text-gray-400">
                                        <Upload size={32} />
                                        <span className="text-sm font-medium">Click to upload photo</span>
                                    </div>
                                )}
                            </div>

                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={() => setShowCompleteModal(false)}
                                    className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={uploading || !completionImage}
                                    className="flex-1 px-4 py-2 bg-brand hover:bg-brand-dark text-white rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                >
                                    {uploading ? <Loader2 className="animate-spin" size={18} /> : 'Submit Proof'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* View Complaint Modal */}
            {viewingComplaint && (
                <ComplaintModal
                    complaint={viewingComplaint}
                    onClose={() => setViewingComplaint(null)}
                />
            )}
        </div>
    );
};

export default WorkerDashboard;
