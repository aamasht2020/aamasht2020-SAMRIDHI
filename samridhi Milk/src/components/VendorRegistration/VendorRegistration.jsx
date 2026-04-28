import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function VendorRegistration() {
    const [form, setForm] = useState({
        vendorName: '', contact: '', contactPerson: '',
        fax: '', email: '', designation: '',
        address: '', productDetail: '',
    })
    const [submitted, setSubmitted] = useState(false)

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
    const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true) }

    const inputClass = "w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition bg-white"
    const labelClass = "block text-sm font-medium text-gray-700 mb-1.5"

    return (
        <div className="min-h-screen bg-gray-50">

            {/* Hero */}
            <div className="bg-white border-b border-gray-200 py-10 px-4">
                <div className="max-w-screen-xl mx-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        <Link to="/" className="hover:text-green-600 transition-colors">Home</Link>
                        <span>›</span>
                        <span className="text-green-700 font-semibold">Vendor Registration</span>
                    </div>
                    <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">
                        Vendor <span className="text-green-700">Registration Form</span>
                    </h1>
                    <p className="text-gray-400 text-sm max-w-xl">
                        Register as an official vendor with Samridhi MAPC. Fill in all details accurately for smooth processing.
                    </p>
                </div>
            </div>

            {/* Form */}
            <div className="max-w-4xl mx-auto px-4 py-12">
                {submitted ? (
                    <div className="bg-white border border-gray-100 rounded-2xl p-16 text-center shadow-sm">
                        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
                            <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                        <h2 className="text-xl font-bold text-gray-800 mb-2">Registration Submitted!</h2>
                        <p className="text-gray-400 text-sm mb-8">Your vendor registration has been received. We will review and contact you within 5–7 business days.</p>
                        <Link to="/" className="bg-green-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-green-700 transition text-sm inline-block">
                            Back to Home
                        </Link>
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                        <div className="grid sm:grid-cols-3 gap-5 mb-5">
                            <div>
                                <label className={labelClass}>Vendor's Name <span className="text-red-500">*</span></label>
                                <input type="text" name="vendorName" required value={form.vendorName} onChange={handleChange} className={inputClass} placeholder="Company / Individual name" />
                            </div>
                            <div>
                                <label className={labelClass}>Contact No. <span className="text-red-500">*</span></label>
                                <input type="tel" name="contact" required value={form.contact} onChange={handleChange} className={inputClass} placeholder="+91 XXXXX XXXXX" />
                            </div>
                            <div>
                                <label className={labelClass}>Contact Person <span className="text-red-500">*</span></label>
                                <input type="text" name="contactPerson" required value={form.contactPerson} onChange={handleChange} className={inputClass} placeholder="Name of contact person" />
                            </div>
                        </div>
                        <div className="grid sm:grid-cols-3 gap-5 mb-5">
                            <div>
                                <label className={labelClass}>Fax No.</label>
                                <input type="text" name="fax" value={form.fax} onChange={handleChange} className={inputClass} placeholder="Fax number (if any)" />
                            </div>
                            <div>
                                <label className={labelClass}>E-mail ID <span className="text-red-500">*</span></label>
                                <input type="email" name="email" required value={form.email} onChange={handleChange} className={inputClass} placeholder="you@example.com" />
                            </div>
                            <div>
                                <label className={labelClass}>Designation <span className="text-red-500">*</span></label>
                                <input type="text" name="designation" required value={form.designation} onChange={handleChange} className={inputClass} placeholder="Your designation" />
                            </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-5 mb-8">
                            <div>
                                <label className={labelClass}>Address <span className="text-red-500">*</span></label>
                                <textarea name="address" required value={form.address} onChange={handleChange} rows={4} className={inputClass + " resize-none"} placeholder="Full business address" />
                            </div>
                            <div>
                                <label className={labelClass}>Product Detail with HSN/SAC Code <span className="text-red-500">*</span></label>
                                <textarea name="productDetail" required value={form.productDetail} onChange={handleChange} rows={4} className={inputClass + " resize-none"} placeholder="List products with HSN/SAC codes" />
                            </div>
                        </div>
                        <button
                            onClick={handleSubmit}
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3.5 rounded-lg transition text-sm">
                            Submit Registration
                        </button>
                    </div>
                )}

             
            </div>
        </div>
    )
}