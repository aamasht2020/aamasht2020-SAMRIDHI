import React, { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'

const GALLERY_IMAGES = [
    { id: 1, src: '/Gallery/img1.png' },
    { id: 2, src: '/Gallery/img2.png' },
    { id: 3, src: '/Gallery/img3.png' },
    { id: 4, src: '/Gallery/img4.png' },
    { id: 5, src: '/Gallery/img5.png' },
    { id: 6, src: '/Gallery/img6.png' },
    { id: 7, src: '/Gallery/img7.png' },
    { id: 8, src: '/Gallery/img8.png' },
    { id: 9, src: '/Gallery/img9.png' },
    { id: 10, src: '/Gallery/img10.png' },
    { id: 11, src: '/Gallery/img11.png' },
    { id: 12, src: '/Gallery/img12.png' },
    { id: 13, src: '/Gallery/img13.png' },
    { id: 14, src: '/Gallery/img14.png' },
    { id: 15, src: '/Gallery/img16.png' },
    { id: 16, src: '/Gallery/img17.png' },
    { id: 10, src: '/Gallery/img10.png' },
    { id: 17, src: '/Gallery/img18.png' },
]

function Lightbox({ index, onClose, onPrev, onNext }) {
    const image = GALLERY_IMAGES[index]
    const total = GALLERY_IMAGES.length

    // ✅ Keyboard arrow support
    const handleKey = useCallback((e) => {
        if (e.key === 'ArrowRight') onNext()
        if (e.key === 'ArrowLeft') onPrev()
        if (e.key === 'Escape') onClose()
    }, [onNext, onPrev, onClose])

    useEffect(() => {
        document.addEventListener('keydown', handleKey)
        return () => document.removeEventListener('keydown', handleKey)
    }, [handleKey])

    if (!image) return null

    return (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={onClose}>

            {/* ✅ Left Arrow */}
            <button
                onClick={(e) => { e.stopPropagation(); onPrev() }}
                className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 z-10 shadow-lg"
                title="Previous"
            >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
                </svg>
            </button>

            {/* Image + controls */}
            <div className="relative max-w-4xl w-full mx-16" onClick={e => e.stopPropagation()}>

                {/* Top bar */}
                <div className="flex items-center justify-between mb-3">
                    <span className="text-white/70 text-sm font-medium">{index + 1} / {total}</span>
                    <button onClick={onClose} className="flex items-center gap-2 text-white/80 hover:text-white text-sm font-semibold transition-colors">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        Close
                    </button>
                </div>

                {/* Main image */}
                <img
                    src={image.src}
                    alt={`Photo ${index + 1}`}
                    className="w-full max-h-[75vh] object-contain rounded-2xl shadow-2xl"
                />

                {/* Dot indicators */}
                <div className="flex justify-center gap-1.5 mt-4 flex-wrap max-w-xs mx-auto">
                    {GALLERY_IMAGES.map((_, i) => (
                        <div
                            key={i}
                            className={`rounded-full transition-all duration-200 ${i === index ? 'w-5 h-2 bg-white' : 'w-2 h-2 bg-white/35'}`}
                        />
                    ))}
                </div>

                {/* Keyboard hint */}
                <p className="text-center text-white/35 text-xs mt-3">
                    ← → arrow keys · Esc to close
                </p>
            </div>

            {/* ✅ Right Arrow */}
            <button
                onClick={(e) => { e.stopPropagation(); onNext() }}
                className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110 z-10 shadow-lg"
                title="Next"
            >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
            </button>

        </div>
    )
}

export default function LifeAtSamridhi() {
    const [selectedIndex, setSelectedIndex] = useState(null)

    const handlePrev = useCallback(() => {
        setSelectedIndex(i => (i - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length)
    }, [])

    const handleNext = useCallback(() => {
        setSelectedIndex(i => (i + 1) % GALLERY_IMAGES.length)
    }, [])

    return (
        <div className="min-h-screen bg-white">
            <div className="bg-gray-50 border-b border-gray-200 py-10 px-4">
                <div className="max-w-screen-xl mx-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-5">
                        <Link to="/" className="hover:text-green-600 transition-colors">Home</Link>
                        <span>›</span>
                        <span className="text-green-700 font-semibold">Life at Samridhi</span>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div>
                            <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">
                                Life at <span className="text-green-700">Samridhi</span>
                            </h1>
                            <p className="text-gray-500 text-sm max-w-xl">
                                A glimpse into our journey — our people, our farmers, and our milestones across Sikar district.
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="text-center bg-white border border-gray-200 rounded-2xl px-5 py-3 shadow-sm">
                                <p className="text-2xl font-extrabold text-green-700">{GALLERY_IMAGES.length}</p>
                                <p className="text-xs text-gray-500 font-medium">Photos</p>
                            </div>
                            <Link to="/life-at-samridhi/agm" className="flex items-center gap-2 bg-green-700 text-white font-semibold px-5 py-3 rounded-xl hover:bg-green-800 transition text-sm shadow-sm">
                                🏛️ AGM 2026
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-screen-xl mx-auto px-4 py-12">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-1 h-8 bg-green-600 rounded-full"></div>
                    <h2 className="text-2xl font-bold text-gray-800">Photo Gallery</h2>
                    <span className="text-gray-400 text-sm">Click any photo to view</span>
                </div>

                {(() => {
                    const cols = 3
                    const total = GALLERY_IMAGES.length
                    const remainder = total % cols
                    const lastRowStart = total - remainder
                    return (
                        <div className="grid grid-cols-3 gap-1">
                            {GALLERY_IMAGES.map((img, idx) => (
                                <div
                                    key={img.id}
                                    onClick={() => setSelectedIndex(idx)}
                                    className={`relative overflow-hidden cursor-pointer group ${remainder > 0 && idx >= lastRowStart ? (remainder === 1 ? 'col-span-3' : 'col-span-1') : ''}`}
                                    style={{ height: '200px' }}
                                >
                                    <img
                                        src={img.src}
                                        alt=""
                                        loading="lazy"
                                        decoding="async"
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                        onError={(e) => {
                                            e.target.style.display = 'none'
                                            e.target.nextSibling.style.display = 'flex'
                                        }}
                                    />
                                    <div className="w-full h-full bg-gradient-to-br from-green-50 via-gray-100 to-green-100 flex-col items-center justify-center absolute inset-0" style={{ display: 'none' }}>
                                        <div className="w-12 h-12 rounded-full bg-green-200 flex items-center justify-center mb-2">
                                            <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <span className="text-green-500 text-xs font-medium">Photo {img.id}</span>
                                    </div>

                                    {/* Hover overlay */}
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                                        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/20 backdrop-blur-sm rounded-full p-3">
                                            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )
                })()}
            </div>

            {selectedIndex !== null && (
                <Lightbox
                    index={selectedIndex}
                    onClose={() => setSelectedIndex(null)}
                    onPrev={handlePrev}
                    onNext={handleNext}
                />
            )}
        </div>
    )
}