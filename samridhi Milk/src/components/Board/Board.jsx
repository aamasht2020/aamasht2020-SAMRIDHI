// ═══════════════════════════════════════════════
// Board.jsx — Mobile Responsive
// ═══════════════════════════════════════════════
import React from 'react'

export default function Board() {
    return (
        <div className="min-h-screen bg-white overflow-x-hidden">

            <div className="bg-gray-50 border-b border-gray-200 py-8 sm:py-10 px-4">
                <div className="max-w-screen-xl mx-auto">
                    <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">
                        Message from Chairman
                    </h1>
                </div>
            </div>

            <div className="max-w-screen-xl mx-auto px-4 py-8 sm:py-10">

                <section className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                    <div className="p-5 sm:p-6 md:p-8">
                        {/* Mobile: photo on top, text below */}
                        <div className="flex flex-col sm:flex-row gap-6 sm:gap-8">

                            {/* Chairman Photo */}
                            <div className="flex flex-col items-center flex-shrink-0">
                                <div className="w-36 h-44 sm:w-48 sm:h-56 rounded-2xl overflow-hidden border border-gray-200 shadow-md relative">
                                    <img
                                        src="/Gallery/Raheshkumar.png"
                                        alt="Rahesh Kumar - Chairman"
                                        loading="lazy"
                                        className="w-full h-full object-cover object-top"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.nextSibling.style.display = 'flex';
                                        }}
                                    />
                                    <div className="w-full h-full hidden flex-col items-center justify-center bg-gradient-to-br from-green-50 to-gray-100 absolute inset-0">
                                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-green-700 flex items-center justify-center mb-3 shadow-md">
                                            <span className="text-white text-xl sm:text-2xl font-extrabold">RK</span>
                                        </div>
                                    </div>
                                </div>
                                <p className="mt-3 font-extrabold text-gray-800 text-base text-center">Rahesh Kumar</p>
                                <p className="text-green-700 text-xs font-semibold text-center">Chairman</p>
                            </div>

                            {/* Message Text */}
                            <div className="flex-1 min-w-0">
                                <p className="text-xs text-black-400 font-semibold uppercase tracking-widest mb-1">Chairman's Message</p>
                                <p className="text-sm text-black-500 mb-4">Samridhi Milk and Agri Producer Company Limited</p>

                                <div className="space-y-3 text-black-700 text-lg leading-relaxed">
                                    <p>Welcome to Samridhi Milk and Agri Producer Company Limited, a farmer-owned organization committed to empowering dairy producers and strengthening rural livelihoods.</p>

                                    <p>Samridhi is a Producer Company incorporated under Chapter XXIA of the Companies Act, 2013 (Sections 378A–378ZU) in the state of Rajasthan. The Company has been established with the objective of creating a transparent, efficient, and sustainable dairy ecosystem for its producer members.</p>

                                    <p>Our organization is driven by the vision of enabling milk producers to realize the true value of their produce through collective strength and professional management. Samridhi directly procures milk from its producer members, ensuring fair pricing, quality assurance, and timely payments. We are committed to maintaining high standards of food safety and quality while undertaking the procurement and marketing of milk and milk products in compliance with applicable regulations.</p>

                                    <p>Beyond procurement and marketing, Samridhi focuses on building a strong support system for dairy farmers. Through technical assistance, animal health services, and extension activities, we aim to improve productivity, enhance milk quality, and increase the incomes of our members. Our approach integrates modern technology, transparent systems, and farmer-centric services to create a sustainable dairy value chain.</p>

                                    <p>We are proud to share that Samridhi commenced its operations on 1st February 2026 from Sikar, Rajasthan. With the continued support of our producer members and stakeholders, the Company is preparing for expansion into Jhunjhunu, Bharatpur, and nearby districts, along with the establishment of additional Milk Chilling Centres to strengthen procurement infrastructure and service delivery.</p>

                                    <p>At Samridhi, we believe that when farmers unite with a shared vision and professional management, they can build institutions that are economically strong and socially impactful. Our mission is to create a sustainable, inclusive, and farmer-led dairy enterprise that contributes to the prosperity of our members and the overall development of the dairy sector.</p>

                                    <p>We invite all stakeholders, partners, and producer members to join us in this journey towards building a stronger and more prosperous dairy future.</p>
                                </div>

                                <div className="mt-5 pt-4 border-t border-gray-100">
                                    <p className="font-bold text-gray-800 text-sm">Rahesh Kumar</p>
                                    <p className="text-green-700 text-xs font-semibold">Chairman</p>
                                    <p className="text-black-400 text-xs">Samridhi Milk and Agri Producer Company Limited</p>
                                </div>
                            </div>

                        </div>
                    </div>
                </section>

            </div>
        </div>
    )
}