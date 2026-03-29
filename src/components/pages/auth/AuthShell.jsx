import React from 'react'

export default function AuthShell({ image, imageAlt, title, subtitle, children }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020817]/80 bg-[radial-gradient(circle_at_top_left,rgba(59,130,246,0.14),transparent_35%),linear-gradient(180deg,#020817_0%,#081224_100%)] p-6 text-white">
      <div className="max-w-5xl w-full rounded-2xl border border-white/10 bg-[#07111f]/95 backdrop-blur-sm shadow-2xl shadow-black/30 overflow-hidden grid grid-cols-1 md:grid-cols-2">
        <div className="hidden md:flex items-center justify-center p-8 bg-[linear-gradient(135deg,rgba(59,130,246,0.18),rgba(15,23,42,0.35))]">
          <img src={image} alt={imageAlt} className="max-w-[420px] w-full rounded-lg drop-shadow-2xl" />
        </div>

        <div className="p-8 md:p-12 flex flex-col justify-center">
          <div className="mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full flex items-center justify-center">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <div>
                <h2 className="text-white text-lg font-bold font-montserrat">{title}</h2>
                <p className="text-sm text-gray-300 font-montserrat">{subtitle}</p>
              </div>
            </div>
          </div>

          {children}
        </div>
      </div>
    </div>
  )
}