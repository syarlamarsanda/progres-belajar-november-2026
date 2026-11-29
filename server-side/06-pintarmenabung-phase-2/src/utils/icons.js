const ICONS = {
  briefcase: '💼',
  gift: '🎁',
  'trending-up': '📈',
  'plus-circle': '➕',
  utensils: '🍽️',
  car: '🚗',
  'shopping-bag': '🛍️',
  'file-text': '🧾',
  film: '🎬',
  heart: '❤️',
  'arrow-up-right': '⬆️',
  'arrow-down-left': '⬇️',
}

export function categoryIcon(icon) {
  return ICONS[icon] || icon
}
