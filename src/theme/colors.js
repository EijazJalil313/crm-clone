const colors = Object.freeze({
  app: Object.freeze({
    background: '#020817',
    backgroundAlt: '#081224',
    surface: '#07111f',
    surfaceElevated: '#08142e',
    surfaceSoft: '#050c1a',
  }),
  brand: Object.freeze({
    primary: '#3679e3',
    primaryHover: '#2f6cd1',
    primaryActive: '#2458b0',
    accent: '#3b82f6',
    accentSoft: '#60a5fa',
  }),
  text: Object.freeze({
    primary: '#ffffff',
    secondary: '#cbd5e1',
    muted: '#94a3b8',
    inverse: '#020817',
  }),
  border: Object.freeze({
    strong: 'rgba(255, 255, 255, 0.10)',
    soft: 'rgba(255, 255, 255, 0.06)',
    subtle: 'rgba(255, 255, 255, 0.05)',
  }),
  button: Object.freeze({
    primary: Object.freeze({
      background: '#3679e3',
      backgroundHover: '#2f6cd1',
      backgroundActive: '#2458b0',
      text: '#ffffff',
    }),
    secondary: Object.freeze({
      background: 'rgba(255, 255, 255, 0.05)',
      backgroundHover: 'rgba(255, 255, 255, 0.10)',
      text: '#ffffff',
      border: 'rgba(255, 255, 255, 0.10)',
    }),
  }),
  semantic: Object.freeze({
    success: '#22c55e',
    warning: '#f59e0b',
    danger: '#ef4444',
  }),
})

export default colors
export { colors }
