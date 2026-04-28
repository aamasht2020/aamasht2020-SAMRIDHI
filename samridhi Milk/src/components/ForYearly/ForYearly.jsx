import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function ForYearly() {
    const [form, setForm] = useState({ name: '', org: '', phone: '', email: '', address: '', startDate: '' })
    const [submitted, setSubmitted] = useState(false)

    const handleSubmit = (e) => {
        e.preventDefault()
        setSubmitted(true)
    }

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">

            {/* Hero */}
            <div className="bg-gray-50 border-b border-gray-200 py-10 sm:py-12 px-4">
                <div className="max-w-screen-xl mx-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-4 flex-wrap">
                        <Link to="/" className="hover:text-green-600 transition-colors">Home</Link>
                        <span>›</span>
                        <span className="text-gray-600">Bulk Orders</span>
                        <span>›</span>
                        <span className="text-green-700 font-medium">Yearly Supply</span>
                    </div>
                    <div className="flex flex-col gap-4">
                        <div>
                            <span className="inline-block bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">Annual Contract</span>
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">
                                Yearly Milk <span className="text-green-700">Supply</span>
                            </h1>
                            <p className="text-gray-500 max-w-xl text-sm leading-relaxed">
                                Lock in the best rates with an annual milk supply contract from Samridhi MAPC. Ideal for hotels, hospitals, schools, canteens, and dairy businesses.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-screen-xl mx-auto px-4 py-8 sm:py-12">
                {/* ✅ FIX: Mobile pe stack, lg pe 3 col */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10">

                    {/* LEFT — Form */}
                    <div className="lg:col-span-2 space-y-8 sm:space-y-10">

                        <div>
                            <div className="flex items-center gap-3 mb-5">
                                <div className="w-7 h-7 bg-green-700 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">2</div>
                                <h2 className="text-base sm:text-lg font-bold text-gray-800">Fill Contract Details</h2>
                            </div>

                            {submitted ? (
                                <div className="bg-green-50 border border-green-200 rounded-2xl p-6 sm:p-8 text-center">
                                    <div className="text-5xl mb-4">✅</div>
                                    <h3 className="text-xl font-bold text-green-800 mb-2">Request Submitted!</h3>
                                    <p className="text-gray-600 text-sm mb-1">Our team will contact you within <strong>24 hours</strong> to finalize your annual contract.</p>
                                    <p className="text-gray-400 text-xs mt-3">Questions? Email us at <strong className="text-green-700">info@samridhimapc.com</strong></p>
                                    <button onClick={() => setSubmitted(false)} className="mt-5 text-green-700 text-sm font-semibold underline">Submit another request</button>
                                </div>
                            ) : (
                                <div className="bg-white border border-gray-100 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
                                    {/* ✅ FIX: Mobile pe 1 col */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Contact Person *</label>
                                            <input type="text" required value={form.name}
                                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                                                placeholder="Your full name"
                                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-200 transition" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Organisation / Business</label>
                                            <input type="text" value={form.org}
                                                onChange={(e) => setForm({ ...form, org: e.target.value })}
                                                placeholder="Hotel, school, hospital etc."
                                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-200 transition" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Phone Number *</label>
                                            <input type="tel" required value={form.phone}
                                                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                                placeholder="+91 XXXXX XXXXX"
                                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-200 transition" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Email Address</label>
                                            <input type="email" value={form.email}
                                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                                placeholder="your@email.com"
                                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-200 transition" />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Preferred Start Date *</label>
                                            <input type="date" required value={form.startDate}
                                                onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-200 transition" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-600 mb-1.5">Delivery Address *</label>
                                            <input type="text" required value={form.address}
                                                onChange={(e) => setForm({ ...form, address: e.target.value })}
                                                placeholder="City, District"
                                                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm text-gray-700 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-200 transition" />
                                        </div>
                                    </div>

                                    <button onClick={handleSubmit}
                                        className="w-full bg-green-700 text-white font-bold py-3.5 rounded-xl hover:bg-green-800 transition-all duration-200 text-sm shadow-sm hover:shadow-md min-h-[48px]">
                                        Submit Contract Request →
                                    </button>
                                    <p className="text-center text-xs text-gray-400">Our team will call within 24 hours to finalize the contract</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT Sidebar */}
                    <div className="space-y-5">
                        <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
                            <h3 className="font-bold text-gray-800 mb-3 text-sm">Also Check</h3>
                            <Link to="/bulk-orders/adhoc"
                                className="flex items-center justify-between p-3 bg-white rounded-xl border border-gray-100 hover:border-green-300 hover:shadow-sm transition-all group">
                                <div>
                                    <p className="text-sm font-semibold text-gray-800 group-hover:text-green-700">Adhoc Milk Supply</p>
                                    <p className="text-xs text-gray-400">One-time order — no commitment</p>
                                </div>
                                <span className="text-gray-300 group-hover:text-green-500 transition-colors">→</span>
                            </Link>
                        </div>
                    </div>

                </div>
            </div>

        </div>
    )
}