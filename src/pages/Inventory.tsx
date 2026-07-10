import { motion } from 'framer-motion'
import { DataTable } from '@/components/inventory/DataTable'
import { products } from '@/lib/mockData'

export function Inventory() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Inventory</h1>
        <p className="text-muted-foreground mt-1">Manage your product inventory</p>
      </div>

      <DataTable products={products} />
    </motion.div>
  )
}
