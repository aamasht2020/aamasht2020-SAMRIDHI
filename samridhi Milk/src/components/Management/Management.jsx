import React from 'react'

const TEAM = [
    { name: 'Dr. Jayendra Chaturvedi', role: 'Chief Executive Officer', short: 'CEO', src: '/Gallery/jayendraChaturvedi.png' },
    { name: 'Amrish Joshi', role: 'Chief Operating Officer', short: 'COO', src: '/Gallery/AmrishJoshi.png' },
    { name: 'Ravi Bajaj', role: 'Chief Human Resource Officer', short: 'CHRO', src: '/Gallery/RaviBajaj.png' },
    { name: 'Kapil Pachori', role: 'Financial Adviser', short: 'CHRO', src: '/Gallery/KapilPachori.png' },
    { name: 'Ghanshyam Das Sharma', role: 'Quality Head', short: 'QH', src: '/Gallery/GhanshyamDasSharma.png' },
    { name: 'Ramkishor Yadav', role: 'Procurement Head', short: 'PH', src: '/Gallery/Ramkishor Yadav.png' },
]

function PhotoCard({ member }) {
    const initials = member.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
    const [imgError, setImgError] = React.useState(false)

    return (
        <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 flex-shrink-0 w-36 sm:w-44 md:w-48">
            <div className="relative bg-gray-100 h-40 sm:h-48 md:h-52">
                {member.src && !imgError ? (
                    <img
                        src={member.src}
                        alt={member.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-top"
                        onError={() => setImgError(true)}
                    />
                ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-green-50 to-gray-100">
                        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-green-700 flex items-center justify-center mb-2 shadow-md">
                            <span className="text-white text-base sm:text-lg font-extrabold">{initials}</span>
                        </div>
                        <span className="text-gray-400 text-xs">Photo Coming Soon</span>
                    </div>
                )}
            </div>
            <div className="p-3">
                <h3 className="font-bold text-gray-800 text-xs leading-snug">{member.name}</h3>
                <p className="text-green-700 text-xs font-semibold mt-0.5 leading-snug">{member.role}</p>
            </div>
        </div>
    )
}

export default function Management() {
    return (
        <div className="min-h-screen bg-white overflow-x-hidden">

            <div className="bg-gray-50 border-b border-gray-200 py-8 sm:py-10 px-4">
                <div className="max-w-screen-xl mx-auto">
                    <div className="flex items-center gap-2 text-sm text-gray-400 mb-3">
                        <span className="text-green-700 font-semibold">Management Team</span>
                    </div>
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-800 mb-2">
                        Management <span className="text-green-700">Team</span>
                    </h1>
                    <p className="text-gray-700 text-sm md:text-base max-w-2xl">
                        Dedicated professionals driving Samridhi MAPC's daily operations, quality, and farmer services
                    </p>
                </div>
            </div>

            <div className="max-w-screen-xl mx-auto px-4 py-8 sm:py-10">

                <div className="flex flex-wrap items-center gap-3 mb-6">
                    <div className="w-1 h-8 bg-green-600 rounded-full"></div>
                    <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800">Core Management</h2>
                    <span className="bg-green-50 text-green-700 border border-green-200 text-xs font-bold px-3 py-1 rounded-full">
                        {TEAM.length} Members
                    </span>
                </div>

                {/* Horizontal scroll — works well on mobile too */}
                <div
                    className="flex gap-4 overflow-x-auto pb-4"
                    style={{ scrollbarWidth: 'thin', scrollbarColor: '#16a34a #f1f5f9' }}
                >
                    {TEAM.map((member, idx) => (
                        <PhotoCard key={idx} member={member} />
                    ))}
                </div>

                {/* Swipe hint — mobile pe */}
                <p className="text-xs text-gray-400 mt-2 text-center sm:hidden">← Swipe to see more →</p>

            </div>
        </div>
    )
}