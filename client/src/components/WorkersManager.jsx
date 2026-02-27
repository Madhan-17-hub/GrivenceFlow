import React, { useState, useEffect } from 'react';
import { complaintService } from '../services/api';
import { Plus, Trash2, User, Phone, Mail, Loader2, AlertTriangle } from 'lucide-react';

const WorkersManager = () => {
    const [workers, setWorkers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddModal, setShowAddModal] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        password: '',
        mobile_number: '',
    });

    useEffect(() => {
        fetchWorkers();
    }, []);

    const fetchWorkers = async () => {
        setLoading(true);
        try {
            const data = await complaintService.getDepartmentWorkers();
            setWorkers(data);
        } catch (error) {
            console.error("Failed to fetch workers:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            await complaintService.createWorker(formData);
            setShowAddModal(false);
            setFormData({ full_name: '', email: '', password: '', mobile_number: '' });
            fetchWorkers(); // Refresh list
            alert("Worker added successfully!");
        } catch (error) {
            console.error("Failed to create worker:", error);
            alert(error.response?.data?.detail || "Failed to create worker");
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async (workerId) => {
        if (!window.confirm("Are you sure you want to delete this worker?")) return;

        try {
            await complaintService.deleteWorker(workerId);
            setWorkers(prev => prev.filter(w => w.id !== workerId));
        } catch (error) {
            console.error("Failed to delete worker:", error);
            alert("Failed to delete worker");
        }
    };

    if (loading && !showAddModal) {
        return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-brand" size={40} /></div>;
    }

    return (
        <div className="space-y-6 animate-fade-in-down">
            <div className="flex justify-between items-center">
                <h2 className="text-xl font-bold text-gray-800">Department Workers</h2>
                <button
                    onClick={() => setShowAddModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-brand text-white rounded-lg hover:bg-brand-dark transition-colors font-medium"
                >
                    <Plus size={20} />
                    Add Worker
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {workers.length === 0 ? (
                    <div className="col-span-full text-center py-10 bg-white rounded-xl border border-dashed border-gray-300">
                        <User size={48} className="mx-auto text-gray-300 mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">No Workers Found</h3>
                        <p className="text-gray-500">Add a worker to start assigning tickets.</p>
                    </div>
                ) : (
                    workers.map(worker => (
                        <div key={worker.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-full bg-indigo-50 flex items-center justify-center text-indigo-600 font-bold text-lg">
                                    {worker.full_name?.charAt(0)}
                                </div>
                                <button
                                    onClick={() => handleDelete(worker.id)}
                                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>

                            <h3 className="font-bold text-gray-900 mb-1">{worker.full_name}</h3>
                            <div className="space-y-2 mt-4">
                                <div className="flex items-center gap-2 text-sm text-gray-600">
                                    <Mail size={16} />
                                    <span className="truncate">{worker.email}</span>
                                </div>
                                {worker.mobile_number && (
                                    <div className="flex items-center gap-2 text-sm text-gray-600">
                                        <Phone size={16} />
                                        <span>{worker.mobile_number}</span>
                                    </div>
                                )}
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-50 flex justify-between items-center">
                                <span className={`text-xs font-bold px-2 py-1 rounded ${worker.is_available ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                                    {worker.is_available ? 'Available' : 'Busy'}
                                </span>
                                <span className="text-xs text-gray-400">ID: {worker.id}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Add Worker Modal */}
            {showAddModal && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl w-full max-w-md p-8 shadow-xl">
                        <h3 className="text-xl font-bold text-gray-900 mb-6">Add New Worker</h3>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    name="full_name"
                                    value={formData.full_name}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand/20 focus:border-brand outline-none"
                                    placeholder="e.g. John Doe"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address (Gmail)</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand/20 focus:border-brand outline-none"
                                    placeholder="worker@gmail.com"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                                <input
                                    type="tel"
                                    name="mobile_number"
                                    value={formData.mobile_number}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand/20 focus:border-brand outline-none"
                                    placeholder="+91..."
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    required
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand/20 focus:border-brand outline-none"
                                    placeholder="••••••••"
                                />
                            </div>

                            <div className="flex gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setShowAddModal(false)}
                                    className="flex-1 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="flex-1 px-4 py-2 bg-brand hover:bg-brand-dark text-white rounded-lg font-medium transition-colors disabled:opacity-50 flex justify-center items-center gap-2"
                                >
                                    {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : 'Create Worker'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WorkersManager;
