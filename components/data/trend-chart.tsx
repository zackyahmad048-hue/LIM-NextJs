'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface TrendChartProps {
  data: { name: string; value: number }[]
  className?: string
  color?: string
  showAnimation?: boolean
}

const ease = [0.22, 1, 0.36, 1] as const

export function TrendChart({ data, className, color = 'var(--chart-1)', showAnimation = true }: TrendChartProps) {
  const reduceMotion = useReducedMotion()

  if (data.length === 0) {
    return (
      <div className={cn('h-32 flex items-center justify-center', className)}>
        <p className="text-xs text-muted-foreground">Tidak ada data tren</p>
      </div>
    )
  }

  const maxValue = Math.max(...data.map(d => d.value))
  const minValue = Math.min(...data.map(d => d.value))

  return (
    <motion.div
      initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={
        reduceMotion
          ? { duration: 0.01 }
          : { duration: 0.5, ease, delay: 0.1 }
      }
      className={cn('w-full h-32', className)}
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[minValue > 0 ? minValue * 0.8 : 0, maxValue * 1.2]}
            tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
            axisLine={false}
            tickLine={false}
            tickCount={3}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              boxShadow: '0 4px 16px -8px hsl(var(--foreground) / 0.15)',
            }}
            labelStyle={{ color: 'var(--foreground)' }}
            itemStyle={{ color: color }}
            formatter={(value: unknown) => [typeof value === 'number' ? value.toLocaleString() : '-', '']}
          />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 6, strokeWidth: 2, fill: 'var(--background)' }}
            isAnimationActive={showAnimation && !reduceMotion}
            animationDuration={reduceMotion ? 0 : 800}
            animationEasing="ease-out"
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  )
}