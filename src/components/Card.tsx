import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  variant?: 'elevation' | 'outline'
}

export default function Card({ children, className = '', variant = 'elevation' }: CardProps) {
  const baseClasses = 'bg-surface rounded-lg p-lg'
  const variantClasses = {
    elevation: 'shadow-card',
    outline: 'border border-gray-700'
  }

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${className}`}>
      {children}
    </div>
  )
}