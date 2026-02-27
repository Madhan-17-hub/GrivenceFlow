import React from 'react';
import { Mail, Phone, MapPin, Send, HelpCircle } from 'lucide-react';

const Contact = () => {
    return (
        <div className="py-20 bg-slate-50/50 min-h-screen">
            <div className="container mx-auto px-6 max-w-6xl">
                <div className="text-center mb-16">
                    <span className="text-brand font-bold uppercase tracking-wider text-sm">Support</span>
                    <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mt-2 mb-6">Get in Touch</h1>
                    <p className="text-xl text-slate-500 max-w-xl mx-auto">
                        Have questions or facing issues? We are here to help you 24/7.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
                    {/* Contact Info */}
                    <div className="space-y-8">
                        <div className="bg-brand text-white p-10 rounded-[2rem] shadow-brand-lg relative overflow-hidden">
                            <div className="relative z-10">
                                <h2 className="text-3xl font-bold mb-6">Contact Information</h2>
                                <p className="text-blue-100 mb-8 text-lg">
                                    Fill out the form or reach us directly via these channels.
                                </p>

                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                                            <Phone size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-blue-200 uppercase tracking-wider">Helpline</p>
                                            <p className="font-semibold text-xl">+91 1234567890</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                                            <Mail size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-blue-200 uppercase tracking-wider">Email Support</p>
                                            <p className="font-semibold text-xl">support@grievance.gov.in</p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm flex-shrink-0">
                                            <MapPin size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-blue-200 uppercase tracking-wider">Headquarters</p>
                                            <p className="font-medium text-lg leading-snug opacity-90">
                                                No. 123, Government Secretariat Complex,<br />
                                                Chennai, Tamil Nadu - 600001
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {/* Circles */}
                            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-white opacity-10 rounded-full blur-2xl"></div>
                        </div>

                        {/* FAQ Teaser */}
                        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-6">
                            <div className="bg-orange-50 text-orange-600 p-4 rounded-full">
                                <HelpCircle size={32} />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-900 text-lg">Check our FAQ</h3>
                                <p className="text-slate-500 text-sm mt-1">Find quick answers to common questions about reporting.</p>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-gray-100">
                        <h2 className="text-2xl font-bold text-slate-900 mb-8">Send us a Message</h2>
                        <form className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Your Name</label>
                                <input type="text" className="w-full px-6 py-4 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand/20 focus:border-brand outline-none transition font-medium text-slate-900" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
                                <input type="email" className="w-full px-6 py-4 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand/20 focus:border-brand outline-none transition font-medium text-slate-900" placeholder="john@example.com" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Message</label>
                                <textarea rows="5" className="w-full px-6 py-4 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand/20 focus:border-brand outline-none transition font-medium text-slate-900 resize-none" placeholder="How can we help you?"></textarea>
                            </div>
                            <button type="submit" className="w-full py-4 bg-brand hover:bg-blue-800 text-white font-bold rounded-xl shadow-brand-md hover:shadow-brand-lg transition-all transform hover:-translate-y-1 flex items-center justify-center gap-2">
                                <Send size={20} /> Send Message
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
