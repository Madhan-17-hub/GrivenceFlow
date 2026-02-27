import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Menu, X, ChevronDown, LayoutDashboard, FileText, ShieldCheck } from 'lucide-react';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Handle scroll effect for glassmorphism
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleLogout = () => {
        logout();
        setIsMenuOpen(false);
        navigate('/login');
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'How It Works', path: '/how-it-works' },
        { name: 'Contact', path: '/contact' },
    ];

    const isActive = (path) => location.pathname === path;

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
                    ? 'bg-surface/90 backdrop-blur-md shadow-md border-b border-gray-200/50 py-3'
                    : 'bg-transparent py-5'
                }`}
        >
            <div className="container mx-auto px-6">
                <div className="flex justify-between items-center">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="bg-brand/10 p-2 rounded-xl group-hover:bg-brand/20 transition-colors">
                            <ShieldCheck className="text-brand w-6 h-6" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-xl font-bold text-slate-800 leading-none tracking-tight">Grievance<span className="text-brand">Flow</span></span>
                            <span className="text-[10px] text-slate-500 font-semibold tracking-widest uppercase mt-1">Citizen Portal</span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-1 bg-surface/50 p-1 rounded-full border border-gray-200/50 backdrop-blur-sm">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${isActive(link.path)
                                        ? 'bg-brand text-white shadow-sm'
                                        : 'text-slate-600 hover:text-brand hover:bg-brand/5'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Right Side Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        {user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
                                    className="flex items-center gap-2 text-slate-700 hover:text-brand transition-colors focus:outline-none bg-surface/50 hover:bg-white pl-1 pr-3 py-1 rounded-full border border-transparent hover:border-gray-200"
                                >
                                    <div className="w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center font-bold text-sm shadow-sm ring-2 ring-white">
                                        {user.full_name?.charAt(0) || 'U'}
                                    </div>
                                    <span className="text-sm font-semibold max-w-[100px] truncate">{user.full_name?.split(' ')[0]}</span>
                                    <ChevronDown size={14} className={`transition-transform duration-200 ${isProfileDropdownOpen ? 'rotate-180' : ''}`} />
                                </button>

                                {/* Dropdown Menu */}
                                {isProfileDropdownOpen && (
                                    <div className="absolute right-0 mt-3 w-56 bg-white rounded-2xl shadow-xl border border-gray-100 py-2 animate-fade-in-down origin-top-right overflow-hidden">
                                        <div className="px-5 py-3 bg-slate-50 border-b border-gray-100">
                                            <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Signed in as</p>
                                            <p className="text-sm font-semibold text-slate-800 truncate mt-1">{user.mobile}</p>
                                            <span className="inline-block mt-2 px-2 py-0.5 bg-brand/10 text-brand text-[10px] font-bold rounded-full uppercase border border-brand/20">
                                                {user.role}
                                            </span>
                                        </div>

                                        <div className="p-1">
                                            <Link
                                                to="/dashboard"
                                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-brand rounded-xl transition-colors"
                                                onClick={() => setIsProfileDropdownOpen(false)}
                                            >
                                                <LayoutDashboard size={16} /> Dashboard
                                            </Link>
                                            <Link
                                                to="/profile"
                                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50 hover:text-brand rounded-xl transition-colors"
                                                onClick={() => setIsProfileDropdownOpen(false)}
                                            >
                                                <User size={16} /> My Profile
                                            </Link>
                                            <div className="border-t border-gray-100 my-1"></div>
                                            <button
                                                onClick={handleLogout}
                                                className="w-full text-left flex items-center gap-3 px-4 py-2.5 text-sm text-danger hover:bg-red-50 hover:text-red-600 rounded-xl transition-colors"
                                            >
                                                <LogOut size={16} /> Logout
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link
                                    to="/login"
                                    className="text-slate-600 font-semibold text-sm hover:text-brand px-4 py-2 transition-colors"
                                >
                                    Log In
                                </Link>
                                <Link
                                    to="/register"
                                    className="bg-brand hover:bg-blue-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold shadow-brand-sm hover:shadow-brand-md transition-all hover:-translate-y-0.5 active:translate-y-0"
                                >
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="p-2 text-slate-600 hover:text-brand hover:bg-slate-100 rounded-lg transition-colors focus:outline-none"
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                {isMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-xl py-4 animate-fade-in-down px-4">
                        <div className="flex flex-col space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsMenuOpen(false)}
                                    className={`px-4 py-3 rounded-xl text-sm font-medium transition-colors ${isActive(link.path)
                                            ? 'bg-brand/10 text-brand'
                                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}

                            <div className="border-t border-gray-100 my-2"></div>

                            {user ? (
                                <>
                                    <div className="px-4 py-2">
                                        <p className="text-sm font-semibold text-slate-800">{user.full_name}</p>
                                        <p className="text-xs text-slate-500">{user.mobile}</p>
                                    </div>
                                    <Link
                                        to="/dashboard"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-xl"
                                    >
                                        <LayoutDashboard size={18} /> Dashboard
                                    </Link>
                                    <button
                                        onClick={handleLogout}
                                        className="w-full text-left flex items-center gap-3 px-4 py-3 text-sm font-medium text-danger hover:bg-red-50 rounded-xl"
                                    >
                                        <LogOut size={18} /> Logout
                                    </button>
                                </>
                            ) : (
                                <div className="flex flex-col gap-3 pt-2">
                                    <Link
                                        to="/login"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="w-full text-center border border-gray-200 text-slate-700 px-4 py-3 rounded-xl font-semibold hover:bg-slate-50 transition-colors"
                                    >
                                        Log In
                                    </Link>
                                    <Link
                                        to="/register"
                                        onClick={() => setIsMenuOpen(false)}
                                        className="w-full text-center bg-brand text-white px-4 py-3 rounded-xl font-semibold hover:bg-blue-700 shadow-md transition-colors"
                                    >
                                        Create Account
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
