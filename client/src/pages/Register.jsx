import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { UserPlus, User, Phone, Lock, Globe, MapPin, ArrowLeft, Loader } from 'lucide-react';

const Register = () => {
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        mobile: '',
        password: '',
        confirm_password: '',
        language: 'English',
        district: '',
    });

    const { register } = useAuth();
    const navigate = useNavigate();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirm_password) {
            setError("Passwords do not match");
            return;
        }

        if (formData.mobile && formData.mobile.length < 10) {
            setError("Please enter a valid mobile number");
            return;
        }

        setLoading(true);
        try {
            await register(formData);
            alert("Registration Successful! Please Login.");
            navigate('/login');
        } catch (err) {
            const errorMsg = err.response?.data?.detail;
            setError(Array.isArray(errorMsg) ? errorMsg[0].msg : (errorMsg || 'Registration failed. Please try again.'));
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-brand/5 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2"></div>
                <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-3xl translate-y-1/2 translate-x-1/2"></div>
            </div>

            <div className="max-w-xl w-full space-y-8 bg-white p-10 rounded-3xl shadow-xl border border-gray-100 relative z-10 transition-all hover:shadow-2xl">
                <Link to="/" className="absolute top-6 left-6 text-slate-400 hover:text-brand transition-colors p-2 hover:bg-slate-50 rounded-full">
                    <ArrowLeft size={20} />
                </Link>

                <div className="text-center mt-4">
                    <div className="mx-auto h-16 w-16 bg-brand/10 rounded-2xl flex items-center justify-center mb-6 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
                        <UserPlus className="h-8 w-8 text-brand" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Create Account</h2>
                    <p className="mt-3 text-slate-500">
                        Join the platform to report grievances and track their status.
                    </p>
                </div>

                {error && (
                    <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-start gap-3 animate-fade-in-down">
                        <p className="text-sm text-red-600 font-medium">{error}</p>
                    </div>
                )}

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 gap-y-6 gap-x-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">Full Name</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-slate-400 group-focus-within:text-brand transition-colors" />
                                </div>
                                <input
                                    name="full_name"
                                    type="text"
                                    required
                                    className="block w-full pl-11 px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all sm:text-sm"
                                    placeholder="John Doe"
                                    value={formData.full_name}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">Email Address</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Globe className="h-5 w-5 text-slate-400 group-focus-within:text-brand transition-colors" />
                                </div>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    className="block w-full pl-11 px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all sm:text-sm"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-1">
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">Mobile Number (Optional)</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Phone className="h-5 w-5 text-slate-400 group-focus-within:text-brand transition-colors" />
                                </div>
                                <input
                                    name="mobile"
                                    type="tel"
                                    className="block w-full pl-11 px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all sm:text-sm"
                                    placeholder="9876543210"
                                    value={formData.mobile}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-1">
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">Language</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Globe className="h-5 w-5 text-slate-400 group-focus-within:text-brand transition-colors" />
                                </div>
                                <select
                                    name="language"
                                    className="block w-full pl-11 px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all sm:text-sm appearance-none"
                                    value={formData.language}
                                    onChange={handleChange}
                                >
                                    <option value="English">English</option>
                                    <option value="Tamil">Tamil</option>
                                    <option value="Hindi">Hindi</option>
                                </select>
                            </div>
                        </div>

                        <div className="sm:col-span-2">
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">District</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <MapPin className="h-5 w-5 text-slate-400 group-focus-within:text-brand transition-colors" />
                                </div>
                                <input
                                    name="district"
                                    type="text"
                                    required
                                    className="block w-full pl-11 px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all sm:text-sm"
                                    placeholder="Chennai"
                                    value={formData.district}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-1">
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">Password</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-brand transition-colors" />
                                </div>
                                <input
                                    name="password"
                                    type="password"
                                    required
                                    className="block w-full pl-11 px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all sm:text-sm"
                                    placeholder="••••••••"
                                    value={formData.password}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <div className="sm:col-span-1">
                            <label className="block text-sm font-semibold text-slate-700 mb-1.5 ml-1">Confirm Password</label>
                            <div className="relative group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-brand transition-colors" />
                                </div>
                                <input
                                    name="confirm_password"
                                    type="password"
                                    required
                                    className="block w-full pl-11 px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand transition-all sm:text-sm"
                                    placeholder="••••••••"
                                    value={formData.confirm_password}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-2">
                        <button
                            type="submit"
                            disabled={loading}
                            className={`w-full flex justify-center py-4 px-4 border border-transparent text-sm font-bold rounded-xl text-white ${loading ? 'bg-blue-300 cursor-not-allowed' : 'bg-brand hover:bg-blue-700 hover:shadow-brand-md transform hover:-translate-y-0.5'} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand transition-all duration-200 shadow-brand-sm`}
                        >
                            {loading ? <Loader className="animate-spin h-5 w-5" /> : 'Create Account'}
                        </button>
                    </div>
                </form>

                <div className="text-center mt-6">
                    <p className="text-sm text-slate-600">
                        Already have an account?{' '}
                        <Link to="/login" className="font-bold text-brand hover:text-blue-700 transition-colors">
                            Log in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
