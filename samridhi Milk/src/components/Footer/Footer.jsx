import React from "react";
import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300">

            <div className="mx-auto w-full max-w-screen-xl px-4 py-12 lg:py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">

                    {/* Company Info */}
                    <div className="lg:col-span-1 text-center">

                        {/* Logo Center */}
                        <Link to="/" className="flex items-center justify-center group flex-shrink-0">

                            <img
                                src="/Gallery/logo.png"
                                className="h-28 w-28 sm:h-32 sm:w-32 md:h-36 md:w-36 rounded-full object-cover transform transition-all duration-500 group-hover:scale-105"
                                alt="Samridhi Logo"
                                loading="lazy"
                            />

                        </Link>

                        {/* Company Name */}
                        <h3 className="text-lg font-extrabold text-white leading-snug mb-1">
                            Samridhi Milk and Agri
                        </h3>

                        <h3 className="text-lg font-extrabold text-white mb-2">
                            Producer Company Limited
                        </h3>

                        <p className="text-gray-400 text-xs mb-6">
                            Premium Quality Fresh Milk &amp; Products
                        </p>

                        {/* Social Links Center */}
                        <div className="flex justify-center space-x-4">

                            {/* Facebook */}
                            <a href="https://www.facebook.com/profile.php?id=61583944568685"
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Facebook"
                                className="text-gray-400 hover:text-blue-500 transition-colors duration-300">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" />
                                </svg>
                            </a>

                            {/* Instagram */}
                            <a href="https://www.instagram.com/samridhimapc/?hl=en"
                                target="_blank"
                                rel="noopener noreferrer"
                                title="Instagram"
                                className="text-gray-400 hover:text-pink-500 transition-colors duration-300">

                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M7.75 2C4.574 2 2 4.574 2 7.75v8.5C2 19.426 4.574 22 7.75 22h8.5C19.426 22 22 19.426 22 16.25v-8.5C22 4.574 19.426 2 16.25 2h-8.5zm0 2h8.5A3.75 3.75 0 0120 7.75v8.5A3.75 3.75 0 0116.25 20h-8.5A3.75 3.75 0 014 16.25v-8.5A3.75 3.75 0 017.75 4zm8.75 1.5a1 1 0 100 2 1 1 0 000-2zM12 7a5 5 0 100 10 5 5 0 000-10zm0 2a3 3 0 110 6 3 3 0 010-6z" />
                                </svg>

                            </a>

                            {/* LinkedIn */}
                            <a href="https://www.linkedin.com/company/110117715/admin/dashboard/"
                                target="_blank"
                                rel="noopener noreferrer"
                                title="LinkedIn"
                                className="text-gray-400 hover:text-blue-400 transition-colors duration-300">

                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554V14.83c0-1.341-.027-3.067-1.868-3.067-1.869 0-2.155 1.459-2.155 2.967v5.722H9.317V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.368 4.267 5.455v6.286zM5.337 7.433a2.063 2.063 0 11.004-4.126 2.063 2.063 0 01-.004 4.126zM6.998 20.452H3.676V9h3.322v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
                                </svg>

                            </a>

                            {/* YouTube */}
                            <a href="https://youtube.com/@samridhimapc?si=pxAdO97Nxtm7aAVw"
                                target="_blank"
                                rel="noopener noreferrer"
                                title="YouTube"
                                className="text-gray-400 hover:text-red-500 transition-colors duration-300">

                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                                </svg>

                            </a>

                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h2 className="mb-6 text-sm font-bold text-white uppercase tracking-wider">Quick Links</h2>
                        <ul className="text-gray-400 space-y-3 text-sm">
                            <li><Link to="/home" className="hover:text-white hover:underline transition-colors duration-300">Home</Link></li>
                            <li><Link to="/about" className="hover:text-white hover:underline transition-colors duration-300">About Us</Link></li>
                            <li><Link to="/Products" className="hover:text-white hover:underline transition-colors duration-300">Products</Link></li>
                            <li><Link to="/media" className="hover:text-white hover:underline transition-colors duration-300">Media</Link></li>
                            <li><Link to="/bulk-orders/adhoc" className="hover:text-white hover:underline transition-colors duration-300">Adhoc Milk</Link></li>
                            <li><Link to="/bulk-orders/yearly" className="hover:text-white hover:underline transition-colors duration-300">Yearly Supply</Link></li>
                            <li><Link to="/Governce" className="hover:text-white hover:underline transition-colors duration-300">Governance</Link></li>
                        </ul>
                    </div>

                    {/* Information */}
                    <div>
                        <h2 className="mb-6 text-sm font-bold text-white uppercase tracking-wider">Information</h2>
                        <ul className="text-gray-400 space-y-3 text-sm">
                            <li><Link to="/contact" className="hover:text-white hover:underline transition-colors duration-300">Contact Us</Link></li>
                            <li><Link to="/register" className="hover:text-white hover:underline transition-colors duration-300">Become a Member</Link></li>
                            <li><Link to="/team/board" className="hover:text-white hover:underline transition-colors duration-300">Chairman Message  </Link></li>
                            <li><Link to="/team/management" className="hover:text-white hover:underline transition-colors duration-300">Management Team</Link></li>
                            <li><Link to="/life-at-samridhi/agm" className="hover:text-white hover:underline transition-colors duration-300">Annual General Meet</Link></li>
                            <li><a href="mailto:info@samridhimapc.com" className="hover:text-white hover:underline transition-colors duration-300">Vendor Application</a></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h2 className="mb-6 text-sm font-bold text-white uppercase tracking-wider">Contact Us</h2>
                        <ul className="text-gray-400 space-y-4 text-sm">

                            <li className="flex items-start">
                                <svg className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                </svg>
                                <a href="mailto:info@samridhimapc.com" className="hover:text-white transition-colors duration-300">
                                    info@samridhimapc.com
                                </a>
                            </li>

                            <li className="flex items-start">
                                <svg className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                </svg>
                                <a href="tel:+918905399149" className="hover:text-white transition-colors duration-300">
                                    +91 89053 99149
                                </a>
                            </li>

                            <li className="flex items-start">
                                <svg className="w-5 h-5 mr-3 mt-0.5 flex-shrink-0 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                </svg>
                                <a href="https://maps.app.goo.gl/xtc9BastvXjrwpXXA"
                                    target="_blank" rel="noopener noreferrer"
                                    className="hover:text-white transition-colors duration-300 leading-relaxed">
                                    Regd. Office: 401, 4th Floor Diamond Tower, Purani Chungi, Ajmer Road, Jaipur, 302019
                                </a>
                            </li>

                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <hr className="my-8 border-gray-800" />
                <div className="sm:flex sm:items-center sm:justify-between">
                    <span className="text-sm text-gray-400 sm:text-center">
                        © 2026 Samridhimapc Milk Producer Company Limited. All rights reserved.<br />
                        CIN: U46302RJ2025PTC108820
                    </span>
                    <div className="flex flex-wrap gap-4 mt-4 sm:mt-0 text-sm">
                        <Link to="/privacy-policy" className="text-gray-400 hover:text-white transition-colors duration-300">Privacy Policy</Link>
                        <Link to="/terms" className="text-gray-400 hover:text-white transition-colors duration-300">Terms & Conditions</Link>
                        <Link to="/refund" className="text-gray-400 hover:text-white transition-colors duration-300">Refund Policy</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}