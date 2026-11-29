export function timeAgo(dateString) {
  if (!dateString) {
    return ''
  }

  const date = dateString.includes('T')
    ? new Date(dateString)
    : new Date(dateString.replace(' ', 'T') + 'Z')

  const seconds = Math.floor((Date.now() - date.getTime()) / 1000)

  const units = [
    ['year', 31536000],
    ['month', 2592000],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ]

  for (const [name, value] of units) {
    const amount = Math.floor(seconds / value)

    if (amount >= 1) {
      return `${amount} ${name}${amount > 1 ? 's' : ''} ago`
    }
  }

  return 'just now'
}