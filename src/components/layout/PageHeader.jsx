import React from 'react'

export default function PageHeader({ title, description, className = '' }) {
  return (
    <div className={`mb-4 ${className}`.trim()}>
      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">{title}</h1>
      {description ? <p className="mt-1 text-sm text-gray-300">{description}</p> : null}
    </div>
  )
}
