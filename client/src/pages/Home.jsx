import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Layout, Shield, Globe, Users, FileText, CheckCircle, Clock, Activity, AlertTriangle } from 'lucide-react';

const Home = () => {
    return (
        <div className="font-sans antialiased bg-background">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        {/* Text Content */}
                        <div className="w-full lg:w-1/2 text-center lg:text-left">
                            <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6 tracking-tight">
                                Your Voice, <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand to-cyan-500">
                                    Heard & Resolved.
                                </span>
                            </h1>

                            <p className="text-xl text-slate-500 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
                                Experience the future of public grievance redressal.
                                Our AI-driven platform ensures your complaints are routed instantly
                                to the right department for faster resolution.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                                <Link
                                    to="/login"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-brand hover:bg-blue-700 text-white rounded-full font-bold text-lg shadow-brand-lg hover:shadow-brand-xl transition-all hover:-translate-y-1"
                                >
                                    Report a Complaint <ArrowRight size={20} />
                                </Link>
                                <Link
                                    to="/how-it-works"
                                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-700 hover:text-brand border border-gray-200 rounded-full font-bold text-lg hover:bg-gray-50 transition-all"
                                >
                                    See How It Works
                                </Link>
                            </div>

                            <div className="mt-10 flex items-center justify-center lg:justify-start gap-8 text-slate-400">
                                <div className="flex items-center gap-2">
                                    <Shield size={18} className="text-brand" />
                                    <span className="text-sm font-semibold">Secure & Encrypted</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock size={18} className="text-brand" />
                                    <span className="text-sm font-semibold">24/7 Availability</span>
                                </div>
                            </div>
                        </div>

                        {/* Visual / Floating Cards */}
                        <div className="w-full lg:w-1/2 relative min-h-[500px] flex items-center justify-center hidden lg:flex">
                            {/* Decorative Blobs */}
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand/5 rounded-full blur-3xl"></div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-3xl ml-20 -mt-20"></div>

                            {/* Main Illustration Placeholder (Can be replaced with an image) */}
                            <div className="relative z-10 w-full max-w-md bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transform rotate-[-2deg] hover:rotate-0 transition-transform duration-500">
                                <div className="bg-slate-50 p-4 border-b border-gray-100 flex items-center gap-2">
                                    <div className="flex gap-1.5">
                                        <div className="w-3 h-3 rounded-full bg-red-400"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-400"></div>
                                    </div>
                                    <div className="flex-1 bg-white h-6 rounded-md shadow-sm mx-4"></div>
                                </div>
                                <div className="p-6 space-y-4">
                                    <div className="flex items-start gap-4 p-4 bg-brand/5 rounded-xl border border-brand/10">
                                        <div className="p-2 bg-brand/10 text-brand rounded-lg">
                                            <AlertTriangle size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-800">Pothole Reported</h4>
                                            <p className="text-sm text-slate-500 mt-1">AI Detected Location: Main St, Sector 4</p>
                                            <div className="mt-3 flex items-center gap-2">
                                                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-bold rounded">Pending</span>
                                                <span className="text-xs text-slate-400">Just now</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 opacity-60">
                                        <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                                            <CheckCircle size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-800">Water Supply Fixed</h4>
                                            <p className="text-sm text-slate-500 mt-1">Ticket #4928 Resolved</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Stats Cards */}
                            <div className="absolute top-10 right-10 bg-white p-4 rounded-xl shadow-xl border border-gray-100 animate-float z-20">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                                        <Activity size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold uppercase">Resolution Rate</p>
                                        <p className="text-xl font-bold text-slate-800">94.2%</p>
                                    </div>
                                </div>
                            </div>

                            <div className="absolute bottom-20 left-0 bg-white p-4 rounded-xl shadow-xl border border-gray-100 animate-float z-20" style={{ animationDelay: '2s' }}>
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-purple-100 text-purple-600 rounded-lg">
                                        <Users size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 font-bold uppercase">Active Citizens</p>
                                        <p className="text-xl font-bold text-slate-800">12k+</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Steps Section */}
            <section className="py-20 bg-white">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <span className="text-brand font-bold uppercase tracking-wider text-sm">How It Works</span>
                        <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-2 mb-4">Streamlined Resolution Process</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto text-lg">We've simplified the grievance redressal process into three easy steps managed by our AI core.</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 text-center px-4">
                        {[
                            {
                                title: "Report Issue",
                                desc: "Describe your grievance, upload photos, or send audio.",
                                icon: <FileText size={32} />,
                                color: "bg-blue-50 text-brand"
                            },
                            {
                                title: "AI Processing",
                                desc: "Our system automatically categorizes and routes the request.",
                                icon: <Activity size={32} />,
                                color: "bg-purple-50 text-purple-600"
                            },
                            {
                                title: "Fast Resolution",
                                desc: "Track progress in real-time until the issue is resolved.",
                                icon: <CheckCircle size={32} />,
                                color: "bg-green-50 text-green-600"
                            }
                        ].map((step, idx) => (
                            <div key={idx} className="group p-8 rounded-3xl bg-gray-50 hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-xl transition-all duration-300">
                                <div className={`w-16 h-16 mx-auto rounded-2xl ${step.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                                    {step.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-800 mb-3">{step.title}</h3>
                                <p className="text-slate-500 leading-relaxed">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Department Grid */}
            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div>
                            <span className="text-brand font-bold uppercase tracking-wider text-sm">Coverage</span>
                            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mt-2">Departments & Authorities</h2>
                        </div>

                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                        {[
                            { name: "Public Works", icon: "🏗️" },
                            { name: "Water Supply", icon: "💧" },
                            { name: "Electricity", icon: "⚡" },
                            { name: "Sanitation", icon: "🧹" },
                            { name: "Environment", icon: "🌳" },
                            { name: "Other", icon: "📦" }
                        ].map((dept, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md border border-gray-100 text-center transition-all hover:-translate-y-1 cursor-pointer">
                                <div className="text-4xl mb-3">{dept.icon}</div>
                                <h3 className="font-semibold text-slate-700 text-sm">{dept.name}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="bg-brand rounded-[2.5rem] p-12 lg:p-20 text-center relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">Ready to make a difference?</h2>
                            <p className="text-blue-100 text-lg lg:text-xl max-w-2xl mx-auto mb-10">
                                Join thousands of citizens who are actively contributing to better governance.
                            </p>
                            <Link
                                to="/register"
                                className="inline-block px-10 py-5 bg-white text-brand rounded-full font-bold text-lg shadow-2xl hover:bg-gray-50 transition-transform hover:-translate-y-1"
                            >
                                Get Started Now
                            </Link>
                        </div>

                        {/* Background Patterns */}
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                            <div className="absolute -top-24 -left-24 w-96 h-96 bg-white rounded-full"></div>
                            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-white rounded-full"></div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
