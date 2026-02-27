import React from 'react';
import { UserPlus, Edit3, Cpu, CheckSquare, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const HowItWorks = () => {
    const steps = [
        {
            icon: <UserPlus size={24} />,
            title: "Register & Login",
            desc: "Create a secure account using your mobile number. We use strict authentication to ensure genuine citizen reporting.",
            color: "bg-blue-500"
        },
        {
            icon: <Edit3 size={24} />,
            title: "Submit Grievance",
            desc: "Fill out a simple form. Upload images, record voice notes, or type details. Location is auto-detected for pin-point accuracy.",
            color: "bg-indigo-500"
        },
        {
            icon: <Cpu size={24} />,
            title: "AI Processing",
            desc: "Our AI engine analyzes your complaint, categorizes it (e.g., 'Sanitation'), assigns a priority, and automatically routes it.",
            color: "bg-purple-500"
        },
        {
            icon: <CheckSquare size={24} />,
            title: "Officer Resolution",
            desc: "The assigned officer receives an alert. Once fixed, they upload photographic proof to the system to mark it as resolved.",
            color: "bg-pink-500"
        },
        {
            icon: <Star size={24} />,
            title: "Feedback Loop",
            desc: "You receive a notification. Review the resolution proof and rate the service. If unsatisfied, you can reopen the ticket instantly.",
            color: "bg-orange-500"
        }
    ];

    return (
        <div className="py-20 bg-slate-50/50">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="text-center mb-20">
                    <span className="text-brand font-bold uppercase tracking-wider text-sm">Process</span>
                    <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 mt-2 mb-6">How It Works</h1>
                    <p className="text-xl text-slate-500 max-w-xl mx-auto">
                        From problem to solution in 5 simple, transparent steps.
                    </p>
                </div>

                <div className="relative">
                    {/* Vertical Line */}
                    <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2 hidden md:block"></div>
                    <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2 block md:hidden"></div>

                    <div className="space-y-16">
                        {steps.map((step, index) => (
                            <div key={index} className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''} group`}>

                                {/* Icon/Marker */}
                                <div className={`absolute left-8 md:left-1/2 -translate-x-1/2 flex items-center justify-center w-14 h-14 rounded-full ${step.color} text-white shadow-xl ring-8 ring-white z-10 transition-transform group-hover:scale-110`}>
                                    {step.icon}
                                </div>

                                {/* Content Card */}
                                <div className={`w-full md:w-1/2 pl-24 md:pl-0 ${index % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                                    <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                                        <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Step {index + 1}</div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
                                        <p className="text-slate-500 leading-relaxed font-medium">{step.desc}</p>
                                    </div>
                                </div>

                                {/* Empty Spacer */}
                                <div className="hidden md:block w-1/2"></div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-20 text-center">
                    <Link to="/register" className="inline-flex items-center justify-center px-10 py-5 bg-brand text-white font-bold rounded-full text-lg shadow-lg hover:bg-blue-800 hover:shadow-xl transition-all hover:-translate-y-1">
                        Start Your Journey
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default HowItWorks;
