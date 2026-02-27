import React from 'react';
import { Target, Cpu, ShieldCheck } from 'lucide-react';

const About = () => {
    return (
        <div className="py-20 bg-slate-50/50">
            <div className="container mx-auto px-6 max-w-5xl">
                <div className="text-center mb-16">
                    <span className="text-brand font-bold uppercase tracking-wider text-sm">Who We Are</span>
                    <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mt-2 mb-6">Revolutionizing Governance</h1>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto">
                        Building a bridge of trust between citizens and administration through transparency and technology.
                    </p>
                </div>

                <div className="space-y-12">
                    {/* Mission */}
                    <section className="group bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all flex flex-col md:flex-row items-center gap-10">
                        <div className="flex-1 space-y-4">
                            <div className="w-12 h-12 bg-blue-50 bg-opacity-50 rounded-2xl flex items-center justify-center text-brand mb-2 group-hover:scale-110 transition-transform">
                                <Target size={28} />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900">Our Mission</h2>
                            <p className="text-slate-500 leading-relaxed text-lg">
                                The AI-Powered Citizen Grievance Redressal Platform aims to democratize public service.
                                We believe in a governance model that is invisible yet omnipresent—transparent, responsive, and accountable.
                                By leveraging cutting-edge AI, we ensure that every voice is heard and resolved efficiently.
                            </p>
                        </div>
                        <div className="flex-1 flex justify-center">
                            <div className="relative w-64 h-64 bg-slate-50 rounded-full flex items-center justify-center">
                                <div className="absolute inset-0 border border-gray-100 rounded-full animate-[spin_10s_linear_infinite]"></div>
                                <div className="absolute inset-4 border border-gray-200 rounded-full animate-[spin_15s_linear_infinite_reverse]"></div>
                                <span className="text-6xl animate-bounce">🎯</span>
                            </div>
                        </div>
                    </section>

                    {/* AI Technology */}
                    <section className="group bg-white p-10 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition-all flex flex-col md:flex-row-reverse items-center gap-10">
                        <div className="flex-1 space-y-4">
                            <div className="w-12 h-12 bg-purple-50 bg-opacity-50 rounded-2xl flex items-center justify-center text-purple-600 mb-2 group-hover:scale-110 transition-transform">
                                <Cpu size={28} />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-900">Powered by AI</h2>
                            <p className="text-slate-500 leading-relaxed text-lg">
                                Traditional systems suffer from manual bottlenecks. Our platform uses
                                <span className="text-slate-900 font-semibold"> Advanced NLP</span> to contextually understand complaints.
                                Whether it's a pothole or water leakage, our AI instantly routes it to the exact field officer,
                                cutting down processing time by <span className="text-green-600 font-bold">70%</span>.
                            </p>
                        </div>
                        <div className="flex-1 flex justify-center">
                            <div className="relative w-64 h-64 bg-purple-50/30 rounded-full flex items-center justify-center">
                                <div className="absolute inset-0 border border-purple-100 rounded-full animate-pulse"></div>
                                <span className="text-6xl animate-pulse">🤖</span>
                            </div>
                        </div>
                    </section>

                    {/* Transparency */}
                    <section className="bg-brand text-white p-12 rounded-[2.5rem] text-center relative overflow-hidden">
                        <div className="relative z-10">
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 backdrop-blur-sm">
                                <ShieldCheck size={32} />
                            </div>
                            <h2 className="text-3xl font-bold mb-4">Uncompromising Privacy</h2>
                            <p className="text-blue-100 text-lg max-w-2xl mx-auto leading-relaxed">
                                Your data security is paramount. We employ military-grade encryption and strictly adhere to
                                government data protection standards. Report issues without fear—your identity is protected.
                            </p>
                        </div>

                        {/* Background Decor */}
                        <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default About;
