import React from 'react'
import { CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react'

interface AgentStatusBadgeProps {
  status: 'running' | 'stopped' | 'error' | 'pending'
}

export default function AgentStatusBadge({ status }: AgentStatusBadgeProps) {
  const config = {
    running: {
      color: 'bg-green-500',
      icon: CheckCircle,
      text: 'Running'
    },
    stopped: {
      color: 'bg-gray-500',
      icon: XCircle,
      text: 'Stopped'
    },
    error: {
      color: 'bg-red-500',
      icon: AlertCircle,
      text: 'Error'
    },
    pending: {
      color: 'bg-yellow-500',
      icon: Clock,
      text: 'Pending'
    }
  }

  const { color, icon: Icon, text } = config[status]

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium text-white ${color}`}>
      <Icon className="w-3 h-3 mr-1" />
      {text}
    </span>
  )
}