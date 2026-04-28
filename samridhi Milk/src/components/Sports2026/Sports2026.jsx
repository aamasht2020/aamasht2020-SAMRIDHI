import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const photos2026 = [
    {
        id: 1,
        src: '/Gallery/sports.png',
        caption: 'Clash of Corporates — Jaipuria Institute of Management 🏆',
    },
    // Baad mein aur photos yahan add karo:
    // { id: 2, src: '/Gallery/sports2.png', caption: 'Caption here' },
];

export default function Sports2026() {
    const [lightbox, setLightbox] = useState(null);

    return (
        <div className="min-h-screen bg-white">

            {/* Hero */}
            <div className="bg-gray-50 border-b border-gray-200 py-10 px-4">
                <div className="max-w-screen-xl mx-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-4">
                        <Link to="/" className="hover:text-green-600 transition-colors">Home</Link>
                        <span>›</span>
                        <span className="hover:text-green-600 transition-colors">Life at Samridhi</span>
                        <span>›</span>
                        <span className="text-green-700 font-medium">Sports 2026</span>
                    </div>
                    <div className="flex items-end justify-between gap-4 flex-wrap">
                        <div>
                            <span className="inline-block bg-green-50 text-green-700 border border-green-200 text-xs font-bold px-3 py-1 rounded-full mb-3 uppercase tracking-wider">2026</span>
                            <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">
                                Life at <span className="text-green-700">Samridhi</span>
                            </h1>
                            <p className="text-gray-500 text-sm max-w-xl">
                                Celebrating the sporting spirit and achievements of Samridhi MAPC members.
                            </p>
                        </div>
                        <div className="bg-white border border-gray-200 rounded-2xl px-5 py-3 text-center shadow-sm">
                            <p className="text-2xl font-extrabold text-green-700">{photos2026.length}</p>
                            <p className="text-xs text-gray-500 font-medium">Photo{photos2026.length !== 1 ? 's' : ''}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Grid */}
            <div className="max-w-screen-xl mx-auto px-4 py-12">
                <div className="flex items-center gap-3 mb-8">
                    <div className="w-1 h-8 bg-green-600 rounded-full"></div>
                    <h2 className="text-xl font-bold text-gray-800">Sports & Awards Gallery</h2>
                </div>

                <div className="flex justify-center">
                    {photos2026.map((photo) => (
                        <div
                            key={photo.id}
                            className="relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer group w-full max-w-xl"
                            style={{ height: '420px' }}
                            onClick={() => setLightbox(photo)}
                        >
                            <img
                                src={photo.src}
                                alt={photo.caption}
                                loading="lazy"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                    e.target.nextSibling.style.display = 'flex';
                                }}
                            />
                            {/* Fallback */}
                            <div className="w-full h-full absolute inset-0 bg-gray-100 items-center justify-center flex-col gap-2" style={{ display: 'none' }}>
                                <span className="text-5xl">🏆</span>
                                <span className="text-gray-400 text-sm">Photo coming soon</span>
                            </div>

                            {/* Caption overlay */}
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-5 py-4">
                                <p className="text-white font-bold text-sm leading-snug" style={{ fontFamily: 'sans-serif' }}>
                                    {photo.caption}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Lightbox */}
            {lightbox && (
                <div
                    className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4"
                    onClick={() => setLightbox(null)}
                >
                    <div className="relative max-w-3xl w-full" onClick={(e) => e.stopPropagation()}>
                        <img src={lightbox.src} alt={lightbox.caption}
                            className="w-full rounded-2xl shadow-2xl max-h-[80vh] object-contain" />
                        <div className="mt-3 text-center">
                            <p className="text-white font-semibold text-sm">{lightbox.caption}</p>
                        </div>
                        <button onClick={() => setLightbox(null)}
                            className="absolute -top-4 -right-4 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-lg text-gray-700 hover:text-red-500 font-bold text-lg transition-colors">
                            ✕
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}