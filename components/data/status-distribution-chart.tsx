'use client'

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface StatusDistributionChartProps {
  data: { name: string; value: number; color?: string }[]
  className?: string
  showLegend?: boolean
  showAnimation?: boolean
  innerRadius?: number
  outerRadius?: number
}

const STATUS_COLORS = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
]

const ease = [0.22, 1, 0.36, 1] as const

export function StatusDistributionChart({
  data,
  className,
  showLegend = true,
  showAnimation = true,
  innerRadius = 50,
  outerRadius = 70,
}: StatusDistributionChartProps) {
  const reduceMotion = useReducedMotion()

  if (data.length === 0 || data.every(d => d.value === 0)) {
    return (
      <div className={cn('flex items-center justify-center h-48', className)}>
        <p className="text-xs text-muted-foreground">Tidak ada data distribusi</p>
      </div>
    )
  }

  const total = data.reduce((sum, d) => sum + d.value, 0)
  const chartData = data.map((item, index) => ({
    ...item,
    color: item.color ?? STATUS_COLORS[index % STATUS_COLORS.length],
    percentage: total > 0 ? ((item.value / total) * 100).toFixed(1) : '0',
  }))

  return (
    <motion.div
      initial={{ opacity: 0, scale: reduceMotion ? 1 : 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={
        reduceMotion
          ? { duration: 0.01 }
          : { duration: 0.6, ease, delay: 0.1 }
      }
      className={cn('w-full', className)}
    >
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={innerRadius}
            outerRadius={outerRadius}
            paddingAngle={2}
            dataKey="value"
            nameKey="name"
            label={({ name, percent = 0 }) => `${name} ${(percent * 100).toFixed(1)}%`}
            labelLine={false}
            isAnimationActive={showAnimation && !reduceMotion}
            animationDuration={reduceMotion ? 0 : 1000}
            animationEasing="ease-out"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              boxShadow: '0 4px 16px -8px hsl(var(--foreground) / 0.15)',
            }}
            formatter={(value: unknown, name: unknown): [string, string] => [typeof value === 'number' ? value.toLocaleString() : '-', typeof name === 'string' ? name : '']}
          />
          {showLegend && (
            <Legend
              layout="vertical"
              align="right"
              verticalAlign="middle"
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ paddingRight: 20 }}
            />
          )}
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  )
}