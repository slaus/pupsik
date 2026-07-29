/**
 * Повний шлях категорії у вигляді рядка
 */
export function getCategoryFullSlug(categoryId, categoriesOrMap) {
  const map = categoriesOrMap instanceof Map 
    ? categoriesOrMap 
    : new Map(categoriesOrMap.map(cat => [cat.id, cat]));
  const path = [];
  let current = map.get(categoryId);
  while (current) {
    path.unshift(current.slug);
    current = current.parentId ? map.get(current.parentId) : null;
  }
  return path.join('/');
}

/**
 * Повний URL категорії
 */
export function getCategoryFullUrl(categoryId, categoriesOrMap) {
  const fullSlug = getCategoryFullSlug(categoryId, categoriesOrMap);
  return fullSlug ? `/katalog/${fullSlug}` : '#';
}

/**
 * Масив слогів категорії (від кореня до поточної)
 */
export function getCategoryPath(categoryId, categoriesOrMap) {
  const map = categoriesOrMap instanceof Map 
    ? categoriesOrMap 
    : new Map(categoriesOrMap.map(cat => [cat.id, cat]));
  const path = [];
  let current = map.get(categoryId);
  while (current) {
    path.unshift(current.slug);
    current = current.parentId ? map.get(current.parentId) : null;
  }
  return path;
}

/**
 * Рекурсивно збирає всі ID дочірніх категорій
 */
export function getChildIds(categoryId, categories) {
  if (!Array.isArray(categories)) return [];
  const children = categories.filter((c) => c.parentId === categoryId);
  return children.reduce(
    (acc, child) => [...acc, child.id, ...getChildIds(child.id, categories)],
    [],
  );
}

/**
 * Створює Map категорій за ID
 */
export function buildCategoriesMap(categories) {
  return new Map(categories.map(cat => [cat.id, cat]));
}