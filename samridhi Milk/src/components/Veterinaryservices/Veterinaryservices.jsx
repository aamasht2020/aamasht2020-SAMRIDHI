import React from 'react'
import { Link } from 'react-router-dom'

export default function VeterinaryServices() {
    // Image for veterinary services
    const imageUrl = "https://www.shutterstock.com/image-photo/veterinarian-feeding-milk-calf-bottle-260nw-2465620369.jpg";

    return (
        <div className="min-h-screen bg-white">
            <div className="bg-gray-50 border-b border-gray-200 py-10 px-4">
                <div className="max-w-screen-xl mx-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">

                        <span className="text-green-700 font-semibold">Veterinary Services</span>
                    </div>
                    <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">Veterinary <span className="text-green-700">Services</span></h1>

                </div>
            </div>
            <div className="max-w-screen-xl mx-auto px-4 py-12">
                <div className="grid lg:grid-cols-2 gap-12 items-start mb-14">
                    <div>
                        <div className="flex items-center gap-3 mb-5"><div className="w-1 h-8 bg-green-600 rounded-full"></div><h2 className="text-2xl font-bold text-gray-800">Coming soon</h2></div>

                    </div>
                
                    {/* Right Image Section */}
                    <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-md" style={{ height: '280px' }}>
                        <img
                            src={imageUrl}
                            alt="Veterinary Services"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                                e.target.src = "https://via.placeholder.com/600x400?text=Veterinary+Service";
                            }}
                        />
                    </div>
                </div>
              
            </div>
        </div>
    )
}