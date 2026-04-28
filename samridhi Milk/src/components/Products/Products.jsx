import React from 'react'
import { Link } from 'react-router-dom'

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

export default function Products() {
    return (
        <div className="min-h-screen bg-white overflow-x-hidden">

            {/* Hero */}
            <div className="bg-gray-50 border-b border-gray-200 py-10 sm:py-12 px-4">
                <div className="max-w-screen-xl mx-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        <Link to="/" className="hover:text-green-600 transition-colors">Home</Link>
                        <span>›</span>
                        <span className="text-green-700 font-medium">Products</span>
                    </div>
                    {/* ✅ FIX: Mobile pe stack layout */}
                    <div className="flex flex-col gap-4">
                        <div>
                            <span className="inline-block bg-green-50 text-green-700 border border-green-200 text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">Farm to Table</span>
                            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">Our <span className="text-green-700">Products</span></h1>
                            <p className="text-gray-500 text-sm max-w-xl">Pure, quality-tested dairy products and nutrition solutions — direct from Rajasthan's farmer</p>
                        </div>
                        {/* ✅ FIX: Stats row mobile pe properly spaced */}
                        <div className="flex gap-6 text-center">
                            {[{ num: '100%', label: 'Pure' }, { num: '2×', label: 'Daily Collection' }, { num: '50+', label: 'MPPs' }].map(s => (
                                <div key={s.label}>
                                    <div className="text-lg sm:text-xl font-extrabold text-green-700">{s.num}</div>
                                    <div className="text-xs text-gray-400 font-medium">{s.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-screen-xl mx-auto px-4 py-10 sm:py-12 space-y-12 sm:space-y-16">

                {/* ✅ FIX: Products Grid — Mobile pe 1 col, sm pe 2, lg pe 4 */}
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
                        <div className="bg-white border px-6 sm:px-8 border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col">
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
                        <div className="bg-white border px-6 sm:px-8 border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col">
                            <div className="h-48 sm:h-52 overflow-hidden bg-white flex items-center justify-center flex-shrink-0">
                                <img
                                    src="/Gallery/sudiksha2.png"
                                    alt="Sudiksha Premium Cattle Feed"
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

                {/* Benefits for Farmers */}
                <section>
                    <div className="flex items-center gap-3 mb-6 sm:mb-8">
                        <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Benefits for Our Farmers</h2>
                    </div>
                    {/* ✅ FIX: Mobile pe 1 col */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5">
                        {[
                            { icon: '💰', title: 'Fair Pricing', desc: 'Competitive rates based on FAT & SNF quality parameters', color: 'border-blue-400' },
                            { icon: '🏦', title: 'Timely Payments', desc: 'Regular and prompt payments directly to farmer accounts', color: 'border-blue-400' },
                            { icon: '📈', title: 'Additional Income', desc: 'Access to quality cattle feed for improved animal productivity', color: 'border-amber-400' },
                        ].map((b) => (
                            <div key={b.title} className={`bg-white border border-gray-100 border-t-4 ${b.color} rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow`}>
                                <div className="text-3xl mb-3">{b.icon}</div>
                                <h4 className="font-bold text-gray-800 mb-2">{b.title}</h4>
                                <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

            </div>
        </div>
    )
}