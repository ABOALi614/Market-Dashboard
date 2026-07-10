import { Product, Transaction, RevenueData, CategoryData } from '../types'

export const products: Product[] = [
  { id: '1', sku: 'SKU-001', name: 'Organic Milk 1L', category: 'Dairy', stockLevel: 150, price: 4.99, expiryDate: '2024-02-15', status: 'in-stock' },
  { id: '2', sku: 'SKU-002', name: 'Whole Wheat Bread', category: 'Bakery', stockLevel: 45, price: 3.49, expiryDate: '2024-01-20', status: 'low-stock' },
  { id: '3', sku: 'SKU-003', name: 'Fresh Eggs (12)', category: 'Dairy', stockLevel: 200, price: 5.99, expiryDate: '2024-02-28', status: 'in-stock' },
  { id: '4', sku: 'SKU-004', name: 'Greek Yogurt', category: 'Dairy', stockLevel: 0, price: 2.99, expiryDate: '2024-01-10', status: 'out-of-stock' },
  { id: '5', sku: 'SKU-005', name: 'Avocados (3 pack)', category: 'Produce', stockLevel: 80, price: 7.99, expiryDate: '2024-01-18', status: 'in-stock' },
  { id: '6', sku: 'SKU-006', name: 'Chicken Breast 1kg', category: 'Meat', stockLevel: 25, price: 12.99, expiryDate: '2024-01-22', status: 'low-stock' },
  { id: '7', sku: 'SKU-007', name: 'Orange Juice 1L', category: 'Beverages', stockLevel: 120, price: 4.49, expiryDate: '2024-03-01', status: 'in-stock' },
  { id: '8', sku: 'SKU-008', name: 'Almond Milk 1L', category: 'Dairy', stockLevel: 90, price: 5.49, expiryDate: '2024-04-15', status: 'in-stock' },
  { id: '9', sku: 'SKU-009', name: 'Sourdough Bread', category: 'Bakery', stockLevel: 60, price: 4.99, expiryDate: '2024-01-19', status: 'in-stock' },
  { id: '10', sku: 'SKU-010', name: 'Ground Beef 500g', category: 'Meat', stockLevel: 0, price: 9.99, expiryDate: '2024-01-12', status: 'out-of-stock' },
  { id: '11', sku: 'SKU-011', name: 'Fresh Salmon 400g', category: 'Seafood', stockLevel: 35, price: 15.99, expiryDate: '2024-01-21', status: 'in-stock' },
  { id: '12', sku: 'SKU-012', name: 'Baby Spinach 200g', category: 'Produce', stockLevel: 15, price: 3.99, expiryDate: '2024-01-16', status: 'low-stock' },
  { id: '13', sku: 'SKU-013', name: 'Cheddar Cheese 200g', category: 'Dairy', stockLevel: 75, price: 6.49, expiryDate: '2024-03-20', status: 'in-stock' },
  { id: '14', sku: 'SKU-014', name: 'Pasta Sauce 500g', category: 'Pantry', stockLevel: 180, price: 3.99, expiryDate: '2025-06-01', status: 'in-stock' },
  { id: '15', sku: 'SKU-015', name: 'Olive Oil 500ml', category: 'Pantry', stockLevel: 95, price: 8.99, expiryDate: '2025-12-01', status: 'in-stock' },
]

export const transactions: Transaction[] = [
  { id: '1', product: 'Organic Milk 1L', amount: 4.99, status: 'completed', date: '2024-01-15' },
  { id: '2', product: 'Whole Wheat Bread', amount: 3.49, status: 'completed', date: '2024-01-15' },
  { id: '3', product: 'Fresh Eggs (12)', amount: 5.99, status: 'pending', date: '2024-01-15' },
  { id: '4', product: 'Avocados (3 pack)', amount: 7.99, status: 'completed', date: '2024-01-14' },
  { id: '5', product: 'Chicken Breast 1kg', amount: 12.99, status: 'completed', date: '2024-01-14' },
  { id: '6', product: 'Orange Juice 1L', amount: 4.49, status: 'failed', date: '2024-01-14' },
  { id: '7', product: 'Greek Yogurt', amount: 2.99, status: 'completed', date: '2024-01-13' },
  { id: '8', product: 'Almond Milk 1L', amount: 5.49, status: 'completed', date: '2024-01-13' },
]

export const revenueData: RevenueData[] = [
  { date: 'Jan 1', revenue: 12500 },
  { date: 'Jan 2', revenue: 15200 },
  { date: 'Jan 3', revenue: 14800 },
  { date: 'Jan 4', revenue: 18900 },
  { date: 'Jan 5', revenue: 22100 },
  { date: 'Jan 6', revenue: 19800 },
  { date: 'Jan 7', revenue: 24500 },
  { date: 'Jan 8', revenue: 26800 },
  { date: 'Jan 9', revenue: 23400 },
  { date: 'Jan 10', revenue: 28900 },
  { date: 'Jan 11', revenue: 31200 },
  { date: 'Jan 12', revenue: 29800 },
  { date: 'Jan 13', revenue: 34500 },
  { date: 'Jan 14', revenue: 36700 },
  { date: 'Jan 15', revenue: 38900 },
]

export const categoryData: CategoryData[] = [
  { name: 'Dairy', value: 45000 },
  { name: 'Bakery', value: 32000 },
  { name: 'Meat', value: 58000 },
  { name: 'Produce', value: 41000 },
  { name: 'Seafood', value: 28000 },
  { name: 'Beverages', value: 35000 },
  { name: 'Pantry', value: 39000 },
]

export const kpiData = {
  revenue: { title: 'Total Revenue', value: 38900, change: 12.5, trend: 'up' as const },
  orders: { title: 'Active Orders', value: 247, change: 8.2, trend: 'up' as const },
  lowStock: { title: 'Low Stock Items', value: 12, change: -15.3, trend: 'down' as const },
  expiring: { title: 'Expiring Soon', value: 8, change: -25.0, trend: 'down' as const },
}
