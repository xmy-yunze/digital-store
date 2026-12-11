import { brands, catalogProducts, categories } from '../data/catalog.js'

export { brands, categories }
export const defaultProductId = 'novaphone-x1-pro'

const categoriesById = new Map(categories.map((category) => [category.id, category]))
const productsById = new Map(catalogProducts.map((product) => [product.id, product]))
const compareProducts = new Map([
  ['price-asc', (a, b) => a.price - b.price],
  ['price-desc', (a, b) => b.price - a.price],
  ['stock-desc', (a, b) => (b.stock ?? -1) - (a.stock ?? -1)],
])
const recommendedIds = ['pulse-buds-pro-3', 'chrono-watch-ultra', 'novapad-pro-13']

export async function listProducts({ q, category, brand, min, max, sort, page, pageSize }) {
  const term = q.trim().toLowerCase()
  const minimum = Math.max(0, Number(min) || 0)
  const parsedMaximum = max === '' ? Infinity : Number(max)
  const maximum = Number.isNaN(parsedMaximum) ? Infinity : parsedMaximum
  const matches = catalogProducts.filter(
    (product) =>
      (!category || product.category === category) &&
      (!brand || product.brand === brand) &&
      product.price >= minimum &&
      product.price <= maximum &&
      (!term ||
        [product.title, product.description, product.label, categoriesById.get(product.category)?.title]
          .join(' ')
          .toLowerCase()
          .includes(term)),
  )
  const compare = compareProducts.get(sort)
  if (compare) matches.sort(compare)

  const total = matches.length
  const currentPage = Math.min(
    Math.max(1, Math.ceil(total / pageSize)),
    Math.max(1, Math.floor(Number(page)) || 1),
  )
  const offset = (currentPage - 1) * pageSize
  return {
    items: matches.slice(offset, offset + pageSize),
    total,
    page: currentPage,
    catalogTotal: catalogProducts.length,
  }
}

export async function getProductDetail(id) {
  const product = productsById.get(id)
  if (!product) return null

  const related = [...new Set([...recommendedIds, ...productsById.keys()])]
    .filter((productId) => productId !== id)
    .slice(0, 3)
    .map((productId) => productsById.get(productId))

  return { product, category: categoriesById.get(product.category), related }
}
