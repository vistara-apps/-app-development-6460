import React from 'react'
import Card from './Card'

interface MetricCardProps {
  title: string
  value: string | number
  change?: {
    value: string
    trend: 'up' | 'down' | 'neutral'
  }
  icon?: React.ReactNode
}

export default function MetricCard({ title, value, change, icon }: MetricCardProps) {
  return (
    <Card>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-caption text-text-secondary">{title}</p>
          <p className="text-heading1 text-text-primary font-bold mt-1">{value}</p>
          {change && (
            <p className={`text-caption mt-1 ${
              change.trend === 'up' ? 'text-green-400' :
              change.trend === 'down' ? 'text-red-400' :
              'text-text-secondary'
            }`}>
              {change.value}
            </p>
          )}
        </div>
        {icon && (
          <div className="text-primary">
            {icon}
          </div>
        )}
      </div>
    </Card>
  )
}