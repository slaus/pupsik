export function buildCategoryTree(items, parentId = null) {
  return items
    .filter((cat) => cat.parentId === parentId)
    .map((cat) => ({
      ...cat,
      children: buildCategoryTree(items, cat.id),
    }));
}