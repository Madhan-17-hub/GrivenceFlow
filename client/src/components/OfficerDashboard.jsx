import React, { useState, useEffect } from 'react';
import { ClipboardList, CheckSquare, Clock, Filter, Search, MoreVertical, AlertTriangle, Loader2, Users, ArrowRight } from 'lucide-react';
import { complaintService } from '../services/api';
import ComplaintModal from './ComplaintModal';

const OfficerDashboard = ({ user }) => {
    const [viewMode, setViewMode] = useState('complaints'); // 'complaints' or 'master'
    const [complaints, setComplaints] = useState([]);
    const [masterTickets, setMasterTickets] = useState([]);
    const [workers, setWorkers] = useState([]);
    const [loading, setLoading] = useState(true);

    // Assignment Modal State
    const [showAssignModal, setShowAssignModal] = useState(false);
    const [selectedTicket, setSelectedTicket] = useState(null);
    const [selectedWorker, setSelectedWorker] = useState('');
    const [assigning, setAssigning] = useState(false);
    const [viewingTicket, setViewingTicket] = useState(null);

    useEffect(() => {
        fetchData();
    }, [viewMode]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (viewMode === 'complaints') {
                const data = await complaintService.getDepartmentComplaints(); // Use correct endpoint method
                setComplaints(data);
            } else {
                const tickets = await complaintService.getDepartmentMasterTickets();
                setMasterTickets(tickets);
                const workerList = await complaintService.getDepartmentWorkers();
                setWorkers(workerList);
            }
        } catch (error) {
            console.error("Failed to fetch data:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAssignWorker = async () => {
        if (!selectedTicket || !selectedWorker) return;

        setAssigning(true);
        try {
            await complaintService.assignWorker(selectedTicket.id, parseInt(selectedWorker));
            setShowAssignModal(false);
            fetchData(); // Refresh list
        } catch (error) {
            console.error("Failed to assign worker:", error);
            alert("Failed to assign worker");
        } finally {
            setAssigning(false);
        }
    };

    const openAssignModal = (ticket) => {
        setSelectedTicket(ticket);
        setSelectedWorker(ticket.assigned_worker_id || '');
        setShowAssignModal(true);
    };

    // ... (Keep existing stats logic roughly same, specific to view?)
    // Simplified stats for now

    if (loading && !showAssignModal) {
        return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-brand" size={40} /></div>;
    }

    return (
        <div className="space-y-8 animate-fade-in-down">
            {/* View Toggles */}
            <div className="flex gap-4 border-b border-gray-200 pb-2">
                <button
                    onClick={() => setViewMode('complaints')}
                    className={`px-4 py-2 font-medium text-sm rounded-lg transition-colors ${viewMode === 'complaints' ? 'bg-brand text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                    Individual Complaints
                </button>
                <button
                    onClick={() => setViewMode('master')}
                    className={`px-4 py-2 font-medium text-sm rounded-lg transition-colors ${viewMode === 'master' ? 'bg-brand text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                    Master Tickets & Assignment
                </button>
            </div>

            {/* Task Management */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-center gap-4 bg-gray-50/50">
                    <div className="flex items-center gap-2">
                        {viewMode === 'complaints' ? <AlertTriangle size={20} className="text-brand" /> : <Users size={20} className="text-brand" />}
                        <h3 className="text-lg font-bold text-slate-800">
                            {viewMode === 'complaints' ? 'All Complaints' : 'Master Tickets (Merged)'}
                        </h3>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-slate-50 border-b border-gray-100">
                                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">ID</th>
                                {viewMode === 'master' && <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Assigned Worker</th>}
                                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Description/Details</th>
                                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Priority</th>
                                <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Status</th>
                                {viewMode === 'master' && <th className="px-6 py-4 font-semibold text-xs text-slate-500 uppercase tracking-wider text-right">Actions</th>}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {viewMode === 'complaints' ? (
                                complaints.map((complaint) => (
                                    <tr key={complaint.id} className="hover:bg-slate-50 transition duration-150">
                                        <td className="px-6 py-4 text-sm text-gray-500">#{complaint.id}</td>
                                        <td className="px-6 py-4 font-medium text-gray-800">{complaint.name}</td>
                                        <td className="px-6 py-4"><span className="text-xs font-bold px-2 py-1 rounded bg-gray-100 text-gray-600">{complaint.priority}</span></td>
                                        <td className="px-6 py-4"><span className="text-xs font-bold px-2 py-1 rounded bg-gray-100 text-gray-600">{complaint.status}</span></td>
                                    </tr>
                                ))
                            ) : (
                                masterTickets.map((ticket) => (
                                    <tr key={ticket.id} className="hover:bg-slate-50 transition duration-150">
                                        <td className="px-6 py-4 text-sm text-gray-500">MT-{ticket.id}</td>
                                        <td className="px-6 py-4">
                                            {ticket.assigned_worker_name ? (
                                                <div className="flex items-center gap-2">
                                                    <div className="w-6 h-6 rounded-full bg-indigo-100 flex items-center justify-center text-xs font-bold text-indigo-700">
                                                        {ticket.assigned_worker_name?.charAt(0) || 'W'}
                                                    </div>
                                                    <span className="text-sm font-medium text-gray-700">
                                                        {ticket.assigned_worker_name || `Worker #${ticket.assigned_worker_id}`}
                                                    </span>
                                                </div>
                                            ) : (
                                                <span className="text-xs text-gray-400 italic">Unassigned</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-600 truncate max-w-xs">{ticket.location || "Location not specified"}</td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2 py-1 rounded text-xs font-bold ${ticket.priority === 'High' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'}`}>{ticket.priority}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-xs font-bold px-2 py-1 rounded bg-gray-100 text-gray-600">{ticket.status}</span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                onClick={() => setViewingTicket(ticket)}
                                                className="text-gray-500 hover:text-brand font-medium text-sm flex items-center gap-1 ml-auto mr-3"
                                            >
                                                View Details
                                            </button>
                                            <button
                                                onClick={() => openAssignModal(ticket)}
                                                className="text-brand hover:text-brand-dark font-medium text-sm flex items-center gap-1"
                                            >
                                                {ticket.assigned_worker_id ? 'Reassign' : 'Assign Officer'} <ArrowRight size={14} />
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Assignment Modal */}
            {showAssignModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Assign Ticket #{selectedTicket?.id}</h3>

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">Select Worker</label>
                            <select
                                value={selectedWorker}
                                onChange={(e) => setSelectedWorker(e.target.value)}
                                className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-brand/20"
                            >
                                <option value="">-- Select a Worker --</option>
                                {workers.map(worker => (
                                    <option key={worker.id} value={worker.id}>
                                        {worker.full_name} ({worker.is_available ? 'Available' : 'Busy'})
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="flex gap-3">
                            <button
                                onClick={() => setShowAssignModal(false)}
                                className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handleAssignWorker}
                                disabled={!selectedWorker || assigning}
                                className="flex-1 px-4 py-2 bg-brand hover:bg-brand-dark text-white rounded-lg font-medium disabled:opacity-50"
                            >
                                {assigning ? 'Assigning...' : 'Confirm Assignment'}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* View Ticket Details Modal */}
            {viewingTicket && (
                <ComplaintModal
                    complaint={{
                        ...viewingTicket,
                        // Map fields for the modal if needed (MasterTicket structure might slightly differ from Complaint)
                        name: `Master Ticket #${viewingTicket.id}`,
                        description: `Master Ticket for ${viewingTicket.department} at ${viewingTicket.location}`,
                        sector: viewingTicket.department,
                    }}
                    onClose={() => setViewingTicket(null)}
                />
            )}
        </div>
    );
};

export default OfficerDashboard;
