export interface Product {
  id: string
  sku: string
  name: string
  category: string
  stockLevel: number
  price: number
  expiryDate: string
  status: 'in-stock' | 'low-stock' | 'out-of-stock'
}

export interface Transaction {
  id: string
  product: string
  amount: number
  status: 'completed' | 'pending' | 'failed'
  date: string
}

export interface KPICard {
  title: string
  value: number
  change: number
  trend: 'up' | 'down'
}

export interface RevenueData {
  date: string
  revenue: number
}

export interface CategoryData {
  name: string
  value: number
}
