
export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getProductPath(product: {
  id: number | string;
  name: string;
}): string {
  return `/products/${product.id}-${slugify(product.name)}`;
}
