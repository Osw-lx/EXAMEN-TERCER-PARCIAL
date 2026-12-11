import type { Category } from '../types'

export function CategoryContainer({ categories }: { categories: Category[] }) {
  return (
    <ul>
      {categories.map((category) => (
        <li key={category.id}>
          <strong>{category.name}</strong> — {category.description}
        </li>
      ))}
    </ul>
  )
}
