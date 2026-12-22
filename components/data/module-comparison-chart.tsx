'use client'

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from 'recharts'
import { motion, useReducedMotion } from 'motion/react'
import { cn } from '@/lib/utils'
import { MOTION, enterTransition } from '@/components/motion/motion-tokens'

interface ModuleComparisonChartProps {
  data: { name: string; [key: string]: number | string }[]
  keys: string[]
  labels: Record<string, string>
  colors: Record<string, string>
  className?: string
  showLegend?: boolean
  showAnimation?: boolean
}

export function ModuleComparisonChart({
  data,
  keys,
  labels,
  colors,
  className,
  showLegend = true,
  showAnimation = true,
}: ModuleComparisonChartProps) {
  const reduceMotion = useReducedMotion()

  if (data.length === 0) {
    return (
      <div className={cn('h-48 flex items-center justify-center', className)}>
        <p className="text-sm text-muted-foreground">Tidak ada data perbandingan</p>
      </div>
    )
  }

  const maxValue = Math.max(...data.flatMap(d => keys.map(k => Number(d[k]) || 0)))

  return (
    <motion.div
      initial={{ opacity: 0, y: MOTION.enterY }}
      animate={{ opacity: 1, y: 0 }}
      transition={enterTransition()}
      className={cn('w-full h-48', className)}
    >
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
            axisLine={false}
            tickLine={false}
            tickMargin={8}
          />
          <YAxis
            domain={[0, maxValue * 1.3]}
            tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
            axisLine={false}
            tickLine={false}
            tickCount={4}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--card)',
              border: '1px solid var(--border)',
              borderRadius: '8px',
              boxShadow: '0 4px 16px -8px hsl(var(--foreground) / 0.15)',
            }}
            labelStyle={{ color: 'var(--foreground)' }}
            formatter={(value: unknown, name: unknown): [string, string] => [typeof value === 'number' ? value.toLocaleString() : '-', typeof name === 'string' ? (labels[name] || name) : '']}
          />
          {showLegend && (
            <Legend
              layout="horizontal"
              align="center"
              verticalAlign="top"
              iconType="square"
              iconSize={8}
              wrapperStyle={{ paddingTop: 5 }}
            />
          )}
          {keys.map((key) => (
            <Bar
              key={key}
              dataKey={key}
              name={labels[key] || key}
              radius={[4, 4, 0, 0]}
              fill={colors[key]}
              maxBarSize={30}
              isAnimationActive={showAnimation && !reduceMotion}
              animationDuration={reduceMotion ? 0 : MOTION.duration * 1000}
              animationEasing="ease-out"
            >
              {data.map((_, dataIndex) => (
                <Cell key={`cell-${key}-${dataIndex}`} fill={colors[key]} />
              ))}
            </Bar>
          ))}
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}