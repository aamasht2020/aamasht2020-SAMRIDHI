import React, { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout as authLogout } from '../../store/authSlice';
import authService from '../../appwrite/auth';
import { useRef } from 'react';

function HoverDropdown({ label, children, className = '' }) {
    const [open, setOpen] = useState(false);
    const timerRef = useRef(null);
    const show = () => { clearTimeout(timerRef.current); setOpen(true); };
    const hide = () => { timerRef.current = setTimeout(() => setOpen(false), 120); };
    return (
        <div className={`relative ${className}`} onMouseEnter={show} onMouseLeave={hide}>
            <button className={`flex items-center gap-1 py-2 px-3 rounded-xl transition-all duration-200 font-semibold text-sm w-full lg:w-auto ${open ? 'text-green-700 bg-green-50' : 'text-gray-700 hover:text-green-700 hover:bg-green-50'}`}>
                {label}
                <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {open && (
                <div className="absolute left-0 top-full pt-1 z-50" onMouseEnter={show} onMouseLeave={hide}>
                    {children}
                </div>
            )}
        </div>
    );
}

function BulkOrdersDropdown({ setIsMenuOpen }) {
    return (
        <HoverDropdown label="Bulk Orders">
            <div className="w-56 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
                <div className="p-2">
                    <NavLink to="/bulk-orders/adhoc" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => setIsMenuOpen(false)}>
                        <span className="text-lg">🥛</span>
                        <div><p className="font-semibold">Adhoc Milk</p><p className="text-xs text-gray-400">One-time bulk orders</p></div>
                    </NavLink>
                </div>
            </div>
        </HoverDropdown>
    );
}

function ServicesDropdown({ setIsMenuOpen }) {
    const services = [
        { to: '/services/breeding', label: 'Breeding Services', icon: '🐄' },
        { to: '/services/advisory', label: 'Advisory Services', icon: '📋' },
        { to: '/services/fodder', label: 'Fodder Development', icon: '🌾' },
        { to: '/services/veterinary', label: 'Veterinary Services', icon: '💉' },
        { to: '/services/dairy-farm', label: 'Model Dairy Farm', icon: '🏭' },
    ];
    return (
        <HoverDropdown label="Services">
            <div className="w-60 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
                <div className="bg-green-700 px-5 py-3"><p className="text-white font-bold text-sm uppercase tracking-widest">Our Services</p></div>
                <div className="p-2">
                    {services.map((s) => (
                        <NavLink key={s.to} to={s.to} className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => setIsMenuOpen(false)}>
                            <span className="text-lg">{s.icon}</span>
                            <p className="font-semibold">{s.label}</p>
                        </NavLink>
                    ))}
                </div>
            </div>
        </HoverDropdown>
    );
}

function VendorDropdown({ setIsMenuOpen }) {
    return (
        <HoverDropdown label="Vendor Application">
            <div className="w-64 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
                <div className="bg-green-700 px-5 py-3"><p className="text-white font-bold text-sm uppercase tracking-widest">Vendor Portal</p></div>
                <div className="p-2">
                    <NavLink to="/vendor/enquiry" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => setIsMenuOpen(false)}>
                        <span className="text-lg">📩</span>
                        <div><p className="font-semibold">Vendor Enquiry</p><p className="text-xs text-gray-400">Enquiry & Registration</p></div>
                    </NavLink>
                </div>
            </div>
        </HoverDropdown>
    );
}

function GalleryDropdown({ setIsMenuOpen }) {
    return (
        <HoverDropdown label="Gallery">
            <div className="w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
                <div className="bg-green-700 px-5 py-3"><p className="text-white font-bold text-sm uppercase tracking-widest">Gallery</p></div>
                <div className="p-2">
                    <NavLink to="/life-at-samridhi/agm" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => setIsMenuOpen(false)}>
                        <span className="text-lg">🏛️</span>
                        <div><p className="font-semibold">Annual General Meet</p><p className="text-xs text-gray-400">Annual General Meeting</p></div>
                    </NavLink>
                    <NavLink to="/media" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => setIsMenuOpen(false)}>
                        <span className="text-lg">📰</span>
                        <div><p className="font-semibold">News & Events</p><p className="text-xs text-gray-400">Latest updates</p></div>
                    </NavLink>
                    <NavLink to="/gallery/mcc-inauguration" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => setIsMenuOpen(false)}>
                        <span className="text-lg">🏭</span>
                        <div><p className="font-semibold">MCC Inauguration</p><p className="text-xs text-gray-400">2026 · 2027</p></div>
                    </NavLink>
                </div>
            </div>
        </HoverDropdown>
    );
}

function AboutDropdown({ setIsMenuOpen }) {
    const [open, setOpen] = useState(false);
    const timerRef = useRef(null);
    const show = () => { clearTimeout(timerRef.current); setOpen(true); };
    const hide = () => { timerRef.current = setTimeout(() => setOpen(false), 120); };
    return (
        <div className="relative" onMouseEnter={show} onMouseLeave={hide}>
            <button className={`flex items-center gap-1 py-2 px-3 rounded-xl transition-all duration-200 font-semibold text-sm ${open ? 'text-green-700 bg-green-50' : 'text-gray-700 hover:text-green-700 hover:bg-green-50'}`}>
                About Us
                <svg className={`w-3.5 h-3.5 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </button>
            {open && (
                <div className="absolute left-0 top-full pt-1 z-50" onMouseEnter={show} onMouseLeave={hide}>
                    <div className="w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
                        <div className="bg-green-700 px-5 py-3"><p className="text-white font-bold text-sm uppercase tracking-widest">About Samridhi</p></div>
                        <div className="p-3 space-y-1">
                            <NavLink to="/about" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => { setOpen(false); setIsMenuOpen(false); }}>
                                <span className="text-xl">🏢</span>
                                <div><p className="font-semibold">Samridhi Profile</p><p className="text-xs text-gray-400">Who we are & what we do</p></div>
                            </NavLink>
                            <NavLink to="/Governce" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => { setOpen(false); setIsMenuOpen(false); }}>
                                <span className="text-xl">⚖️</span>
                                <div><p className="font-semibold">Governance</p><p className="text-xs text-gray-400">Framework & compliance</p></div>
                            </NavLink>
                            <NavLink to="/team/board" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => { setOpen(false); setIsMenuOpen(false); }}>
                                <span className="text-xl">🏛️</span>
                                <div><p className="font-semibold">Chairman Message</p><p className="text-xs text-gray-400">Message from the Chairman</p></div>
                            </NavLink>
                            <NavLink to="/team/management" className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive ? 'bg-green-600 text-white' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => { setOpen(false); setIsMenuOpen(false); }}>
                                <span className="text-xl">👔</span>
                                <div><p className="font-semibold">Management</p><p className="text-xs text-gray-400">Core Management team</p></div>
                            </NavLink>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

export default function Header() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [aboutDropdown, setAboutDropdown] = useState(false);
    const [galleryOpen, setGalleryOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);

    const authStatus = useSelector((state) => state.auth.status);
    const userData = useSelector((state) => state.auth.userData);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    React.useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    React.useEffect(() => {
        const handleClickOutside = (e) => {
            if (isMenuOpen && !e.target.closest('header')) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [isMenuOpen]);

    const handleLogout = async () => {
        try { await authService.logout(); dispatch(authLogout()); navigate('/'); }
        catch (error) { console.log('Logout error:', error); }
    };

    const mobileServices = [
        { to: '/services/breeding', label: '🐄 Breeding Services' },
        { to: '/services/advisory', label: '📋 Advisory Services' },
        { to: '/services/fodder', label: '🌾 Fodder Development' },
        { to: '/services/veterinary', label: '💉 Veterinary Services' },
        { to: '/services/dairy-farm', label: '🏭 Model Dairy Farm' },
    ];

    return (
        <header className={`sticky z-50 top-0 transition-all duration-500 ${scrolled ? 'shadow-2xl bg-white border-b border-gray-200' : 'shadow-sm bg-white border-b border-gray-100'}`}>

            <nav className="px-4 sm:px-6 lg:px-8 py-3 lg:py-5">
                <div className="flex items-center justify-between mx-auto max-w-screen-xl">

                    {/* Logo */}
                    <Link to="/" className="flex items-center justify-center group flex-shrink-0">
                        <img
                            src="https://media.licdn.com/dms/image/v2/D4E0BAQFtY8gX5pflVg/company-logo_200_200/B4EZrzNDBrHEAI-/0/1765016875966/samridhi_milk_and_agri_producer_company_limited_logo?e=2147483647&v=beta&t=zOK_pmrlPZeaCD3A2Xw7lcWS6eWb_23nygL6pMGd4io"
                            className="h-16 w-16 sm:h-20 sm:w-20 lg:h-28 lg:w-28 rounded-full object-cover transform transition-all duration-500 group-hover:scale-105"
                            alt="Samridhi Logo"
                            loading="lazy"
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-0.5">
                        <NavLink to="/home" className={({ isActive }) => `block py-2 px-3 rounded-xl transition-all duration-200 font-semibold text-sm ${isActive ? 'text-white bg-green-600 shadow-md' : 'text-gray-700 hover:text-green-700 hover:bg-green-50'}`}>Home</NavLink>
                        <AboutDropdown setIsMenuOpen={setIsMenuOpen} />
                        <BulkOrdersDropdown setIsMenuOpen={setIsMenuOpen} />
                        <VendorDropdown setIsMenuOpen={setIsMenuOpen} />
                        <GalleryDropdown setIsMenuOpen={setIsMenuOpen} />
                        <NavLink to="/life-at-samridhi/sports/2026" className={({ isActive }) => `block py-2 px-3 rounded-xl transition-all duration-200 font-semibold text-sm ${isActive ? 'text-white bg-green-600 shadow-md' : 'text-gray-700 hover:text-green-700 hover:bg-green-50'}`}>
                            Life at Samridhi
                        </NavLink>
                        <ServicesDropdown setIsMenuOpen={setIsMenuOpen} />
                        <NavLink to="/Products" className={({ isActive }) => `block py-2 px-3 rounded-xl transition-all duration-200 font-semibold text-sm ${isActive ? 'text-white bg-green-600 shadow-md' : 'text-gray-700 hover:text-green-700 hover:bg-green-50'}`}>Products</NavLink>
                        <NavLink to="/contact" className={({ isActive }) => `block py-2 px-3 rounded-xl transition-all duration-200 font-semibold text-sm ${isActive ? 'text-white bg-green-600 shadow-md' : 'text-gray-700 hover:text-green-700 hover:bg-green-50'}`}>Contact</NavLink>
                    </div>

                    <div className="hidden lg:flex items-center flex-shrink-0">
                        {authStatus && (
                            <>
                                <span className="text-green-700 font-medium text-sm mr-3">Welcome, {userData?.name}</span>
                                <button onClick={handleLogout} className="text-white bg-red-500 hover:bg-red-600 font-semibold rounded-xl text-sm px-5 py-2.5 transition-all duration-300 shadow-md">Logout</button>
                            </>
                        )}
                    </div>

                    {/* Hamburger */}
                    <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="inline-flex items-center p-2 text-green-700 rounded-xl lg:hidden hover:bg-green-50 border border-green-200 focus:outline-none transition-all duration-300">
                        <div className="w-6 h-5 flex flex-col justify-between">
                            <span className={`w-full h-0.5 bg-green-700 rounded-full transform transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
                            <span className={`w-full h-0.5 bg-green-700 rounded-full transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                            <span className={`w-full h-0.5 bg-green-700 rounded-full transform transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
                        </div>
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="lg:hidden mt-3 border-t border-gray-100 pt-3 max-h-[80vh] overflow-y-auto">
                        <ul className="flex flex-col space-y-1">
                            <li><NavLink to="/home" className={({ isActive }) => `block py-2.5 px-4 rounded-xl font-semibold text-sm ${isActive ? 'text-white bg-green-600' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => setIsMenuOpen(false)}>🏠 Home</NavLink></li>

                            <li>
                                <button onClick={() => setAboutDropdown(!aboutDropdown)} className="flex items-center justify-between w-full py-2.5 px-4 rounded-xl font-semibold text-sm text-gray-700 hover:bg-green-50 hover:text-green-700">
                                    <span>🏢 About Us</span>
                                    <svg className={`w-4 h-4 transition-transform ${aboutDropdown ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                </button>
                                {aboutDropdown && (
                                    <div className="ml-4 mt-1 border-l-2 border-green-200 pl-3 space-y-1">
                                        <NavLink to="/about" className="block py-2 px-3 rounded-lg text-sm text-gray-600 hover:bg-green-50 hover:text-green-700 font-medium" onClick={() => { setAboutDropdown(false); setIsMenuOpen(false); }}>🏢 Samridhi Profile</NavLink>
                                        <NavLink to="/Governce" className="block py-2 px-3 rounded-lg text-sm text-gray-600 hover:bg-green-50 hover:text-green-700 font-medium" onClick={() => { setAboutDropdown(false); setIsMenuOpen(false); }}>⚖️ Governance</NavLink>
                                        <NavLink to="/team/board" className="block py-2 px-3 rounded-lg text-sm text-gray-600 hover:bg-green-50 hover:text-green-700 font-medium" onClick={() => { setAboutDropdown(false); setIsMenuOpen(false); }}>🏛️ Chairman Message</NavLink>
                                        <NavLink to="/team/management" className="block py-2 px-3 rounded-lg text-sm text-gray-600 hover:bg-green-50 hover:text-green-700 font-medium" onClick={() => { setAboutDropdown(false); setIsMenuOpen(false); }}>👔 Core Management</NavLink>
                                    </div>
                                )}
                            </li>

                            <li>
                                <NavLink to="/bulk-orders/adhoc" className={({ isActive }) => `block py-2.5 px-4 rounded-xl font-semibold text-sm ${isActive ? 'text-white bg-green-600' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => setIsMenuOpen(false)}>
                                    🥛 Bulk Orders
                                </NavLink>
                            </li>

                            <li>
                                <NavLink to="/vendor/enquiry" className={({ isActive }) => `block py-2.5 px-4 rounded-xl font-semibold text-sm ${isActive ? 'text-white bg-green-600' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => setIsMenuOpen(false)}>
                                    📩 Vendor Application
                                </NavLink>
                            </li>

                            <li>
                                <button onClick={() => setGalleryOpen(!galleryOpen)} className="flex items-center justify-between w-full py-2.5 px-4 rounded-xl font-semibold text-sm text-gray-700 hover:bg-green-50 hover:text-green-700">
                                    <span>🖼️ Gallery</span>
                                    <svg className={`w-4 h-4 transition-transform ${galleryOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                </button>
                                {galleryOpen && (
                                    <div className="ml-4 mt-1 border-l-2 border-green-200 pl-3 space-y-1">
                                        <NavLink to="/life-at-samridhi/agm" className="block py-2 px-3 rounded-lg text-sm text-gray-600 hover:bg-green-50 hover:text-green-700 font-medium" onClick={() => { setGalleryOpen(false); setIsMenuOpen(false); }}>🏛️ AGM 2026</NavLink>
                                        <NavLink to="/media" className="block py-2 px-3 rounded-lg text-sm text-gray-600 hover:bg-green-50 hover:text-green-700 font-medium" onClick={() => { setGalleryOpen(false); setIsMenuOpen(false); }}>📰 News & Events</NavLink>
                                        <NavLink to="/gallery/mcc-inauguration" className="block py-2 px-3 rounded-lg text-sm text-gray-600 hover:bg-green-50 hover:text-green-700 font-medium" onClick={() => { setGalleryOpen(false); setIsMenuOpen(false); }}>🏭 MCC Inauguration</NavLink>
                                    </div>
                                )}
                            </li>

                            <li>
                                <NavLink to="/life-at-samridhi/sports/2026" className={({ isActive }) => `block py-2.5 px-4 rounded-xl font-semibold text-sm ${isActive ? 'text-white bg-green-600' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => setIsMenuOpen(false)}>
                                    🌿 Life at Samridhi
                                </NavLink>
                            </li>

                            <li>
                                <button onClick={() => setServicesOpen(!servicesOpen)} className="flex items-center justify-between w-full py-2.5 px-4 rounded-xl font-semibold text-sm text-gray-700 hover:bg-green-50 hover:text-green-700">
                                    <span>⚙️ Services</span>
                                    <svg className={`w-4 h-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                </button>
                                {servicesOpen && (
                                    <div className="ml-4 mt-1 border-l-2 border-green-200 pl-3 space-y-1">
                                        {mobileServices.map((s) => (
                                            <NavLink key={s.to} to={s.to} className="block py-2 px-3 rounded-lg text-sm text-gray-600 hover:bg-green-50 hover:text-green-700 font-medium" onClick={() => { setServicesOpen(false); setIsMenuOpen(false); }}>{s.label}</NavLink>
                                        ))}
                                    </div>
                                )}
                            </li>

                            <li><NavLink to="/Products" className={({ isActive }) => `block py-2.5 px-4 rounded-xl font-semibold text-sm ${isActive ? 'text-white bg-green-600' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => setIsMenuOpen(false)}>🛒 Products</NavLink></li>
                            <li><NavLink to="/contact" className={({ isActive }) => `block py-2.5 px-4 rounded-xl font-semibold text-sm ${isActive ? 'text-white bg-green-600' : 'text-gray-700 hover:bg-green-50 hover:text-green-700'}`} onClick={() => setIsMenuOpen(false)}>📞 Contact</NavLink></li>

                            <li className="pt-2 border-t border-gray-100">
                                <div className="flex gap-3 px-2 items-center">
                                    <span className="text-sm text-gray-500 font-medium">+91 89053 99149</span>
                                    {authStatus && (
                                        <button onClick={handleLogout} className="ml-auto text-white bg-red-500 font-semibold rounded-xl text-sm px-4 py-2.5">Logout</button>
                                    )}
                                </div>
                            </li>
                        </ul>
                    </div>
                )}
            </nav>
        </header>
    );
}