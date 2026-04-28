import React from 'react'
import { Link } from 'react-router-dom'

export default function BreedingServices() {

    const imageUrl = "https://stirlingcryogenics.com/wp-content/uploads/2022/06/Stirling-Cryogenics_Bio-Storage_Artificial-Insemination_4.jpg";

    return (
        <div className="min-h-screen bg-white overflow-x-hidden">

            <div className="bg-gray-50 border-b border-gray-200 py-8 sm:py-10 px-4">
                <div className="max-w-screen-xl mx-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        <span className="text-green-700 font-semibold">Breeding Services</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">
                        Breeding <span className="text-green-700">Services</span>
                    </h1>
                </div>
            </div>

            <div className="max-w-screen-xl mx-auto px-4 py-10 sm:py-12">

                {/* ✅ FIX: Mobile pe stack */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start mb-10 sm:mb-14">

                    <div>
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-1 h-8 bg-green-600 rounded-full"></div>
                            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Coming soon</h2>
                        </div>
                    </div>

                    {/* ✅ FIX: Mobile pe height auto */}
                    <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-md h-48 sm:h-64 lg:h-72">
                        <img
                            src={imageUrl}
                            alt="Breeding Service"
                            className="w-full h-full object-cover"
                            onError={(e) => { e.target.src = "https://via.placeholder.com/600x400?text=Service+Image"; }}
                        />
                    </div>

                </div>

            </div>
        </div>
    )
}