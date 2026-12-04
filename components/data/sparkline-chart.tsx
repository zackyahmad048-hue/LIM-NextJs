'use client'

import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SparklineChartProps {
  data: number[]
  color?: string
  className?: string
  showAnimation?: boolean
}

const ease = [0.22, 1, 0.36, 1] as const

export function SparklineChart({
  data,
  color = 'var(--chart-1)',
  className,
  showAnimation = true,
}: SparklineChartProps) {
  const reduceMotion = useReducedMotion()

  if (data.length === 0) {
    return null
  }

  const chartData = data.map((value, index) => ({ index, value }))
  const maxValue = Math.max(...data)
  const minValue = Math.min(...data)

  return (
    <motion.div
      initial={{ opacity: 0, x: reduceMotion ? 0 : -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={
        reduceMotion
          ? { duration: 0.01 }
          : { duration: 0.4, ease, delay: 0.05 }
      }
      className={cn('w-full h-12', className)}
      aria-hidden="true"
    >
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 2, right: 2, left: 0, bottom: 0 }}>
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={1.5}
            dot={false}
            activeDot={false}
            isAnimationActive={showAnimation && !reduceMotion}
            animationDuration={reduceMotion ? 0 : 600}
            animationEasing="ease-out"
          />
          <XAxis
            type="number"
            dataKey="index"
            domain={[0, data.length - 1]}
            axisLine={false}
            tickLine={false}
            tick={false}
          />
          <YAxis
            domain={[minValue > 0 ? minValue * 0.9 : 0, maxValue * 1.1]}
            axisLine={false}
            tickLine={false}
            tick={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  )
}