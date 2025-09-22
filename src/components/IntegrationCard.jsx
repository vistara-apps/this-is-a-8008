import React from 'react'
import { Plug, CheckCircle, AlertCircle, Settings } from 'lucide-react'
import useAppStore from '../store/useAppStore'

const IntegrationCard = ({ integration, variant = 'default' }) => {
  const { updateIntegration } = useAppStore()

  const handleToggleConnection = () => {
    const newStatus = integration.status === 'connected' ? 'disconnected' : 'connected'
    updateIntegration(integration.integrationId, { 
      status: newStatus,
      apiCredentials: { ...integration.apiCredentials, connected: newStatus === 'connected' }
    })
  }

  const getIntegrationIcon = (toolName) => {
    // In a real app, you'd have specific icons for each tool
    return <Plug className="w-6 h-6" />
  }

  return (
    <div className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card hover:shadow-lg transition-all">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-3">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
            integration.status === 'connected' ? 'bg-accent text-white' : 'bg-gray-100 text-gray-500'
          }`}>
            {getIntegrationIcon(integration.toolName)}
          </div>
          <div>
            <h3 className="font-semibold text-text">{integration.toolName}</h3>
            <div className="flex items-center space-x-2 mt-1">
              {integration.status === 'connected' ? (
                <>
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span className="text-sm text-green-600">Connected</span>
                </>
              ) : (
                <>
                  <AlertCircle className="w-4 h-4 text-red-500" />
                  <span className="text-sm text-red-600">Disconnected</span>
                </>
              )}
            </div>
          </div>
        </div>
        
        <div className="flex space-x-2">
          <button
            onClick={handleToggleConnection}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              integration.status === 'connected'
                ? 'bg-red-100 text-red-700 hover:bg-red-200'
                : 'bg-primary text-white hover:bg-primary/90'
            }`}
          >
            {integration.status === 'connected' ? 'Disconnect' : 'Connect'}
          </button>
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-all">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default IntegrationCard