// GOVERNANCE.JSX
import React from 'react'
import { Link } from 'react-router-dom'

export default function Governance() {
    return (
        <div className="min-h-screen bg-white overflow-x-hidden">

            <div className="bg-gray-50 border-b border-gray-200 py-8 sm:py-10 px-4">
                <div className="max-w-screen-xl mx-auto">
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">Governance</h1>
                </div>
            </div>

            <div className="max-w-screen-xl mx-auto px-4 py-10 sm:py-12 space-y-10 sm:space-y-12">

                {/* Intro */}
                <section>
                    <div className="relative bg-gray-100 rounded-2xl p-5 sm:p-8">
                        {/* ✅ Cow images hidden on mobile — sirf md+ pe dikhengi */}
                        <div className="flex items-center justify-between gap-4">
                            <img
                                src="https://media.istockphoto.com/id/545785560/photo/side-view-of-holstein-cow-in-a-meadow.jpg?s=612x612&w=0&k=20&c=JRGpiYQZODG9_C9a4_UTElc8NjuCxDYzbT-NNzG_IKw="
                                alt="Cow"
                                className="h-32 sm:h-48 md:h-60 w-auto object-cover rounded-xl shadow-md hidden md:block flex-shrink-0"
                            />
                            <div className="text-center flex-1 px-2 sm:px-4">
                                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">Robust Governance Framework</h2>
                                <p className="text-gray-600 mt-2 text-sm sm:text-base">
                                    Samridhi MAPC follows a comprehensive governance framework designed to ensure farmer welfare, operational excellence, and sustainable growth.
                                </p>
                            </div>
                            <img
                                src="https://media.istockphoto.com/id/545785560/photo/side-view-of-holstein-cow-in-a-meadow.jpg?s=612x612&w=0&k=20&c=JRGpiYQZODG9_C9a4_UTElc8NjuCxDYzbT-NNzG_IKw="
                                alt="Cow"
                                className="h-32 sm:h-48 md:h-60 w-auto object-cover rounded-xl shadow-md hidden md:block flex-shrink-0"
                            />
                        </div>
                    </div>
                </section>

                {/* Cards — Mobile pe 1 col */}
                <section className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                    {[
                        { icon: '🏛️', title: 'Board of Directors', accent: 'border-green-500', points: ['Elected farmer representatives on the Board', 'Minimum 5 directors as per Companies Act', 'Regular Board meetings every quarter', 'Annual General Meeting (AGM) with all members', 'Independent directors for professional oversight'] },
                        { icon: '👔', title: 'Management Team', accent: 'border-green-500', points: ['Professional CEO with dairy sector expertise', 'Dedicated COO, CHRO, and Finance teams', 'Procurement and Quality heads at field level', 'MCC and Marketing managers for operations', 'Regular performance reviews and audits'] },
                        { icon: '📋', title: 'Compliance & Audit', accent: 'border-green-500', points: ['Registered under Companies Act, 2013 (Section 9)', 'Annual statutory audit by qualified CA', 'Internal audit for financial controls', 'Compliance with RCS and MCA regulations', 'Transparent financial reporting to members'] },
                        { icon: '🤝', title: 'Member Rights', accent: 'border-green-500', points: ['One member, one vote — democratic structure', 'Right to attend and vote at AGM', 'Access to financial statements anytime', 'Grievance redressal within 24 hours', 'Fair share in profits and dividends'] },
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

                {/* AGM */}
                <section className="bg-gray-50 border border-gray-200 rounded-2xl p-5 sm:p-8">
                    <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                        <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-3xl shadow-sm border border-gray-100 flex-shrink-0">🗓️</div>
                        <div>
                            <h3 className="text-base sm:text-lg font-bold text-gray-800 mb-1">First Annual General Meeting (AGM)</h3>
                            <p className="text-sm text-green-700 font-semibold mb-2">Saturday, 14 February 2026</p>
                            <p className="text-gray-600 text-sm leading-relaxed">Samridhi MAPC successfully conducted its First AGM with active participation from farmer members, board directors, and management.</p>
                        </div>
                    </div>
                </section>

                {/* Key Policies */}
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
        </div>
    )
}