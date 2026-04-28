import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function Counter({ end, suffix = '', duration = 2000 }) {
    const [count, setCount] = useState(0);
    useEffect(() => {
        let start = 0;
        const step = Math.ceil(end / (duration / 16));
        const timer = setInterval(() => {
            start += step;
            if (start >= end) { setCount(end); clearInterval(timer); }
            else setCount(start);
        }, 16);
        return () => clearInterval(timer);
    }, [end, duration]);
    return <span>{count}{suffix}</span>;
}

const sudikshaRegularNutrients = [
    ['Moisture, % Max', '11'],
    ['Crude Protein (N×6.25), % Min', '20'],
    ['Crude Fat, % Min', '3.0'],
    ['Crude Fiber, % Max', '12'],
    ['Acid Insol. Ash, % Max', '3.0'],
    ['Salt (NaCl), % Max', '1.0'],
    ['Calcium (Ca), % Min', '0.8'],
    ['Total Phosphorus, % Min', '0.5'],
    ['Available Phosphorus, % Min', '0.25'],
    ['Vitamin A, IU/Kg Min', '7000'],
    ['Vitamin D₃, IU/Kg Min', '1200'],
    ['Vitamin E, IU/Kg Min', '30'],
    ['Aflatoxin B₁ (ppb) Max', '20'],
    ['Cadmium, mg/Kg Max', '0.5'],
    ['Added Urea', 'Not Added'],
];

const sudikshaGoldNutrients = [
    ['Moisture, % Max', '11'],
    ['Crude Protein (N×6.25), % Min', '20'],
    ['Crude Fat, % Min', '4.0'],
    ['Crude Fiber, % Max', '10'],
    ['Acid Insol. Ash, % Max', '3.0'],
    ['Salt (NaCl), % Max', '1.0'],
    ['Calcium (Ca), % Min', '0.8'],
    ['Total Phosphorus, % Min', '0.5'],
    ['Available Phosphorus, % Min', '0.25'],
    ['Vitamin A, IU/Kg Min', '7000'],
    ['Vitamin D₃, IU/Kg Min', '1200'],
    ['Vitamin E, IU/Kg Min', '30'],
    ['Aflatoxin B₁ (ppb) Max', '20'],
    ['Cadmium, mg/Kg Max', '0.5'],
    ['Added Urea', 'Not Added'],
];

function NutrientTable({ nutrients }) {
    return (
        <div className="mt-2 bg-white border border-gray-200 rounded-2xl shadow-md overflow-y-auto" style={{ maxHeight: '220px' }}>
            <table className="w-full text-xs">
                <thead>
                    <tr className="bg-green-700 text-white">
                        <th className="text-left px-4 py-2 font-bold">Nutrient</th>
                        <th className="text-right px-4 py-2 font-bold">Value</th>
                    </tr>
                </thead>
                <tbody>
                    {nutrients.map(([name, val], i) => (
                        <tr key={name} className={i % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                            <td className="px-4 py-1.5 text-gray-600">{name}</td>
                            <td className="px-4 py-1.5 text-green-700 font-bold text-right">{val}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function Home() {
    return (
        <div className="min-h-screen bg-white overflow-x-hidden">

            {/* ── HERO ── */}
            <div
                className="relative overflow-hidden min-h-[500px] sm:min-h-[580px] md:min-h-[650px] lg:min-h-[720px]"
                style={{
                    backgroundImage: "url('/Gallery/creamMilk.png')",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                }}
            >
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(circle at center, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.25) 40%, rgba(255,255,255,0.05) 65%, transparent 80%)",
                        zIndex: 1,
                    }}
                />

                {/* ✅ FIX: Mobile pe padding aur font size adjust kiya */}
                <div className="relative flex flex-col items-center justify-center text-center px-4 sm:px-5 pt-16 sm:pt-20 pb-28 sm:pb-36 z-20">
                    <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 mb-4">
                        <img
                            src="/Gallery/logo.png"
                            alt="Samridhi Logo"
                            className="w-full h-full object-contain drop-shadow-lg"
                        />
                    </div>

                    <h1 className="text-xl sm:text-3xl md:text-5xl font-extrabold text-white drop-shadow-2xl leading-tight">
                        Samridhi Milk and Agri
                    </h1>
                    <h2 className="text-lg sm:text-2xl md:text-4xl font-extrabold text-white drop-shadow-2xl mb-3">
                        Producer Company Limited
                    </h2>

                    <p className="text-sm sm:text-base md:text-lg text-white font-semibold mb-3 drop-shadow-lg">
                        Premium Quality Raw Fresh Milk &amp; Products
                    </p>

                    <p className="text-sm sm:text-base md:text-lg font-bold text-amber-500 italic drop-shadow-lg px-2">
                        "Samridhi Ki Yahi Pehchan, Hasta hua Samridh Kisan"
                    </p>
                </div>

                {/* ✅ FIX: Mobile pe farmer images chhoti aur side pe sahi jagah */}
                <div className="absolute bottom-0 left-0 w-28 sm:w-40 md:w-56 lg:w-72 h-48 sm:h-60 md:h-72 lg:h-96 overflow-hidden z-10">
                    <img src="/Gallery/menfarmer.png" alt="Farmer" className="w-full h-full object-cover object-top opacity-90" />
                </div>

                <div className="absolute bottom-0 right-0 w-28 sm:w-40 md:w-56 lg:w-72 h-48 sm:h-60 md:h-72 lg:h-96 overflow-hidden z-10">
                    <img src="/Gallery/womenfarmer.png" alt="Farmer" className="w-full h-full object-cover object-top opacity-90" />
                </div>

                {/* WAVES */}
                <div className="absolute bottom-0 left-0 right-0" style={{ lineHeight: 0, zIndex: 30 }}>
                    <svg viewBox="0 0 1440 80" className="w-full">
                        <path
                            d="M0,40 C160,65 320,12 540,42 C720,68 900,12 1100,40 C1260,60 1380,24 1440,40 L1440,80 L0,80 Z"
                            fill="white"
                            fillOpacity="0.95"
                        />
                    </svg>
                </div>
            </div>

            {/* ── STATS ── */}
            <div className="bg-white py-10 sm:py-14">
                <div className="max-w-screen-xl mx-auto px-4">
                    {/* ✅ FIX: Mobile pe 2 columns, desktop pe 4 */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                        {[
                            { end: 1000, suffix: '+', label: 'Active Members', icon: '👨‍🌾', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200' },
                            { end: 300, suffix: 'L+', label: 'MPP Collection Daily', icon: '🥛', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200' },
                            { end: 85, suffix: '%+', label: 'Loyal Members (25 days/month)', icon: '🤝', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200' },
                            { end: 100, suffix: '%', label: 'Pure Quality Raw Milk', icon: '✅', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200' },
                        ].map((stat) => (
                            <div key={stat.label} className={`${stat.bg} border ${stat.border} rounded-2xl p-4 sm:p-6 text-center shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1`}>
                                <div className="text-2xl sm:text-3xl mb-2">{stat.icon}</div>
                                <div className={`text-2xl sm:text-3xl md:text-4xl font-extrabold ${stat.color} mb-1`}>
                                    <Counter end={stat.end} suffix={stat.suffix} />
                                </div>
                                <div className="text-gray-600 text-xs font-medium leading-snug">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── WHY CHOOSE US ── */}
            <div className="py-12 sm:py-16 bg-gray-50">
                <div className="max-w-screen-xl mx-auto px-4">
                    <div className="text-center mb-10 sm:mb-12">
                        <span className="text-black-600 font-bold uppercase tracking-widest text-base sm:text-lg">Our Promise</span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-800 mt-2 mb-3">Why Choose Samridhi?</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto text-sm sm:text-base">Committed to delivering the finest quality Raw milk while empowering our farmer members</p>
                    </div>
                    {/* ✅ FIX: Mobile pe 1 col, tablet pe 2, desktop pe 3 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                        {[
                            { icon: '🔍', title: 'Quality Assurance', desc: 'Strict quality control at every production stage to deliver fresh milk.', color: 'border-green-400' },
                            { icon: '🚚', title: 'Fresh Daily', desc: 'Milk collected and delivered twice a day directly from our collection centres.', color: 'border-amber-400' },
                            { icon: '💰', title: 'Transparent Pricing', desc: 'Fair and timely pricing policy — farmers always know what they earn.', color: 'border-blue-400' },
                            { icon: '📱', title: 'Technology Driven', desc: 'Modern tech ensures freshness, efficient delivery, and real-time tracking.', color: 'border-purple-400' },
                            { icon: '🤝', title: 'Member Benefits', desc: 'Extensive membership benefits with 24-hour grievance channel support.', color: 'border-rose-400' },
                            { icon: '🌱', title: 'Sustainable Farming', desc: 'Supporting eco-friendly dairy practices for long-term farmer prosperity.', color: 'border-emerald-400' },
                        ].map((item) => (
                            <div key={item.title} className={`bg-white rounded-2xl p-5 sm:p-6 shadow-sm border-l-4 ${item.color} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}>
                                <div className="text-3xl mb-3">{item.icon}</div>
                                <h3 className="font-bold text-gray-800 mb-2">{item.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ── OUR PRODUCTS ── */}
            <div className="py-12 sm:py-16 bg-white">
                <div className="max-w-screen-xl mx-auto px-4">
                    <div className="text-center mb-10">
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800">Our <span className="text-green-700">Products</span></h2>
                    </div>
                    {/* ✅ FIX: Mobile pe 1 col, sm pe 2, lg pe 4 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-start">

                        {/* 1 — Fresh Milk */}
                        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group flex flex-col h-full">
                            <div className="h-48 sm:h-52 overflow-hidden flex-shrink-0">
                                <img src="/Gallery/cattel.png" alt="Fresh Milk" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full w-fit">Available Now</span>
                                <h3 className="text-lg font-bold text-gray-800 mt-3 mb-1 group-hover:text-green-700 transition-colors">Milk</h3>
                                <p className="text-gray-500 text-sm">Pure, Raw Fresh Milk directly from farmers</p>
                            </div>
                        </div>

                        {/* 2 — Sudiksha Cattle Feed */}
                        <div className="group flex flex-col">
                            <div className="bg-white border px-8 border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col">
                                <div className="h-48 sm:h-52 overflow-hidden bg-white flex items-center justify-center flex-shrink-0">
                                    <img
                                        src="/Gallery/sudikhsha1.png"
                                        alt="Sudiksha Cattle Feed"
                                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                                        loading="lazy"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.parentElement.innerHTML = '<div class="text-6xl">🐄</div>';
                                        }}
                                    />
                                </div>
                                <div className="p-5">
                                    <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">Available Now</span>
                                    <h3 className="text-lg font-bold text-gray-800 mt-3 mb-1 group-hover:text-green-700 transition-colors">Sudiksha Cattle Feed</h3>
                                    <p className="text-gray-500 text-sm">BIS certified balanced nutrition for dairy cattle</p>
                                </div>
                            </div>
                            <div className="overflow-hidden max-h-0 group-hover:max-h-96 transition-all duration-500 ease-in-out">
                                <NutrientTable nutrients={sudikshaRegularNutrients} />
                            </div>
                        </div>

                        {/* 3 — Sudiksha Gold */}
                        <div className="group flex flex-col">
                            <div className="bg-white border px-8 border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col">
                                <div className="h-48 sm:h-52 overflow-hidden bg-white flex items-center justify-center flex-shrink-0">
                                    <img
                                        src="/Gallery/sudiksha2.png"
                                        alt="Sudiksha Gold Cattle Feed"
                                        className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                                        loading="lazy"
                                        onError={(e) => {
                                            e.target.style.display = 'none';
                                            e.target.parentElement.innerHTML = '<div class="text-6xl">🏅</div>';
                                        }}
                                    />
                                </div>
                                <div className="p-5">
                                    <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">Available Now</span>
                                    <h3 className="text-lg font-bold text-gray-800 mt-3 mb-1 group-hover:text-green-700 transition-colors">Sudiksha Gold Cattle Feed</h3>
                                    <p className="text-gray-500 text-sm">BIS certified premium gold nutrition for dairy cattle</p>
                                </div>
                            </div>
                            <div className="overflow-hidden max-h-0 group-hover:max-h-96 transition-all duration-500 ease-in-out">
                                <NutrientTable nutrients={sudikshaGoldNutrients} />
                            </div>
                        </div>

                        {/* 4 — Cow & Mixed Ghee */}
                        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group flex flex-col h-full">
                            <div className="h-48 sm:h-52 overflow-hidden flex-shrink-0">
                                <img src="https://sritripuramfoods.com/wp-content/uploads/2025/06/ghee.webp" alt="Cow Ghee" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <span className="bg-amber-100 text-amber-700 text-xs font-bold px-3 py-1 rounded-full w-fit">Upcoming</span>
                                <h3 className="text-lg font-bold text-gray-800 mt-3 mb-1 group-hover:text-green-700 transition-colors">Cow &amp; Mixed Ghee</h3>
                                <p className="text-gray-500 text-sm">Traditional pure cow ghee plus mixed ghee</p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* ── PROJECT AREA & OPERATIONS ── */}
            <div className="py-12 sm:py-16 bg-gray-50">
                <div className="max-w-screen-xl mx-auto px-4">
                    <section>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-1 h-8 bg-green-600 rounded-full"></div>
                            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Project Area &amp; Operations</h2>
                        </div>
                        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden">
                            {/* ✅ FIX: Mobile pe stack, desktop pe side by side */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">

                                {/* LEFT — Map */}
                                <div className="relative bg-white flex flex-col items-center justify-center p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-gray-100">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 self-start">
                                        📍 Operational Coverage — Rajasthan
                                    </p>
                                    <div className="w-full flex items-center justify-center">
                                        <img
                                            src="/rajasthan-map.png"
                                            alt="Rajasthan Operations Map"
                                            className="w-full max-h-[300px] sm:max-h-[400px] lg:max-h-[480px] object-contain drop-shadow-sm"
                                            onError={(e) => {
                                                e.target.src = "/Gallery/rajasthan-map.png";
                                            }}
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

                                {/* RIGHT — Area details */}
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
                                                <span key={d} className="bg-amber-50 text-amber-700 border border-amber-200 text-xs px-3 py-1 rounded-full font-medium">
                                                    {d}
                                                </span>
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
            </div>

            {/* ── MISSION & VISION ── */}
            <div className="py-12 sm:py-16 bg-gradient-to-br from-green-700 to-emerald-600">
                <div className="max-w-screen-xl mx-auto px-4">
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white text-center mb-8 sm:mb-10">Our Mission &amp; Vision</h2>
                    {/* ✅ FIX: Mobile pe 1 col */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 sm:p-8">
                            <div className="text-4xl mb-4">🎯</div>
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Our Mission</h3>
                            <p className="text-green-100 leading-relaxed text-sm sm:text-base">To empower dairy farmers with fair pricing, modern technology, and transparent operations — ensuring every farmer gets their rightful income while delivering pure, fresh milk to consumers.</p>
                        </div>
                        <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 sm:p-8">
                            <div className="text-4xl mb-4">🌟</div>
                            <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">Our Vision</h3>
                            <p className="text-green-100 leading-relaxed text-sm sm:text-base">To become Rajasthan's most trusted farmer-owned dairy brand — expanding from Sikar to Tonk, Ajmer, Jhunjhunu, Churu, and Bharatpur — creating a prosperous ecosystem for farmers and their families.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* ── TESTIMONIALS ── */}
            <div className="py-12 sm:py-16 bg-gray-50">
                <div className="max-w-screen-xl mx-auto px-4">
                    <div className="text-center mb-10 sm:mb-12">
                        <span className="text-gray-800 font-bold uppercase tracking-widest text-base sm:text-lg">Happy Members</span>
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-gray-800 mt-2 mb-3">What Our Members Say</h2>
                    </div>
                    {/* ✅ FIX: Mobile pe 1 col */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6">
                        {[
                            { name: 'Ramkishor Yadav', location: 'Sikar, Rajasthan', text: 'Samridhi ne hamare gaon ke kisan ko sahi daam diya. Poori taraf se transparent system hai — bahut khushi hai.' },
                            { name: 'Sunita Devi', location: 'Sikar, Rajasthan', text: 'Pehli baar koi company hai jo time par payment deti hai. Samridhi se judne ke baad aatmavishwas badha hai.' },
                            { name: 'Kanhaiya Lal', location: 'Sikar, Rajasthan', text: 'MPP se milk collection bahut asaan ho gaya. Technology ka upyog karke sab kuch transparent ho gaya hai.' },
                        ].map((t) => (
                            <div key={t.name} className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-700 font-extrabold text-lg flex-shrink-0">{t.name[0]}</div>
                                    <div><h4 className="font-bold text-gray-800 text-sm">{t.name}</h4><p className="text-xs text-gray-400">{t.location}</p></div>
                                </div>
                                <div className="flex gap-0.5 mb-3">{[...Array(5)].map((_, i) => <span key={i} className="text-amber-400 text-sm">★</span>)}</div>
                                <p className="text-gray-600 text-sm leading-relaxed italic">"{t.text}"</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    )
}