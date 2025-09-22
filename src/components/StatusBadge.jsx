import React from 'react'
import { Play, Pause, CheckCircle, XCircle, Clock } from 'lucide-react'

const StatusBadge = ({ variant = 'idle', children }) => {
  const variants = {
    running: {
      bg: 'bg-blue-100',
      text: 'text-blue-800',
      icon: Play,
      border: 'border-blue-200'
    },
    success: {
      bg: 'bg-green-100',
      text: 'text-green-800',
      icon: CheckCircle,
      border: 'border-green-200'
    },
    failed: {
      bg: 'bg-red-100',
      text: 'text-red-800',
      icon: XCircle,
      border: 'border-red-200'
    },
    idle: {
      bg: 'bg-gray-100',
      text: 'text-gray-800',
      icon: Clock,
      border: 'border-gray-200'
    },
    paused: {
      bg: 'bg-yellow-100',
      text: 'text-yellow-800',
      icon: Pause,
      border: 'border-yellow-200'
    }
  }

  const config = variants[variant] || variants.idle
  const Icon = config.icon

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${config.bg} ${config.text} ${config.border}`}>
      <Icon className="w-3 h-3 mr-1" />
      {children}
    </span>
  )
}

export default StatusBadge