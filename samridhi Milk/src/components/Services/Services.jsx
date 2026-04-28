import React from 'react'
import { Link } from 'react-router-dom'

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-green-600 via-green-700 to-green-800 text-white py-16 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-900/20 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl font-light opacity-90">
              Comprehensive solutions for milk producers and dairy farmers
            </p>
          </div>
        </div>
      </div>

      {/* Core Business Activities Overview */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Core Business Activities
            </h2>
            <p className="text-lg text-gray-600">
              Samridhi MAPC provides end-to-end dairy value chain services to empower farmers and ensure quality
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                number: "01",
                title: "Milk Procurement",
                icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
                color: "blue"
              },
              {
                number: "02",
                title: "Milk Chilling & Marketing",
                icon: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z",
                color: "green"
              },
              {
                number: "03",
                title: "Cattle Feed & Inputs",
                icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
                color: "orange"
              }
            ].map((item, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-${item.color}-600`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-5xl font-bold text-${item.color}-100`}>{item.number}</span>
                  <div className={`w-14 h-14 bg-gradient-to-br from-${item.color}-500 to-${item.color}-600 rounded-xl flex items-center justify-center`}>
                    <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Service 1: Village-Based Milk Procurement System */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left - Image/Icon */}
              <div className="order-2 lg:order-1">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-blue-100 to-blue-200 rounded-3xl blur-2xl opacity-30"></div>
                  <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-12 shadow-2xl">
                    <svg className="w-full h-64 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Right - Content */}
              <div className="order-1 lg:order-2">
                <div className="inline-block bg-blue-100 text-blue-600 px-4 py-2 rounded-full font-semibold text-sm mb-4">
                  SERVICE 01
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  Village-Based Milk Procurement System (VBMPS)
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  Samridhi MAPC implements a technology-enabled village-based milk procurement system to ensure
                  fairness and transparency at producer level by deploying DPMCU at Village level and AMCU at MCC Level.
                </p>

                {/* Features */}
                <div className="space-y-4">
                  {[
                    {
                      title: "Milk Pooling Points (MPPs)",
                      desc: "Convenient village-level collection centers for farmers",
                      icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                    },
                    {
                      title: "Individual FAT & SNF Testing",
                      desc: "Accurate quality testing for every farmer's milk",
                      icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                    },
                    {
                      title: "Automated Weighing & Digital Records",
                      desc: "Technology-driven transparent measurement system",
                      icon: "M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
                    },
                    {
                      title: "Regular & Timely Payments",
                      desc: "Fair price and prompt payment to producers",
                      icon: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                    }
                  ].map((feature, index) => (
                    <div key={index} className="flex items-start space-x-4 group">
                      <div className="w-12 h-12 bg-blue-100 group-hover:bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors duration-300">
                        <svg className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={feature.icon} />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-800 mb-1 group-hover:text-blue-600 transition-colors">
                          {feature.title}
                        </h4>
                        <p className="text-gray-600 text-sm">{feature.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service 2: Milk Chilling & Raw Milk Marketing */}
      <div className="py-16 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left - Content */}
              <div>
                <div className="inline-block bg-green-100 text-green-600 px-4 py-2 rounded-full font-semibold text-sm mb-4">
                  SERVICE 02
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  Milk Chilling & Raw Milk Marketing
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  We ensure the freshness and quality of collected milk through efficient chilling and
                  marketing systems, connecting producers directly to markets.
                </p>

                {/* Process Steps */}
                <div className="space-y-6">
                  {[
                    {
                      step: "Step 1",
                      title: "Collection at Village MPPs",
                      desc: "Milk collected from farmers at village-level pooling points",
                      color: "green"
                    },
                    {
                      step: "Step 2",
                      title: "Chilling at MCCs",
                      desc: "Quick transportation and chilling at Milk Chilling Centres to maintain freshness",
                      color: "blue"
                    },
                    {
                      step: "Step 3",
                      title: "Structured Forward Linkages",
                      desc: "Sale of chilled raw milk through established market connections",
                      color: "purple"
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className={`w-16 h-16 bg-gradient-to-br from-${item.color}-500 to-${item.color}-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg`}>
                        <span className="text-white font-bold text-xl">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <div className={`text-${item.color}-600 font-semibold text-sm mb-1`}>{item.step}</div>
                        <h4 className="font-bold text-gray-800 text-lg mb-1">{item.title}</h4>
                        <p className="text-gray-600">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Key Highlight */}
                <div className="mt-8 bg-white rounded-xl p-6 shadow-lg border-l-4 border-green-600">
                  <div className="flex items-start space-x-3">
                    <svg className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-1">Quality Assurance</h4>
                      <p className="text-gray-600 text-sm">
                        Our chilling system maintains milk at optimal temperature, preserving quality and extending shelf life
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right - Image/Icon */}
              <div>
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-green-100 to-green-200 rounded-3xl blur-2xl opacity-30"></div>
                  <div className="relative bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-12 shadow-2xl">
                    <svg className="w-full h-64 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Service 3: Cattle Feed & Input Services */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Left - Image/Icon */}
              <div className="order-2 lg:order-1">
                <div className="relative">
                  <div className="absolute -inset-4 bg-gradient-to-r from-orange-100 to-orange-200 rounded-3xl blur-2xl opacity-30"></div>
                  <div className="relative bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl p-12 shadow-2xl">
                    <svg className="w-full h-64 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Right - Content */}
              <div className="order-1 lg:order-2">
                <div className="inline-block bg-orange-100 text-orange-600 px-4 py-2 rounded-full font-semibold text-sm mb-4">
                  SERVICE 03
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                  Cattle Feed & Input Services
                </h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  High-quality cattle feed and essential inputs to enhance animal productivity and farmer income.
                </p>

                {/* Benefits Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                  {[
                    {
                      title: "Quality Feed Supply",
                      icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    },
                    {
                      title: "For Members & Non-Members",
                      icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                    },
                    {
                      title: "Additional Revenue",
                      icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    },
                    {
                      title: "Improved Productivity",
                      icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                    }
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center space-x-3 bg-orange-50 rounded-lg p-4 hover:bg-orange-100 transition-colors">
                      <svg className="w-6 h-6 text-orange-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={benefit.icon} />
                      </svg>
                      <span className="font-semibold text-gray-800">{benefit.title}</span>
                    </div>
                  ))}
                </div>

                {/* Key Impact */}
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl p-6 border border-orange-200">
                  <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                    <svg className="w-5 h-5 text-orange-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    Key Benefits
                  </h4>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <span className="text-orange-600 mr-2">•</span>
                      <span>Improved animal health and milk yield</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-600 mr-2">•</span>
                      <span>Additional revenue stream for the Producer Company</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-600 mr-2">•</span>
                      <span>Enhanced farmer loyalty and engagement</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Technology Infrastructure */}
      <div className="py-16 bg-gradient-to-br from-blue-50 to-indigo-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-4">
              Technology-Enabled Infrastructure
            </h2>
            <p className="text-center text-gray-600 mb-12 max-w-3xl mx-auto">
              Advanced equipment and systems for transparent and efficient operations
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  title: "DPMCU (Dairy Plant Management & Control Unit)",
                  location: "Deployed at Village Level",
                  features: [
                    "Individual farmer milk testing",
                    "Automated FAT & SNF analysis",
                    "Digital weighing and recording",
                    "Real-time data transmission"
                  ],
                  color: "blue"
                },
                {
                  title: "AMCU (Automatic Milk Collection Unit)",
                  location: "Deployed at MCC Level",
                  features: [
                    "Bulk milk quality testing",
                    "Chilling temperature monitoring",
                    "Inventory management",
                    "Centralized data management"
                  ],
                  color: "green"
                }
              ].map((tech, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 border-t-4 border-${tech.color}-600`}
                >
                  <div className={`w-16 h-16 bg-gradient-to-br from-${tech.color}-500 to-${tech.color}-600 rounded-xl flex items-center justify-center mb-6 shadow-lg`}>
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{tech.title}</h3>
                  <p className={`text-${tech.color}-600 font-semibold mb-4 text-sm`}>{tech.location}</p>
                  <ul className="space-y-2">
                    {tech.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start text-gray-700">
                        <svg className={`w-5 h-5 text-${tech.color}-600 mr-2 flex-shrink-0 mt-0.5`} fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Our Services */}
      <div className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-800 mb-12">
            Why Choose Our Services
          </h2>

          <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
                title: "Transparency",
                desc: "Complete transparency in testing and payments"
              },
              {
                icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
                title: "Fair Pricing",
                desc: "Competitive rates based on quality"
              },
              {
                icon: "M13 10V3L4 14h7v7l9-11h-7z",
                title: "Quick Service",
                desc: "Fast processing and timely payments"
              },
              {
                icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
                title: "Digital Records",
                desc: "Complete digital documentation for farmers"
              }
            ].map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon} />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-16 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Experience Our Services?
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
            Join thousands of satisfied farmers already benefiting from our transparent and efficient services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-green-600 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Get Started Today
            </Link>
            <Link
              to="/farmers"
              className="border-2 border-white text-white font-semibold px-8 py-4 rounded-lg hover:bg-white hover:text-green-600 transition-all duration-300 transform hover:scale-105"
            >
              Learn About Membership
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}