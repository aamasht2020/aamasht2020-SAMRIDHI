import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function SamridhiProfile() {
    return (
        <div className="space-y-10 sm:space-y-12">

            {/* About the Company */}
            <section>
                <div className="flex items-center justify-center gap-3 mb-6">
                    <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 text-center">About the Company</h2>
                </div>
                <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6 text-gray-700 leading-relaxed px-2">
                    <p className="text-base sm:text-lg">
                        <strong className="text-gray-800">Samridhi Milk and Agri Producer Company Limited (Samridhi MAPC)</strong> is a farmer-owned Producer Company incorporated under <strong>Chapter XXIA of the Companies Act, 2013 (Sections 378A–378ZU)</strong>, introduced via the 2020 Amendment, replacing the previous Part IXA of the 1956 Act. Established to strengthen rural livelihoods by organizing milk producers into a transparent, fair, and professionally managed dairy value chain.
                    </p>
                    <p className="text-base sm:text-lg">
                        Promoted by a <strong className="text-gray-800">highly experienced professional team</strong> that has implemented large-scale dairy programs in Rajasthan for over a decade, including the <strong>World Bank–funded National Dairy Plan–I</strong>.
                    </p>
                </div>
            </section>

            {/* Vision & Mission */}
            <section>
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-8 bg-green-600 rounded-full"></div>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Vision &amp; Mission</h2>
                </div>
                {/* Mobile pe 1 col */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                    <div className="border border-gray-100 rounded-2xl p-5 sm:p-7 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0">
                                <span className="text-xl">🌟</span>
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-gray-800">Our Vision</h3>
                        </div>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            To build a self-sustaining, farmer-owned dairy enterprise that ensures income security, transparency, and long-term prosperity for milk producers across Rajasthan.
                        </p>
                    </div>
                    <div className="border border-gray-100 rounded-2xl p-5 sm:p-7 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center flex-shrink-0">
                                <span className="text-xl">🎯</span>
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-gray-800">Our Mission</h3>
                        </div>
                        <ul className="space-y-2">
                            {[
                                'Fair and transparent village-based milk procurement',
                                'Accurate quality testing and timely payments',
                                'Safeguard small and marginal dairy farmers',
                                'Strengthen farmer institutions through good governance',
                                'Provide integrated animal productivity services',
                            ].map((m, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                    <span className="text-green-500 mt-0.5 flex-shrink-0 font-bold">→</span>
                                    <span>{m}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </section>

            {/* Project Area */}
            <section>
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-8 bg-green-600 rounded-full"></div>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Project Area &amp; Operations</h2>
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                    {/* Mobile pe stack */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                        <div className="relative bg-white flex flex-col items-center justify-center p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-gray-100">
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 self-start">
                                📍 Operational Coverage — Rajasthan
                            </p>
                            <div className="w-full flex items-center justify-center">
                                <img
                                    src="/rajasthan-map.png"
                                    alt="Rajasthan Operations Map"
                                    className="w-full max-h-[300px] sm:max-h-[420px] lg:max-h-[480px] object-contain drop-shadow-sm"
                                    onError={(e) => { e.target.src = "/Gallery/rajasthan-map.png"; }}
                                />
                            </div>
                            <div className="flex flex-wrap items-center justify-center gap-4 mt-5 pt-4 border-t border-gray-100 w-full">
                                <div className="flex items-center gap-1.5">
                                    <span className="w-3 h-3 rounded-full bg-green-800 shadow-sm flex-shrink-0"></span>
                                    <span className="text-xs text-gray-500 font-medium">Jaipur (HQ)</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <span className="w-3 h-3 rounded-full bg-green-500 shadow-sm flex-shrink-0"></span>
                                    <span className="text-xs text-gray-500 font-medium">Sikar (Active)</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <span className="w-3 h-3 rounded-full bg-amber-400 shadow-sm flex-shrink-0"></span>
                                    <span className="text-xs text-gray-500 font-medium">Upcoming Districts</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-6 sm:p-8">
                            <h3 className="text-lg font-bold text-gray-800 mb-5">Coverage Areas</h3>
                            <div className="bg-green-700 text-white rounded-xl p-4 mb-4 flex items-start gap-3">
                                <span className="text-xl flex-shrink-0">🏢</span>
                                <div><p className="font-bold text-sm">Headquarters — Jaipur</p></div>
                            </div>
                            <div className="border-l-4 border-green-500 pl-4 py-2 mb-4">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                                    <p className="font-semibold text-gray-800 text-sm">Active Operations</p>
                                </div>
                                <p className="text-gray-600 text-sm">Sikar District, Rajasthan</p>
                                <p className="text-xs text-gray-400 mt-1">Operations started: 01 Feb 2026</p>
                            </div>
                            <div className="border-l-4 border-amber-400 pl-4 py-2 mb-5">
                                <div className="flex items-center gap-2 mb-2">
                                    <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                                    <p className="font-semibold text-gray-800 text-sm">Upcoming Districts</p>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {['Deoli / Tonk', 'Ajmer', 'Jhunjhunu', 'Churu', 'Bharatpur'].map((d) => (
                                        <span key={d} className="bg-amber-50 text-amber-700 border border-amber-200 text-xs px-3 py-1 rounded-full font-medium">{d}</span>
                                    ))}
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3 mt-4">
                                <div className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
                                    <p className="text-2xl font-extrabold text-green-700">50</p>
                                    <p className="text-xs text-gray-500 mt-1">Active MPPs</p>
                                    <p className="text-xs text-gray-400">Target: 100+ by Mar 2026</p>
                                </div>
                                <div className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
                                    <p className="text-2xl font-extrabold text-green-700">1</p>
                                    <p className="text-xs text-gray-500 mt-1">Milk Chilling Centre</p>
                                    <p className="text-xs text-gray-400">Location: Sikar</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
}

function Governance() {
    return (
        <div className="space-y-10 sm:space-y-12">

            <section>
                <div className="relative bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                    <div className="h-1 bg-gradient-to-r from-green-400 via-teal-400 to-blue-400 w-full"></div>
                    <div className="flex items-center justify-between p-5 sm:p-8">
                        <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-xl overflow-hidden shadow-md flex-shrink-0 hidden md:block border border-gray-100">
                            <img src="/cow.png" alt="Cow" className="w-full h-full object-cover"
                                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=200&h=200&fit=crop"; }} />
                        </div>
                        <div className="text-center flex-1 px-4 sm:px-6">
                            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-2">Robust Governance Framework</h2>
                            <p className="text-gray-500 text-sm max-w-xl mx-auto leading-relaxed">
                                Samridhi MAPC follows a comprehensive governance framework designed to ensure farmer welfare, operational excellence, and sustainable growth
                            </p>
                        </div>
                        <div className="w-20 h-20 sm:w-28 sm:h-28 rounded-xl overflow-hidden shadow-md flex-shrink-0 hidden md:block border border-gray-100">
                            <img src="/cow.png" alt="Cow" className="w-full h-full object-cover"
                                onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=200&h=200&fit=crop"; }} />
                        </div>
                    </div>
                </div>
            </section>

            {/* Mobile pe 1 col */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                {[
                    { icon: '🏛️', title: 'Board of Directors', accent: 'border-green-500', points: ['Elected farmer representatives on the Board', 'Minimum 5 directors as per Companies Act', 'Regular Board meetings every quarter', 'Annual General Meeting (AGM) with all members', 'Independent directors for professional oversight'] },
                    { icon: '👔', title: 'Management Team', accent: 'border-amber-500', points: ['Professional CEO with dairy sector expertise', 'Dedicated COO, CHRO, and Finance teams', 'Procurement and Quality heads at field level', 'MCC and Marketing managers for operations', 'Regular performance reviews and audits'] },
                    { icon: '📋', title: 'Compliance & Audit', accent: 'border-blue-500', points: ['Registered under Companies Act, 2013 (Section 9)', 'Annual statutory audit by qualified CA', 'Internal audit for financial controls', 'Compliance with RCS and MCA regulations', 'Transparent financial reporting to members'] },
                    { icon: '🤝', title: 'Member Rights', accent: 'border-blue-500', points: ['One member, one vote — democratic structure', 'Right to attend and vote at AGM', 'Access to financial statements anytime', 'Grievance redressal within 24 hours', 'Fair share in profits and dividends'] },
                ].map((item) => (
                    <div key={item.title} className={`bg-white border border-gray-100 border-t-4 ${item.accent} rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow`}>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="text-2xl">{item.icon}</span>
                            <h3 className="text-sm sm:text-base font-bold text-gray-800">{item.title}</h3>
                        </div>
                        <ul className="space-y-2">
                            {item.points.map((pt, i) => (
                                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                                    <span className="text-green-500 mt-0.5 flex-shrink-0">→</span>
                                    <span>{pt}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </section>

            <section className="bg-gray-50 border border-gray-200 rounded-2xl p-5 sm:p-8">
                <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm border border-gray-100 flex-shrink-0">🗓️</div>
                    <div>
                        <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1">First Annual General Meeting (AGM)</h3>
                        <p className="text-sm text-green-700 font-semibold mb-2">Saturday, 14 February 2026</p>
                        <p className="text-gray-600 text-sm leading-relaxed">Samridhi MAPC successfully conducted its First AGM with active participation from farmer members, board directors, and management.</p>
                    </div>
                </div>
            </section>

            <section>
                <div className="flex items-center gap-3 mb-6">
                    <div className="w-1 h-8 bg-green-600 rounded-full"></div>
                    <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Key Governance Policies</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                        { icon: '💰', label: 'Transparent Pricing Policy', desc: 'Fair milk pricing announced timely' },
                        { icon: '📊', label: 'Financial Transparency', desc: 'Open books for all members' },
                        { icon: '⚡', label: '24hr Grievance Channel', desc: 'Quick resolution for member issues' },
                        { icon: '🌾', label: 'Farmer Welfare Policy', desc: 'Priority to small & marginal farmers' },
                        { icon: '🔬', label: 'Quality Standards', desc: 'BIS-certified testing at all MPPs' },
                        { icon: '📱', label: 'Digital Operations', desc: 'Tech-driven tracking and payments' },
                    ].map((p) => (
                        <div key={p.label} className="flex items-start gap-3 bg-white border border-gray-100 rounded-xl p-4 hover:border-green-200 hover:shadow-sm transition-all">
                            <div className="w-9 h-9 bg-gray-50 rounded-lg flex items-center justify-center text-lg flex-shrink-0 border border-gray-100">{p.icon}</div>
                            <div>
                                <p className="font-semibold text-gray-800 text-sm">{p.label}</p>
                                <p className="text-gray-400 text-xs mt-0.5">{p.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
}

export default function About() {
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">

            <div className="relative bg-gray-50 border-b border-gray-200 py-10 sm:py-12 px-4">
                <div className="max-w-screen-xl mx-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        <span className="text-gray-600 font-medium">About Us</span>
                    </div>
                    <div className="flex flex-col gap-4">
                        <div>
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">
                                About <span>Samridhi Milk and Agri Producer Company Limited</span>
                            </h1>
                            <p className="text-gray-500 text-sm sm:text-base max-w-xl">
                                Empowering Farmers | Ensuring Transparency | Building Sustainable Livelihoods
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tab bar — scrollable on mobile */}
            <div className="border-b border-gray-200 bg-white sticky top-16 z-30 overflow-x-auto">
                <div className="max-w-screen-xl mx-auto px-4">
                    <div className="flex gap-0 min-w-max">
                        <button onClick={() => setActiveTab('profile')}
                            className={`flex items-center gap-2 px-4 sm:px-6 py-4 font-semibold text-sm border-b-2 transition-all duration-200 whitespace-nowrap ${activeTab === 'profile' ? 'border-green-600 text-green-700' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}`}>
                            🏢 Samridhi Profile
                        </button>
                    </div>
                </div>
            </div>

            <div className="max-w-screen-xl mx-auto px-4 py-10 sm:py-12 pb-20">
                {activeTab === 'profile' && <SamridhiProfile />}
                {activeTab === 'governance' && <Governance />}
            </div>

            <div className="bg-gray-50 border-t border-gray-200 py-10 sm:py-12 px-4">
                <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <h2 className="text-lg sm:text-xl font-bold text-gray-800 mb-1">Join Our Growing Community</h2>
                        <p className="text-gray-500 text-sm">Be part of a farmer-owned enterprise committed to your prosperity</p>
                    </div>
                </div>
            </div>

        </div>
    );
}