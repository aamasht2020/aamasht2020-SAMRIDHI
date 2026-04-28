import React from 'react'
import { Link } from 'react-router-dom'

export default function ModelDairyFarm() {

    // 👉 Yaha Model Dairy Farm ki image URL daalein
    const imageUrl = "https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1200&auto=format&fit=crop";

    return (
        <div className="min-h-screen bg-white">

            {/* Header */}
            <div className="bg-gray-50 border-b border-gray-200 py-10 px-4">
                <div className="max-w-screen-xl mx-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        
                        <span className="text-green-700 font-semibold">Model Dairy Farm</span>
                    </div>

                    <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">
                        Model <span className="text-green-700">Dairy Farm</span>
                    </h1>

                   
                </div>
            </div>

            {/* Main Section */}
            <div className="max-w-screen-xl mx-auto px-4 py-12">

                <div className="grid lg:grid-cols-2 gap-12 items-start mb-14">

                    {/* Left Content */}
                    <div>
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-1 h-8 bg-green-600 rounded-full"></div>
                            <h2 className="text-2xl font-bold text-gray-800">Coming soon</h2>
                        </div>

                    </div>

                    {/* Right Image Section */}
                    <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-md" style={{ height: '280px' }}>
                        <img
                            src={imageUrl}
                            alt="Model Dairy Farm"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                e.target.src = "https://via.placeholder.com/600x400?text=Model+Dairy+Farm";
                            }}
                        />
                    </div>

                </div>

                {/* Objectives */}
             

            </div>
        </div>
    )
}