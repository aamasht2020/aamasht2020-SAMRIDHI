// FODDER DEVELOPMENT — Mobile Responsive
import React from 'react'
import { Link } from 'react-router-dom'

export function FodderDevelopment() {
    const imageUrl = "https://i0.wp.com/dollons.com/blog/wp-content/uploads/2017/11/Green-Fodder-India-2.jpg?fit=960%2C400&ssl=1";

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <div className="bg-gray-50 border-b border-gray-200 py-8 sm:py-10 px-4">
                <div className="max-w-screen-xl mx-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        <span className="text-green-700 font-semibold">Fodder Development</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">
                        Fodder <span className="text-green-700">Development</span>
                    </h1>
                </div>
            </div>
            <div className="max-w-screen-xl mx-auto px-4 py-10 sm:py-12">
                {/* ✅ FIX: Mobile pe stack */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">
                    <div>
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-1 h-8 bg-green-600 rounded-full"></div>
                            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Coming Soon</h2>
                        </div>
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-md h-48 sm:h-64 lg:h-72">
                        <img src={imageUrl} alt="Fodder Development" className="w-full h-full object-cover"
                            onError={(e) => { e.target.src = "https://via.placeholder.com/600x400?text=Fodder+Development"; }} />
                    </div>
                </div>
            </div>
        </div>
    )
}

// MODEL DAIRY FARM — Mobile Responsive
export function ModelDairyFarm() {
    const imageUrl = "https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1200&auto=format&fit=crop";

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">
            <div className="bg-gray-50 border-b border-gray-200 py-8 sm:py-10 px-4">
                <div className="max-w-screen-xl mx-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        <span className="text-green-700 font-semibold">Model Dairy Farm</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">
                        Model <span className="text-green-700">Dairy Farm</span>
                    </h1>
                </div>
            </div>
            <div className="max-w-screen-xl mx-auto px-4 py-10 sm:py-12">
                {/* ✅ FIX: Mobile pe stack */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">
                    <div>
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-1 h-8 bg-green-600 rounded-full"></div>
                            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Coming Soon</h2>
                        </div>
                    </div>
                    <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-md h-48 sm:h-64 lg:h-72">
                        <img src={imageUrl} alt="Model Dairy Farm" className="w-full h-full object-cover"
                            onError={(e) => { e.target.src = "https://via.placeholder.com/600x400?text=Model+Dairy+Farm"; }} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default FodderDevelopment