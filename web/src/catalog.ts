export type Product = { id: string; name: string; category: string; price: number; description: string };
export const products: Product[] = [
  { id: 'demo-1', name: 'Everyday Cotton Tee', category: 'Clothing', price: 690, description: 'Comfortable everyday essential.' },
  { id: 'demo-2', name: 'Reusable Shopping Tote', category: 'Accessories', price: 390, description: 'A simple carry-all for daily shopping.' },
  { id: 'demo-3', name: 'Classic Water Bottle', category: 'Lifestyle', price: 550, description: 'Lightweight reusable bottle.' },
];
export function searchProducts(query: string): Product[] {
  const normalized = query.trim().toLowerCase();
  return products.filter(p => `${p.name} ${p.category}`.toLowerCase().includes(normalized));
}
export function cartTotal(cart: Record<string, number>): number {
  return products.reduce((sum, p) => sum + p.price * Math.max(0, cart[p.id] ?? 0), 0);
}
