export const CATEGORIES = [
  { id: 1, name: 'Computing and ICT' },
  { id: 2, name: 'Construction and building' },
  { id: 3, name: 'Animals, land and environment' },
  { id: 4, name: 'Design, arts and crafts' },
  { id: 5, name: 'Education and training' },
]

export function categoryName(id) {
  const category = CATEGORIES.find((item) => item.id === Number(id))
  return category ? category.name : '-'
}