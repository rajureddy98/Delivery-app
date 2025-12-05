import { NextResponse } from 'next/server';

const items = [
  { id: 'sku-001', name: 'Milk 1L', description: 'Fresh cow milk', price: 1.99, currency: 'USD' },
  { id: 'sku-002', name: 'Eggs (6)', description: 'Free-range eggs', price: 2.99, currency: 'USD' },
  { id: 'sku-003', name: 'Bananas (1kg)', description: 'Ripe bananas', price: 1.49, currency: 'USD' },
  { id: 'sku-004', name: 'Bread', description: 'Whole grain loaf', price: 2.50, currency: 'USD' }
];

export async function GET() {
  return NextResponse.json({ items });
}
