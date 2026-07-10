import { motion } from 'framer-motion'
import { KPICard } from '@/components/dashboard/KPICard'
import { RevenueChart } from '@/components/dashboard/RevenueChart'
import { CategoryChart } from '@/components/dashboard/CategoryChart'
import { TransactionsTable } from '@/components/dashboard/TransactionsTable'
import { kpiData, revenueData, categoryData, transactions } from '@/lib/mockData'

export function Dashboard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of your hypermarket operations</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <KPICard
          title={kpiData.revenue.title}
          value={kpiData.revenue.value}
          change={kpiData.revenue.change}
          trend={kpiData.revenue.trend}
          icon="revenue"
          delay={0}
        />
        <KPICard
          title={kpiData.orders.title}
          value={kpiData.orders.value}
          change={kpiData.orders.change}
          trend={kpiData.orders.trend}
          icon="orders"
          delay={0.1}
        />
        <KPICard
          title={kpiData.lowStock.title}
          value={kpiData.lowStock.value}
          change={kpiData.lowStock.change}
          trend={kpiData.lowStock.trend}
          icon="low-stock"
          delay={0.2}
        />
        <KPICard
          title={kpiData.expiring.title}
          value={kpiData.expiring.value}
          change={kpiData.expiring.change}
          trend={kpiData.expiring.trend}
          icon="expiring"
          delay={0.3}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <RevenueChart data={revenueData} />
        <CategoryChart data={categoryData} />
      </div>

      <TransactionsTable transactions={transactions} />
    </motion.div>
  )
}
