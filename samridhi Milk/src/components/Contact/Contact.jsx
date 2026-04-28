import React, { useState } from 'react'

export default function Contact() {

    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
    const [formStatus, setFormStatus] = useState({ submitted: false, loading: false })

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

    const handleSubmit = (e) => {
        e.preventDefault()
        setFormStatus({ loading: true, submitted: false })
        setTimeout(() => {
            setFormStatus({ loading: false, submitted: true })
            setFormData({ name: '', email: '', phone: '', message: '' })
            setTimeout(() => setFormStatus({ loading: false, submitted: false }), 5000)
        }, 1500)
    }

    return (
        <main id="main-content" className="min-h-screen bg-gray-50">

            {/* ✅ Hero with proper H1 */}
            <div className="bg-white border-b border-gray-200 py-10 sm:py-12 px-4">
                <div className="max-w-screen-xl mx-auto text-center">
                    <div className="flex justify-center items-center gap-2 text-sm text-gray-400 mb-4">
                        <span className="text-green-700 font-semibold">Contact Us</span>
                    </div>
                    {/* ✅ SEO: H1 */}
                    <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-800 mb-3">
                        Contact <span className="text-green-700">Samridhi MAPC</span>
                    </h1>
                    <p className="text-gray-500 max-w-xl mx-auto text-sm sm:text-base">
                        Have a question or want to partner with us? We'd love to hear from you.
                    </p>

                    {/* ✅ Quick contact buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
                        <a
                            href="tel:+918905399149"
                            className="flex items-center justify-center gap-2 bg-green-700 hover:bg-green-800 text-white font-bold px-5 py-3 rounded-xl text-sm shadow-md transition-all min-h-[48px]"
                            aria-label="Call Samridhi MAPC at +91 89053 99149"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                            </svg>
                            +91 89053 99149
                        </a>
                        <a
                            href="https://wa.me/918905399149?text=Hello%20Samridhi%20MAPC%2C%20I%20want%20to%20know%20more."
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold px-5 py-3 rounded-xl text-sm shadow-md transition-all min-h-[48px]"
                            aria-label="Chat with Samridhi MAPC on WhatsApp"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            WhatsApp Us
                        </a>
                        <a
                            href="mailto:info@samridhimapc.com"
                            className="flex items-center justify-center gap-2 bg-white border border-gray-300 hover:border-green-500 text-gray-700 hover:text-green-700 font-bold px-5 py-3 rounded-xl text-sm shadow-sm transition-all min-h-[48px]"
                            aria-label="Email Samridhi MAPC"
                        >
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                            </svg>
                            info@samridhimapc.com
                        </a>
                    </div>
                </div>
            </div>

            <div className="max-w-screen-xl mx-auto px-4 py-10 sm:py-12">
                <div className="grid lg:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">

                    {/* ── Contact Form ── */}
                    <div className="bg-white border border-gray-200 rounded-2xl shadow-lg overflow-hidden">
                        <div className="bg-green-700 px-6 sm:px-8 py-5 sm:py-6 text-center">
                            <h2 className="text-white font-bold text-lg sm:text-xl">Send us a Message</h2>
                            <p className="text-green-200 text-sm mt-1">We'll respond within 1-2 business days</p>
                        </div>

                        <div className="p-6 sm:p-8 lg:p-10">
                            {formStatus.submitted && (
                                <div className="bg-green-50 border border-green-200 text-green-700 text-sm px-4 py-3 rounded-xl flex items-center gap-2 mb-6" role="alert">
                                    <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    Thank you! Your message has been sent successfully.
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                                    <div>
                                        <label htmlFor="name" className="block text-sm font-semibold text-gray-600 mb-1.5">Name <span className="text-red-500" aria-hidden="true">*</span></label>
                                        <input
                                            type="text" id="name" name="name" required
                                            value={formData.name} onChange={handleChange}
                                            placeholder="Your full name"
                                            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
                                            aria-required="true"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-semibold text-gray-600 mb-1.5">Email <span className="text-red-500" aria-hidden="true">*</span></label>
                                        <input
                                            type="email" id="email" name="email" required
                                            value={formData.email} onChange={handleChange}
                                            placeholder="you@example.com"
                                            className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
                                            aria-required="true"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-600 mb-1.5">Phone <span className="text-red-500" aria-hidden="true">*</span></label>
                                    <input
                                        type="tel" id="phone" name="phone" required
                                        value={formData.phone} onChange={handleChange}
                                        placeholder="+91 XXXXX XXXXX"
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition"
                                        aria-required="true"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-gray-600 mb-1.5">Message <span className="text-red-500" aria-hidden="true">*</span></label>
                                    <textarea
                                        id="message" name="message" required
                                        value={formData.message} onChange={handleChange}
                                        rows={5} placeholder="Write your message here..."
                                        className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-500 transition resize-none"
                                        aria-required="true"
                                    />
                                </div>

                                <button
                                    type="submit" disabled={formStatus.loading}
                                    className="w-full bg-green-700 hover:bg-green-800 disabled:bg-gray-300 text-white font-bold py-3.5 rounded-xl transition text-sm shadow-sm flex items-center justify-center gap-2 min-h-[48px]"
                                >
                                    {formStatus.loading ? (
                                        <>
                                            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" aria-hidden="true">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                                            </svg>
                                            Sending...
                                        </>
                                    ) : 'Send Message →'}
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* ── Contact Info + Map ── */}
                    <div className="space-y-5">

                        {/* Info Cards */}
                        <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
                            <div className="bg-green-700 px-6 py-4">
                                <h2 className="text-white font-bold text-base sm:text-lg">Contact Information</h2>
                            </div>
                            <div className="p-5 sm:p-6 space-y-4">
                                {/* Phone — clickable */}
                                <div className="flex items-start gap-3">
                                    <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0 border border-green-100">
                                        <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 font-medium mb-0.5">Phone (Click to Call)</p>
                                        <a href="tel:+918905399149" className="text-green-700 font-semibold text-sm hover:underline">+91 89053 99149</a>
                                    </div>
                                </div>

                                {/* Email */}
                                <div className="flex items-start gap-3">
                                    <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0 border border-green-100">
                                        <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 font-medium mb-0.5">Email</p>
                                        <a href="mailto:info@samridhimapc.com" className="text-green-700 font-semibold text-sm hover:underline">info@samridhimapc.com</a>
                                    </div>
                                </div>

                                {/* WhatsApp */}
                                <div className="flex items-start gap-3">
                                    <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0 border border-green-100">
                                        <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-400 font-medium mb-0.5">WhatsApp</p>
                                        <a href="https://wa.me/918905399149" target="_blank" rel="noopener noreferrer" className="text-green-700 font-semibold text-sm hover:underline">Chat with us →</a>
                                    </div>
                                </div>

                                {/* Address */}
                                <div className="flex items-start gap-3">
                                    <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0 border border-green-100">
                                        <svg className="w-4 h-4 text-green-600" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                        </svg>
                                    </div>
                                     <li className="flex items-start">
                               
                                <a href="https://maps.app.goo.gl/xtc9BastvXjrwpXXA"
                                    target="_blank" rel="noopener noreferrer"
                                    className="hover:text-white transition-colors duration-300 leading-relaxed">
                                            Regd. Office: 401, 4th Floor Diamond Tower, Purani Chungi, Ajmer Road, Jaipur, 302019
                                </a>
                            </li>
                                </div>
                            </div>
                        </div>

                        {/* ✅ Google Map Embed */}
                        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                            <iframe
                                title="Samridhi MAPC Location — Jaipur, Rajasthan"
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3627.504299847449!2d75.73744641501207!3d26.89886030269203!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db50894065b7f%3A0xc76733954ecbe781!2sSamridhi%20Milk%20and%20Agri%20Producer%20Company%20Limited!5e0!3m2!1sen!2sin!4v1708999999999"
                                width="100%"
                                height="220"
                                style={{ border: 0, display: 'block' }}
                                allowFullScreen=""
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                aria-label="Google Map showing Samridhi MAPC office location in Jaipur, Rajasthan"
                            />
                            <div className="px-4 sm:px-5 py-3 flex items-center justify-between gap-2">
                                <p className="text-xs sm:text-sm text-gray-600 font-medium">📍 Samridhi MAPC, Jaipur, Rajasthan</p>
                                <a
                                    href="https://maps.app.goo.gl/hAASac2HrRwFiwARA?g_st=iw"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-green-700 text-xs font-semibold hover:underline whitespace-nowrap"
                                >
                                    Open in Maps →
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </main>
    )
}