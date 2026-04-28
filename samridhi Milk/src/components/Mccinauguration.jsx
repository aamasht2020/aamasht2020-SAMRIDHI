import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const MCC_DATA = {
    2026: [
        { id: 1, src: '/Gallery/MCC2026.png', caption: 'MCC Inauguration — 1st February 2026, Sikar' },
    ],
    2027: [],
}

const YEARS = [2026, 2027]

function Lightbox({ image, onClose }) {
    if (!image) return null
    return (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="relative max-w-5xl w-full" onClick={e => e.stopPropagation()}>
                <button onClick={onClose} className="absolute -top-10 right-0 flex items-center gap-2 text-white/80 hover:text-white text-sm font-semibold">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                    Close
                </button>

                <img
                    src={image.src}
                    alt={image.caption}
                    className="w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
                />

                {image.caption && (
                    <p className="text-white/70 text-sm text-center mt-3">
                        {image.caption}
                    </p>
                )}
            </div>
        </div>
    )
}

export default function MCCInauguration() {
    const [selectedYear, setSelectedYear] = useState(2026)
    const [lightboxImg, setLightboxImg] = useState(null)
    const photos = MCC_DATA[selectedYear] || []

    return (
        <div className="min-h-screen bg-white py-10">

            {/* Breadcrumb */}
            <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
                    <Link to="/" className="hover:text-green-600 transition-colors">Home</Link>
                    <span>›</span>
                    <span className="text-green-700 font-medium">MCC Inauguration</span>
                </div>
            </div>

            {/* Title */}
            <div className="text-center mb-8">
                <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2 text-center">
                    MCC <span className="text-green-700">Inauguration</span>
                </h1>
                <p className="text-gray-500 text-sm text-center">
                    Milk Chilling Centre inauguration — a milestone in Samridhi MAPC's journey
                </p>
            </div>

            {/* Year Tabs */}
            <div className="flex items-center justify-center gap-3 mb-6">
                <div className="w-1 h-8 bg-green-600 rounded-full"></div>
                <h2 className="text-xl font-bold text-gray-800">Select Year</h2>
            </div>

            <div className="flex justify-center gap-3 mb-10">
                {YEARS.map(year => (
                    <button
                        key={year}
                        onClick={() => setSelectedYear(year)}
                        className={`px-6 py-3 rounded-xl font-bold text-sm transition-all duration-200 ${selectedYear === year
                                ? 'bg-green-700 text-white shadow-md'
                                : 'bg-white border border-gray-200 text-gray-600 hover:border-green-400 hover:text-green-700'
                            }`}
                    >
                        {year}
                        {MCC_DATA[year]?.length > 0 && (
                            <span className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${selectedYear === year
                                    ? 'bg-white/20'
                                    : 'bg-green-50 text-green-700'
                                }`}>
                                {MCC_DATA[year].length}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {/* Image Section */}
            {photos.length > 0 ? (
                <div className="flex justify-center items-center">
                    {photos.map((photo) => (
                        <div
                            key={photo.id}
                            onClick={() => setLightboxImg(photo)}
                            className="group relative rounded-2xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer text-center max-w-4xl w-full mx-auto"
                        >
                            {/* Image */}
                            <div className="w-full overflow-hidden flex justify-center">
                                <img
                                    src={photo.src}
                                    alt={photo.caption}
                                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>

                            {/* Caption */}
                            <div className="p-4 bg-gray-50 text-center">
                                <p className="text-sm font-medium text-gray-700 text-center">
                                    {photo.caption}
                                </p>
                            </div>

                            {/* Hover Icon */}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-all duration-300 flex items-center justify-center">
                                <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/20 backdrop-blur-sm rounded-full p-3">
                                    <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-200 max-w-2xl mx-auto">
                    <div className="text-5xl mb-4">🏭</div>
                    <h3 className="text-gray-600 font-bold text-lg mb-2">{selectedYear} Photos Coming Soon</h3>
                    <p className="text-gray-400 text-sm">Photos will be added here once available</p>
                </div>
            )}

            {lightboxImg && <Lightbox image={lightboxImg} onClose={() => setLightboxImg(null)} />}
        </div>
    )
}