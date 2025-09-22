import React from 'react'
import { Workflow, Zap, TrendingUp, AlertCircle, Plus, Activity } from 'lucide-react'
import StatusBadge from '../components/StatusBadge'
import WorkflowCard from '../components/WorkflowCard'
import useAppStore from '../store/useAppStore'

const Dashboard = () => {
  const { workflows, workflowExecutions, setCurrentView } = useAppStore()

  const stats = {
    totalWorkflows: workflows.length,
    activeWorkflows: workflows.filter(w => w.status === 'active').length,
    totalExecutions: workflowExecutions.length,
    successRate: Math.round((workflowExecutions.filter(e => e.status === 'success').length / workflowExecutions.length) * 100) || 0
  }

  const recentExecutions = workflowExecutions.slice(0, 3)

  return (
    <div className="flex-1 p-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">Dashboard</h1>
          <p className="text-gray-600">Monitor and manage your AI-powered workflows</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-surface p-6 rounded-lg shadow-card border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Workflow className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-text">{stats.totalWorkflows}</p>
                <p className="text-sm text-gray-600">Total Workflows</p>
              </div>
            </div>
          </div>

          <div className="bg-surface p-6 rounded-lg shadow-card border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-text">{stats.activeWorkflows}</p>
                <p className="text-sm text-gray-600">Active Workflows</p>
              </div>
            </div>
          </div>

          <div className="bg-surface p-6 rounded-lg shadow-card border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-text">{stats.totalExecutions}</p>
                <p className="text-sm text-gray-600">Total Executions</p>
              </div>
            </div>
          </div>

          <div className="bg-surface p-6 rounded-lg shadow-card border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-text">{stats.successRate}%</p>
                <p className="text-sm text-gray-600">Success Rate</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Workflows */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-text">Recent Workflows</h2>
              <button
                onClick={() => setCurrentView('workflows')}
                className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all"
              >
                <Plus className="w-4 h-4" />
                <span>Create Workflow</span>
              </button>
            </div>
            <div className="space-y-4">
              {workflows.slice(0, 3).map(workflow => (
                <WorkflowCard key={workflow.workflowId} workflow={workflow} />
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div>
            <h2 className="text-xl font-semibold text-text mb-6">Recent Activity</h2>
            <div className="bg-surface rounded-lg border border-gray-200 shadow-card">
              <div className="p-4 border-b border-gray-200">
                <h3 className="font-medium text-text">Workflow Executions</h3>
              </div>
              <div className="p-4 space-y-4">
                {recentExecutions.map(execution => {
                  const workflow = workflows.find(w => w.workflowId === execution.workflowId)
                  return (
                    <div key={execution.executionId} className="flex items-center space-x-3">
                      <div className="flex-shrink-0">
                        <StatusBadge variant={execution.status}>
                          {execution.status}
                        </StatusBadge>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-text truncate">
                          {workflow?.name || 'Unknown Workflow'}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(execution.startTime).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="mt-6 bg-surface rounded-lg border border-gray-200 shadow-card p-4">
              <h3 className="font-medium text-text mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button
                  onClick={() => setCurrentView('workflows')}
                  className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-all"
                >
                  <Workflow className="w-5 h-5 text-primary" />
                  <span className="text-sm">Create New Workflow</span>
                </button>
                <button
                  onClick={() => setCurrentView('integrations')}
                  className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-all"
                >
                  <Zap className="w-5 h-5 text-accent" />
                  <span className="text-sm">Add Integration</span>
                </button>
                <button
                  onClick={() => setCurrentView('ai-models')}
                  className="w-full flex items-center space-x-3 p-3 text-left hover:bg-gray-50 rounded-lg transition-all"
                >
                  <AlertCircle className="w-5 h-5 text-orange-500" />
                  <span className="text-sm">Browse AI Models</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard