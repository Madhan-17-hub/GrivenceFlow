import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white pt-12 pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand Section */}
                    <div className="mb-6 md:mb-0">
                        <div className="flex items-center gap-2 mb-4">
                            <Link to="/" className="flex items-center gap-2 group">
                                <div className="bg-brand/20 p-2 rounded-xl group-hover:bg-brand/30 transition-colors">
                                    <ShieldCheck className="text-brand w-6 h-6" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xl font-bold text-white leading-none tracking-tight">Grievance<span className="text-brand">Flow</span></span>
                                </div>
                            </Link>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed mb-4">
                            Empowering citizens with a transparent, efficient, and automated grievance resolution system.
                            Your voice matters.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-gray-400 hover:text-accent transition-colors"><Instagram size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-white">Quick Links</h3>
                        <ul className="space-y-2">
                            <li><Link to="/" className="text-gray-400 hover:text-accent transition-colors text-sm">Home</Link></li>
                            <li><Link to="/about" className="text-gray-400 hover:text-accent transition-colors text-sm">About Us</Link></li>
                            <li><Link to="/how-it-works" className="text-gray-400 hover:text-accent transition-colors text-sm">How It Works</Link></li>
                            <li><Link to="/contact" className="text-gray-400 hover:text-accent transition-colors text-sm">Contact Support</Link></li>
                        </ul>
                    </div>

                    {/* Government/Official Links */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-white">Information</h3>
                        <ul className="space-y-2">
                            <li><Link to="/privacy" className="text-gray-400 hover:text-accent transition-colors text-sm">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="text-gray-400 hover:text-accent transition-colors text-sm">Terms of Service</Link></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">RTI Act</a></li>
                            <li><a href="#" className="text-gray-400 hover:text-accent transition-colors text-sm">Citizen Charter</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-lg font-semibold mb-4 text-white">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 text-gray-400 text-sm">
                                <MapPin size={18} className="mt-0.5 text-accent flex-shrink-0" />
                                <span>No. 123, Government Complex,<br />Chennai, Tamil Nadu - 600001</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400 text-sm">
                                <Phone size={18} className="text-accent flex-shrink-0" />
                                <span>+91 44 1234 5678</span>
                            </li>
                            <li className="flex items-center gap-3 text-gray-400 text-sm">
                                <Mail size={18} className="text-accent flex-shrink-0" />
                                <span>support@grievanceflow.gov.in</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
                    <p>&copy; {new Date().getFullYear()} Citizen Grievance Redressal Platform. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
