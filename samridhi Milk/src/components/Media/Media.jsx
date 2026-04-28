import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const newsArticles = [
  { id: 1, title: "Samridhi MAPC Launches Operations in Sikar District", date: "February 1, 2026", excerpt: "Samridhi Milk and Agri Producer Company begins its journey with 50 Milk Pooling Points across Sikar district, bringing transparent dairy procurement to local farmers.", image: "https://i.pinimg.com/1200x/c5/1b/f1/c51bf1acdd26a809d43a4a77409c58a1.jpg", category: "Company News" },
  { id: 2, title: "Target of 100 MPPs by March 2026", date: "February 10, 2026", excerpt: "Company sets ambitious goal to double its milk pooling points within two months, expanding farmer reach and milk procurement capacity.", image: "https://i.pinimg.com/1200x/16/43/25/1643259f2fcda7a3235e897c99bdf82d.jpg", category: "Expansion" },
  { id: 3, title: "Technology-Driven Transparency in Milk Procurement", date: "January 25, 2026", excerpt: "DPMCU and AMCU systems ensure fair pricing and accurate quality testing at every collection point.", image: "https://i.pinimg.com/736x/86/d7/71/86d7711fe36fe9fee2acd4a52bd7e3eb.jpg", category: "Technology" },
  { id: 4, title: "Farmer Training Programs Launched", date: "January 15, 2026", excerpt: "Capacity building initiatives to educate farmers on best practices in dairy farming and animal health management.", image: "https://i.pinimg.com/1200x/f8/19/09/f8190951fac8de1c4c5e98797e4c8238.jpg", category: "Training" },
]

const pressReleases = [
  { date: "February 1, 2026", title: "Samridhi MAPC Commences Operations in Sikar", type: "Launch Announcement" },
  { date: "January 20, 2026", title: "Company Registration and Board Formation Complete", type: "Corporate Update" },
  { date: "January 15, 2026", title: "Partnership Agreement with Local Dairy Farmers", type: "Partnership News" },
]

export default function Media() {
  const [activeTab, setActiveTab] = useState('news')

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">

      <div className="bg-gray-50 border-b border-gray-200 py-8 sm:py-10 px-4">
        <div className="max-w-screen-xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-gray-400 mb-5">
            <Link to="/" className="hover:text-green-600 transition-colors">Home</Link>
            <span>›</span>
            <span className="text-green-700 font-semibold">Media</span>
          </div>
          {/* ✅ FIX: Mobile pe stack */}
          <div className="flex flex-col gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">
                News &amp; <span className="text-green-700">Events</span>
              </h1>
              <p className="text-gray-500 text-sm max-w-xl">Latest developments, announcements, and press releases from Samridhi MAPC.</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-center bg-white border border-gray-200 rounded-2xl px-4 sm:px-5 py-3 shadow-sm">
                <p className="text-xl sm:text-2xl font-extrabold text-green-700">{newsArticles.length}</p>
                <p className="text-xs text-gray-500 font-medium">Articles</p>
              </div>
              <div className="text-center bg-white border border-gray-200 rounded-2xl px-4 sm:px-5 py-3 shadow-sm">
                <p className="text-xl sm:text-2xl font-extrabold text-green-700">2026</p>
                <p className="text-xs text-gray-500 font-medium">Year</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-8 sm:py-12">

        {activeTab === 'news' && (
          <section>
            <div className="flex items-center gap-3 mb-6 sm:mb-8">
              <div className="w-1 h-8 bg-green-600 rounded-full"></div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Latest News</h2>
            </div>

            {/* ✅ FIX: Mobile pe 1 col, lg pe 2 col */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 mb-6">
              {newsArticles.slice(0, 2).map((article) => (
                <div key={article.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
                  <div className="h-48 sm:h-56 md:h-64 overflow-hidden">
                    <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <span className="bg-green-100 text-green-700 border border-green-200 text-xs font-bold px-3 py-1 rounded-full">{article.category}</span>
                      <span className="text-gray-400 text-xs">{article.date}</span>
                    </div>
                    <h3 className="text-base sm:text-xl font-bold text-gray-800 mb-3 group-hover:text-green-700 transition-colors">{article.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">{article.excerpt}</p>
                    <Link to="#" className="text-green-700 font-semibold text-sm inline-flex items-center gap-1">Read More →</Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Remaining articles */}
            <div className="space-y-4">
              {newsArticles.slice(2).map((article) => (
                <div key={article.id} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 flex group">
                  {/* ✅ FIX: Mobile pe image chhoti */}
                  <div className="w-28 sm:w-40 md:w-52 flex-shrink-0 overflow-hidden">
                    <img src={article.image} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="p-4 sm:p-5 flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="bg-green-100 text-green-700 border border-green-200 text-xs font-bold px-2 sm:px-3 py-0.5 rounded-full">{article.category}</span>
                      <span className="text-gray-400 text-xs">{article.date}</span>
                    </div>
                    <h3 className="text-sm sm:text-base font-bold text-gray-800 mb-2 group-hover:text-green-700 transition-colors line-clamp-2">{article.title}</h3>
                    <p className="text-gray-500 text-xs leading-relaxed mb-3 line-clamp-2 hidden sm:block">{article.excerpt}</p>
                    <Link to="#" className="text-green-700 font-semibold text-xs inline-flex items-center gap-1">Read More →</Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'press' && (
          <section>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-1 h-8 bg-green-600 rounded-full"></div>
              <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Press Releases</h2>
            </div>
            <div className="space-y-4">
              {pressReleases.map((press, index) => (
                <div key={index} className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-md hover:border-green-200 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <span className="bg-green-100 text-green-700 border border-green-200 text-xs font-bold px-3 py-0.5 rounded-full">{press.type}</span>
                        <span className="text-gray-400 text-xs">{press.date}</span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-gray-800">{press.title}</h3>
                    </div>
                    <Link to="#" className="text-green-700 font-semibold text-sm inline-flex items-center gap-1 whitespace-nowrap">Read Full Release →</Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  )
}