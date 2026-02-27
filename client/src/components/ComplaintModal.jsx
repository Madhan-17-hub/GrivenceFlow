import React from 'react';
import { X, MapPin, Clock, AlertTriangle, Building2, CheckCircle } from 'lucide-react';

const ComplaintModal = ({ complaint, onClose }) => {
    if (!complaint) return null;

    // Helper to format date
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleString('en-US', {
            dateStyle: 'medium',
            timeStyle: 'short'
        });
    };

    // Helper for status colors
    const getStatusColor = (status) => {
        switch (status) {
            case 'Resolved': return 'bg-green-100 text-green-700';
            case 'Rejected': return 'bg-red-100 text-red-700';
            case 'In Progress': return 'bg-blue-100 text-blue-700';
            case 'Assigned': return 'bg-purple-100 text-purple-700';
            default: return 'bg-amber-100 text-amber-700';
        }
    };

    // Helper for priority colors
    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'Critical': return 'text-red-600 bg-red-50 border-red-100';
            case 'High': return 'text-orange-600 bg-orange-50 border-orange-100';
            default: return 'text-blue-600 bg-blue-50 border-blue-100';
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">

                {/* Header */}
                <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-gray-50/50">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wide border ${getPriorityColor(complaint.priority)}`}>
                                {complaint.priority} Priority
                            </span>
                            <span className="text-gray-400 text-xs font-mono">#{complaint.id}</span>
                        </div>
                        <h2 className="text-xl font-bold text-gray-900 leading-tight">{complaint.name}</h2>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full hover:bg-gray-200 transition-colors text-gray-500"
                    >
                        <X size={24} />
                    </button>
                </div>

                {/* Content - Scrollable */}
                <div className="p-6 overflow-y-auto custom-scrollbar space-y-8">

                    {/* Image Section */}
                    {complaint.issue_photo_url && (
                        <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50 relative group">
                            <img
                                src={`http://localhost:8000${complaint.issue_photo_url.startsWith('/') ? '' : '/'}${complaint.issue_photo_url}`}
                                alt="Complaint Evidence"
                                className="w-full h-64 object-cover"
                                onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = 'https://placehold.co/600x400?text=Image+Not+Available';
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                                <span className="text-white text-sm font-medium">Evidence Photo</span>
                            </div>
                        </div>
                    )}

                    {/* Description */}
                    <div>
                        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Description</h3>
                        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap bg-gray-50 p-4 rounded-xl border border-gray-100">
                            {complaint.description}
                        </p>
                    </div>

                    {/* Meta Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Location */}
                        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                            <div className="flex items-start gap-3">
                                <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                                    <MapPin size={20} />
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs font-bold text-gray-400 uppercase">Location</p>
                                    <p className="font-medium text-gray-900 mt-1">{complaint.location || "Not specified"}</p>
                                    {(complaint.latitude && complaint.longitude) && (
                                        <a
                                            href={`https://www.google.com/maps?q=${complaint.latitude},${complaint.longitude}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-xs text-blue-500 hover:underline mt-1 inline-block"
                                        >
                                            View on Maps
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Status */}
                        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                            <div className="flex items-start gap-3">
                                <div className={`p-2 rounded-lg ${complaint.status === 'Resolved' ? 'bg-green-50 text-green-600' :
                                    'bg-amber-50 text-amber-600'
                                    }`}>
                                    {complaint.status === 'Resolved' ? <CheckCircle size={20} /> : <Clock size={20} />}
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase">Current Status</p>
                                    <span className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${getStatusColor(complaint.status)}`}>
                                        {complaint.status}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Department */}
                        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                            <div className="flex items-start gap-3">
                                <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                                    <Building2 size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase">Department</p>
                                    <p className="font-medium text-gray-900 mt-1">{complaint.sector}</p>
                                </div>
                            </div>
                        </div>

                        {/* Assigned Worker (If available) */}
                        {complaint.assigned_worker_name && (
                            <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                                <div className="flex items-start gap-3">
                                    <div className="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                                        <CheckCircle size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase">Assigned Worker</p>
                                        <p className="font-medium text-gray-900 mt-1">{complaint.assigned_worker_name}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Timeline */}
                        <div className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm">
                            <div className="flex items-start gap-3">
                                <div className="p-2 bg-gray-50 text-gray-600 rounded-lg">
                                    <Clock size={20} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-gray-400 uppercase">Reported On</p>
                                    <p className="font-medium text-gray-900 mt-1">{formatDate(complaint.created_at)}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Confidence Score (Optional) */}
                    {complaint.ai_confidence_score && (
                        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 p-4 rounded-xl border border-blue-100">
                            <p className="text-xs font-bold text-indigo-600 uppercase flex items-center gap-2">
                                <AlertTriangle size={14} /> AI Analysis
                            </p>
                            <p className="text-sm text-indigo-900 mt-1">
                                Confidence Score: <span className="font-bold">{(complaint.ai_confidence_score * 100).toFixed(1)}%</span>
                            </p>
                        </div>
                    )}

                </div>

                {/* Footer */}
                <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
                    <button
                        onClick={onClose}
                        className="px-6 py-2.5 bg-white border border-gray-300 text-gray-700 font-medium rounded-xl hover:bg-gray-50 transition-colors shadow-sm"
                    >
                        Close
                    </button>
                </div>

            </div>
        </div>
    );
};

export default ComplaintModal;
