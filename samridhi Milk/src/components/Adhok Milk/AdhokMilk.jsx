import React, { useState } from "react";

function AdhocForm() {
    const [form, setForm] = useState({ name: "", phone: "", quantity: "", address: "", date: "" });
    const [submitted, setSubmitted] = useState(false);
    const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

    if (submitted) return (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-8 sm:p-10 text-center">
            <div className="text-5xl mb-4">✅</div>
            <h3 className="text-xl font-bold text-green-800 mb-2">Order Request Submitted!</h3>
            <p className="text-gray-600 text-sm mb-4">Our team will contact you within <strong>2-4 hours</strong>.</p>
            <button onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", quantity: "", address: "", date: "" }); }}
                className="mt-4 text-green-700 text-sm font-semibold underline">Place another order</button>
        </div>
    );

    return (
        /* ✅ FIX: p-10 → p-5 sm:p-8 mobile pe zyada padding nahi */
        <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-lg space-y-5">
            {/* ✅ FIX: Mobile pe 1 col */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                    <label className="text-sm font-semibold text-gray-600">Full Name *</label>
                    <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Aapka naam"
                        className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition" />
                </div>
                <div>
                    <label className="text-sm font-semibold text-gray-600">Phone Number *</label>
                    <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition" />
                </div>
                <div>
                    <label className="text-sm font-semibold text-gray-600">Quantity (Litres) *</label>
                    <input required type="number" value={form.quantity} onChange={(e) => setForm({ ...form, quantity: e.target.value })}
                        placeholder="e.g. 50"
                        className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition" />
                </div>
                <div>
                    <label className="text-sm font-semibold text-gray-600">Delivery Date *</label>
                    <input required type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition" />
                </div>
            </div>
            <div>
                <label className="text-sm font-semibold text-gray-600">Delivery Address *</label>
                <textarea required rows="3" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
                    placeholder="Delivery address likhein..."
                    className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition resize-none"></textarea>
            </div>
            <button onClick={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="w-full bg-green-700 text-white py-3.5 rounded-xl font-semibold hover:bg-green-800 transition min-h-[48px]">
                Submit Adhoc Order
            </button>
        </div>
    );
}

function YearlyForm() {
    const [form, setForm] = useState({ name: "", org: "", phone: "", email: "", address: "", startDate: "" });
    const [submitted, setSubmitted] = useState(false);

    if (submitted) return (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-8 sm:p-10 text-center">
            <div className="text-5xl mb-4">✅</div>
            <h3 className="text-xl font-bold text-green-800 mb-2">Request Submitted!</h3>
            <p className="text-gray-600 text-sm">Our team will contact you within <strong>24 hours</strong>.</p>
            <button onClick={() => setSubmitted(false)} className="mt-4 text-green-700 text-sm font-semibold underline">Submit another request</button>
        </div>
    );

    return (
        <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-8 shadow-lg space-y-5">
            {/* ✅ FIX: Mobile pe 1 col */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                <div>
                    <label className="text-sm font-semibold text-gray-600">Contact Person *</label>
                    <input required type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Aapka naam"
                        className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition" />
                </div>
                <div>
                    <label className="text-sm font-semibold text-gray-600">Organisation</label>
                    <input type="text" value={form.org} onChange={(e) => setForm({ ...form, org: e.target.value })}
                        placeholder="Company / Organisation naam"
                        className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition" />
                </div>
                <div>
                    <label className="text-sm font-semibold text-gray-600">Phone Number *</label>
                    <input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition" />
                </div>
                <div>
                    <label className="text-sm font-semibold text-gray-600">Email</label>
                    <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="email@example.com"
                        className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition" />
                </div>
                <div>
                    <label className="text-sm font-semibold text-gray-600">Preferred Start Date *</label>
                    <input required type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                        className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition" />
                </div>
                <div>
                    <label className="text-sm font-semibold text-gray-600">Delivery Address *</label>
                    <input required type="text" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })}
                        placeholder="Delivery address"
                        className="w-full mt-1 border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 transition" />
                </div>
            </div>
            <button onClick={(e) => { e.preventDefault(); setSubmitted(true); }}
                className="w-full bg-green-700 text-white py-3.5 rounded-xl font-semibold hover:bg-green-800 transition min-h-[48px]">
                Submit Yearly Supply Request
            </button>
        </div>
    );
}

export default function AdhokMilk() {
    const [activeTab, setActiveTab] = useState("adhoc");

    return (
        <div className="min-h-screen bg-gray-50 overflow-x-hidden">

            {/* Hero */}
            <div className="bg-white border-b py-10 sm:py-12 px-4">
                <div className="max-w-5xl mx-auto text-center">
                    <div className="flex items-center justify-center gap-2 text-sm text-gray-400 mb-4">
                        <span className="text-green-700 font-semibold">Bulk Orders</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3">Bulk Milk Supply</h1>
                    <p className="text-gray-500 text-sm sm:text-base">One-time adhoc order ya annual contract — dono options ek hi jagah</p>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-4 py-8 sm:py-10">

                {/* ✅ Tabs — mobile pe full width */}
                <div className="flex justify-center mb-6 sm:mb-8 bg-gray-100 p-1 rounded-xl w-full sm:w-fit mx-auto">
                    <button onClick={() => setActiveTab("adhoc")}
                        className={`flex-1 sm:flex-none px-4 sm:px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === "adhoc" ? "bg-white text-green-700 shadow" : "text-gray-500"}`}>
                        🥛 Adhoc Order
                    </button>
                    <button onClick={() => setActiveTab("yearly")}
                        className={`flex-1 sm:flex-none px-4 sm:px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === "yearly" ? "bg-white text-green-700 shadow" : "text-gray-500"}`}>
                        📋 For Yearly
                    </button>
                </div>

                {activeTab === "adhoc" ? <AdhocForm /> : <YearlyForm />}

            </div>
        </div>
    );
}