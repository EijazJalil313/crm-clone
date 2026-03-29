import React from 'react'
import colors from '../../theme/colors'

export default function PageHeader({ title, description, className = '' }) {
  return (
    <div className={`mb-4 ${className}`.trim()}>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl" style={{ color: colors.text.primary }}>{title}</h1>
      {description ? <p className="mt-1 text-sm" style={{ color: colors.text.secondary }}>{description}</p> : null}
    </div>
  )
}
