import React from 'react'
import colors from '../../../theme/colors'

export default function AuthShell({ image, imageAlt, title, subtitle, children }) {
  return (
    <div
      className="min-h-screen flex items-center justify-center p-6"
      style={{
        backgroundColor: colors.app.background,
        color: colors.text.primary,
        backgroundImage: `radial-gradient(circle at top left, rgba(59,130,246,0.14), transparent 35%), linear-gradient(180deg, ${colors.app.background} 0%, ${colors.app.backgroundAlt} 100%)`,
      }}
    >
      <div className="max-w-5xl w-full rounded-2xl backdrop-blur-sm shadow-2xl shadow-black/30 overflow-hidden grid grid-cols-1 md:grid-cols-2" style={{ border: `1px solid ${colors.border.strong}`, backgroundColor: 'rgba(7,17,31,0.95)' }}>
        <div className="hidden md:flex items-center justify-center p-8" style={{ backgroundImage: 'linear-gradient(135deg, rgba(59,130,246,0.18), rgba(15,23,42,0.35))' }}>
          <img src={image} alt={imageAlt} className="max-w-[420px] w-full rounded-lg drop-shadow-2xl" />
        </div>

        <div className="p-8 md:p-12 flex flex-col justify-center">
          <div className="mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ backgroundImage: `linear-gradient(135deg, ${colors.brand.accentSoft}, ${colors.brand.primary})` }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <div>
                <h2 className="text-lg font-bold font-montserrat" style={{ color: colors.text.primary }}>{title}</h2>
                <p className="text-sm font-montserrat" style={{ color: colors.text.secondary }}>{subtitle}</p>
              </div>
            </div>
          </div>

          {children}
        </div>
      </div>
    </div>
  )
}