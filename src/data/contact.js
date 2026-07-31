// Contact content and the pure `buildContactItems` helper.

export const contact = {
  email: 'arkanrasendriya@gmail.com',
  linkedin: 'https://www.linkedin.com/in/falih-arkan/',
  github: 'https://github.com/FArkan-15',
  location: 'Sleman, Yogyakarta, Indonesia',
}

function isPresent(value) {
  return typeof value === 'string' && value.trim() !== ''
}

/**
 * Maps the raw Contact into an ordered list of render-ready ContactItem entries.
 * Missing/empty fields are omitted; linkable items carry an `href`.
 */
export function buildContactItems(data = {}) {
  const source = data ?? {}
  const items = []

  if (isPresent(source.email)) {
    const value = source.email.trim()
    items.push({ type: 'email', label: 'Email', value, href: `mailto:${value}` })
  }
  if (isPresent(source.linkedin)) {
    const value = source.linkedin.trim()
    items.push({ type: 'linkedin', label: 'LinkedIn', value, href: value })
  }
  if (isPresent(source.github)) {
    const value = source.github.trim()
    items.push({ type: 'github', label: 'GitHub', value, href: value })
  }
  if (isPresent(source.location)) {
    items.push({ type: 'location', label: 'Location', value: source.location.trim() })
  }

  return items
}

export default contact
