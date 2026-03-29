export function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'C'
}

export function getDisplayTags(contact) {
  if (Array.isArray(contact?.tags) && contact.tags.length) {
    return contact.tags
  }

  const fallbackTags = []
  if (contact?.role) fallbackTags.push(contact.role)
  if (contact?.phone) fallbackTags.push('Follow-up')
  return fallbackTags.slice(0, 2)
}
