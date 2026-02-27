import React, { useState } from 'react';
import { Camera, MapPin, Send, AlertCircle, Loader2, ArrowLeft, X, Image as ImageIcon, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

import { complaintService } from '../services/api';

import LocationPicker from '../components/LocationPicker';

const ComplaintSubmission = () => {
    const [loading, setLoading] = useState(false);
    // const [activeTab, setActiveTab] = useState('text'); // Removed voice feature
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        department: '',
        location: '',
        latitude: null,
        longitude: null
    });
    const [imageFile, setImageFile] = useState(null);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const data = new FormData();
            data.append('name', formData.title);
            data.append('description', formData.description);
            data.append('location', formData.location);
            if (formData.latitude) data.append('latitude', formData.latitude);
            if (formData.longitude) data.append('longitude', formData.longitude);

            if (formData.department) {
                data.append('sector', formData.department);
            }
            if (imageFile) {
                data.append('image', imageFile);
            }

            const response = await complaintService.createComplaint(data);
            console.log("Complaint Submitted:", response);

            // Check for deduplication merge
            if (response.master_ticket_id && response.is_master === false) {
                alert(`⚠️ This issue is already reported nearby.\nYour report has been added to the existing Master Ticket details.`);
            } else {
                // Show AI Result
                alert(`Complaint Submitted Successfully!\nAI Detected Sector: ${response.sector}\nPriority: ${response.priority}`);
            }
            navigate('/dashboard');
        } catch (error) {
            console.error("Submission failed:", error);
            alert("Failed to submit complaint. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleInput = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setImageFile(e.target.files[0]);
        }
    };

    const handleLocationSelect = (locationData) => {
        setFormData({
            ...formData,
            location: locationData.address,
            latitude: locationData.latitude,
            longitude: locationData.longitude
        });
    };

    const [elaborating, setElaborating] = useState(false);

    const handleElaborate = async () => {
        // Allow if description OR image is present
        if (!formData.description && !imageFile) return;

        setElaborating(true);
        try {
            const data = new FormData();
            if (formData.description) data.append('description', formData.description);
            if (formData.location) data.append('location', formData.location);
            if (imageFile) {
                data.append('image', imageFile);
            }

            const response = await complaintService.elaborateComplaint(data);
            if (response.refined_description) {
                setFormData(prev => ({ ...prev, description: response.refined_description }));
            }

        } catch (error) {
            console.error("Elaboration failed:", error);
            alert("Failed to elaborate description. Please try again.");
        } finally {
            setElaborating(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50/50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <button
                    onClick={() => navigate('/dashboard')}
                    className="flex items-center text-slate-500 hover:text-brand mb-8 transition-colors font-medium"
                >
                    <ArrowLeft size={20} className="mr-2" /> Back to Dashboard
                </button>

                <div className="text-center mb-10">
                    <span className="text-brand font-bold uppercase tracking-wider text-xs bg-brand/10 px-3 py-1 rounded-full border border-brand/20">New Grievance</span>
                    <h1 className="text-3xl font-extrabold text-slate-900 mt-4">Report an Issue</h1>
                    <p className="text-slate-500 mt-2 max-w-xl mx-auto">
                        Help us improve your city. Provide details about the issue, and our AI will route it to the correct department.
                    </p>
                </div>

                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
                    <div className="bg-slate-50/50 px-8 py-4 border-b border-gray-100 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">AI Assistant Active</span>
                        </div>
                        <div className="text-xs text-slate-400 font-mono">ID: NEW-{Math.floor(Math.random() * 10000)}</div>
                    </div>

                    <form onSubmit={handleSubmit} className="p-8 space-y-8">

                        {/* Title Input */}
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700">Complaint Title</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleInput}
                                className="w-full px-5 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand/20 focus:border-brand outline-none transition text-slate-900 placeholder:text-slate-400 font-medium"
                                placeholder="e.g., Deep Pothole on Main Street"
                                required
                            />
                        </div>

                        {/* Evidence Upload (Moved Up) */}
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700">Photo Evidence <span className="text-slate-400 font-normal">(Optional)</span></label>
                            <div className="relative border border-gray-200 rounded-xl p-6 text-center hover:bg-slate-50 transition cursor-pointer group border-dashed">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                />
                                <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:bg-white transition-colors">
                                    <Camera size={20} className="text-slate-400 group-hover:text-brand" />
                                </div>
                                <p className="text-sm font-semibold text-brand">
                                    {imageFile ? imageFile.name : "Click to upload"}
                                </p>
                                <p className="text-xs text-slate-400 mt-1">JPG, PNG up to 5MB</p>
                            </div>
                        </div>

                        {/* Location Picker */}
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-slate-700">Location</label>
                            <LocationPicker onLocationSelect={handleLocationSelect} />
                        </div>

                        {/* Description / Content Area */}

                        {/* Description / Content Area */}
                        <div className="animate-fade-in-down">
                            <div className="space-y-3">
                                <textarea
                                    name="description"
                                    rows="5"
                                    value={formData.description}
                                    onChange={handleInput}
                                    className="w-full px-5 py-4 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand/20 focus:border-brand outline-none transition text-slate-900 placeholder:text-slate-400 resize-none font-medium"
                                    placeholder="Please describe the issue in detail. Mention specific landmarks if possible..."
                                    required
                                ></textarea>
                                <div className="flex justify-end">
                                    <button
                                        type="button"
                                        onClick={handleElaborate}
                                        disabled={elaborating || (!formData.description && !imageFile)}
                                        className="text-sm font-bold text-brand bg-brand/10 hover:bg-brand/20 px-4 py-2 rounded-lg transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {elaborating ? (
                                            <><Loader2 size={16} className="animate-spin" /> Elaborating...</>
                                        ) : (
                                            <><Sparkles size={16} /> Elaborate with AI</>
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Department Selection */}
                            <div className="space-y-2 md:col-span-2">
                                <label className="block text-sm font-bold text-slate-700">Department</label>
                                <select
                                    name="department"
                                    value={formData.department}
                                    onChange={handleInput}
                                    className="w-full px-5 py-3.5 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand/20 focus:border-brand outline-none transition text-slate-900 font-medium appearance-none"
                                >
                                    <option value="">✨ AI Auto-Detection (Recommended)</option>
                                    <option value="Roads">Roads & Transport</option>
                                    <option value="Water">Water Supply</option>
                                    <option value="Electricity">Electricity</option>
                                    <option value="Sanitation">Sanitation</option>
                                    <option value="Others">Others</option>
                                </select>
                                <div className="flex items-center gap-1.5 mt-2 text-xs text-amber-600 bg-amber-50 w-fit px-2 py-1 rounded border border-amber-100">
                                    <AlertCircle size={12} />
                                    <span>AI will verify this selection</span>
                                </div>
                            </div>
                        </div>



                        {/* Submit Button */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-4 bg-brand hover:bg-blue-800 text-white font-bold rounded-xl shadow-brand-lg hover:shadow-brand-xl transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" /> Processing...
                                    </>
                                ) : (
                                    <>
                                        <Send size={20} /> Submit Complaint
                                    </>
                                )}
                            </button>
                            <p className="text-center text-xs text-slate-400 mt-4">
                                By submitting, you agree to our Terms of Service and Privacy Policy.
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ComplaintSubmission;


