import React from 'react'
import { Play, Pause, Settings, MoreVertical, Calendar, Zap } from 'lucide-react'
import StatusBadge from './StatusBadge'
import useAppStore from '../store/useAppStore'

const WorkflowCard = ({ workflow }) => {
  const { updateWorkflow } = useAppStore()

  const handleToggleStatus = () => {
    const newStatus = workflow.status === 'active' ? 'paused' : 'active'
    updateWorkflow(workflow.workflowId, { 
      status: newStatus,
      updatedAt: new Date().toISOString()
    })
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  return (
    <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="font-semibold text-lg text-text">{workflow.name}</h3>
            <StatusBadge variant={workflow.status === 'active' ? 'running' : 'paused'}>
              {workflow.status}
            </StatusBadge>
          </div>
          <p className="text-gray-600 text-sm mb-3">{workflow.description}</p>
          
          <div className="flex items-center space-x-4 text-xs text-gray-500">
            <div className="flex items-center space-x-1">
              <Calendar className="w-3 h-3" />
              <span>Updated {formatDate(workflow.updatedAt)}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Zap className="w-3 h-3" />
              <span>{workflow.config.actions.length} actions</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button
            onClick={handleToggleStatus}
            className={`p-2 rounded-lg transition-all ${
              workflow.status === 'active'
                ? 'bg-red-100 text-red-600 hover:bg-red-200'
                : 'bg-green-100 text-green-600 hover:bg-green-200'
            }`}
            title={workflow.status === 'active' ? 'Pause workflow' : 'Resume workflow'}
          >
            {workflow.status === 'active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all">
            <Settings className="w-4 h-4" />
          </button>
          
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all">
            <MoreVertical className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Workflow Flow Preview */}
      <div className="border-t pt-4">
        <div className="flex items-center space-x-2 text-sm">
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
            {workflow.config.trigger.type}
          </span>
          <span className="text-gray-400">→</span>
          {workflow.config.actions.map((action, index) => (
            <React.Fragment key={index}>
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full">
                {action.type}
              </span>
              {index < workflow.config.actions.length - 1 && (
                <span className="text-gray-400">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  )
}

export default WorkflowCard