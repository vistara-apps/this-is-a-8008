import React from 'react'
import { TrendingUp, Activity, Clock, CheckCircle, XCircle, BarChart3 } from 'lucide-react'
import useAppStore from '../store/useAppStore'

const Analytics = () => {
  const { workflows, workflowExecutions } = useAppStore()

  // Calculate analytics data
  const analytics = {
    totalExecutions: workflowExecutions.length,
    successfulExecutions: workflowExecutions.filter(e => e.status === 'success').length,
    failedExecutions: workflowExecutions.filter(e => e.status === 'failed').length,
    averageExecutionTime: workflowExecutions.length > 0 
      ? Math.round(workflowExecutions.reduce((acc, exec) => {
          const duration = new Date(exec.endTime) - new Date(exec.startTime)
          return acc + duration
        }, 0) / workflowExecutions.length / 1000) 
      : 0,
    successRate: workflowExecutions.length > 0 
      ? Math.round((workflowExecutions.filter(e => e.status === 'success').length / workflowExecutions.length) * 100)
      : 0
  }

  // Workflow performance data
  const workflowStats = workflows.map(workflow => {
    const executions = workflowExecutions.filter(e => e.workflowId === workflow.workflowId)
    const successful = executions.filter(e => e.status === 'success').length
    return {
      ...workflow,
      executions: executions.length,
      successRate: executions.length > 0 ? Math.round((successful / executions.length) * 100) : 0,
      lastExecution: executions.length > 0 ? Math.max(...executions.map(e => new Date(e.startTime))) : null
    }
  }).sort((a, b) => b.executions - a.executions)

  return (
    <div className="flex-1 p-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">Analytics</h1>
          <p className="text-gray-600">Monitor performance and optimize your workflow efficiency</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-8">
          <div className="bg-surface p-6 rounded-lg shadow-card border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Activity className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-text">{analytics.totalExecutions}</p>
                <p className="text-sm text-gray-600">Total Executions</p>
              </div>
            </div>
          </div>

          <div className="bg-surface p-6 rounded-lg shadow-card border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-text">{analytics.successfulExecutions}</p>
                <p className="text-sm text-gray-600">Successful</p>
              </div>
            </div>
          </div>

          <div className="bg-surface p-6 rounded-lg shadow-card border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-text">{analytics.failedExecutions}</p>
                <p className="text-sm text-gray-600">Failed</p>
              </div>
            </div>
          </div>

          <div className="bg-surface p-6 rounded-lg shadow-card border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-text">{analytics.successRate}%</p>
                <p className="text-sm text-gray-600">Success Rate</p>
              </div>
            </div>
          </div>

          <div className="bg-surface p-6 rounded-lg shadow-card border border-gray-200">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Clock className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-text">{analytics.averageExecutionTime}s</p>
                <p className="text-sm text-gray-600">Avg. Duration</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Workflow Performance */}
          <div className="bg-surface rounded-lg border border-gray-200 shadow-card">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-text flex items-center">
                <BarChart3 className="w-5 h-5 mr-2" />
                Workflow Performance
              </h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {workflowStats.map(workflow => (
                  <div key={workflow.workflowId} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium text-text">{workflow.name}</h4>
                      <p className="text-sm text-gray-600">{workflow.executions} executions</p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-text">{workflow.successRate}%</p>
                      <p className="text-xs text-gray-500">success rate</p>
                    </div>
                  </div>
                ))}
                {workflowStats.length === 0 && (
                  <p className="text-center text-gray-500 py-8">No workflow data available</p>
                )}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-surface rounded-lg border border-gray-200 shadow-card">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-text">Recent Executions</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {workflowExecutions.slice(0, 6).map(execution => {
                  const workflow = workflows.find(w => w.workflowId === execution.workflowId)
                  return (
                    <div key={execution.executionId} className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        execution.status === 'success' ? 'bg-green-500' : 'bg-red-500'
                      }`} />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-text">{workflow?.name || 'Unknown'}</p>
                        <p className="text-xs text-gray-500">
                          {new Date(execution.startTime).toLocaleString()}
                        </p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded ${
                        execution.status === 'success' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {execution.status}
                      </span>
                    </div>
                  )
                })}
                {workflowExecutions.length === 0 && (
                  <p className="text-center text-gray-500 py-8">No execution data available</p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Optimization Suggestions */}
        <div className="mt-8 bg-surface rounded-lg border border-gray-200 shadow-card">
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-text">Optimization Suggestions</h3>
          </div>
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Performance</h4>
                <p className="text-sm text-blue-700">
                  Consider optimizing workflows with execution times over 30 seconds
                </p>
              </div>
              <div className="p-4 bg-yellow-50 rounded-lg">
                <h4 className="font-medium text-yellow-900 mb-2">Reliability</h4>
                <p className="text-sm text-yellow-700">
                  Review failed executions and add error handling steps
                </p>
              </div>
              <div className="p-4 bg-green-50 rounded-lg">
                <h4 className="font-medium text-green-900 mb-2">Efficiency</h4>
                <p className="text-sm text-green-700">
                  Automate frequently manual workflows to save time
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Analytics