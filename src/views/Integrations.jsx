import React, { useState } from 'react'
import { Plus, Search, Plug, ExternalLink } from 'lucide-react'
import IntegrationCard from '../components/IntegrationCard'
import useAppStore from '../store/useAppStore'

const Integrations = () => {
  const { integrations, addIntegration } = useAppStore()
  const [searchTerm, setSearchTerm] = useState('')

  // Available integrations that can be added
  const availableIntegrations = [
    { name: 'Salesforce', category: 'CRM', description: 'Connect with your Salesforce CRM data' },
    { name: 'Zapier', category: 'Automation', description: 'Access thousands of apps through Zapier' },
    { name: 'Gmail', category: 'Email', description: 'Automate email workflows and processing' },
    { name: 'Microsoft Teams', category: 'Communication', description: 'Send messages and notifications' },
    { name: 'Notion', category: 'Productivity', description: 'Manage content and databases' },
    { name: 'Airtable', category: 'Database', description: 'Connect with your Airtable bases' }
  ]

  const connectedTools = integrations.map(i => i.toolName)
  const unconnectedTools = availableIntegrations.filter(tool => !connectedTools.includes(tool.name))

  const filteredIntegrations = integrations.filter(integration =>
    integration.toolName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const filteredAvailable = unconnectedTools.filter(tool =>
    tool.name.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const handleAddIntegration = (toolName) => {
    const newIntegration = {
      integrationId: `int-${Date.now()}`,
      userId: 'user-1',
      toolName,
      status: 'disconnected',
      apiCredentials: { type: 'oauth', connected: false }
    }
    addIntegration(newIntegration)
  }

  return (
    <div className="flex-1 p-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">Integrations</h1>
          <p className="text-gray-600">Connect your business tools to create powerful automated workflows</p>
        </div>

        {/* Search */}
        <div className="relative mb-8">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search integrations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-md pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>

        {/* Connected Integrations */}
        <div className="mb-12">
          <h2 className="text-xl font-semibold text-text mb-6">Connected Integrations</h2>
          {filteredIntegrations.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredIntegrations.map(integration => (
                <IntegrationCard
                  key={integration.integrationId}
                  integration={integration}
                  variant="connected"
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-surface rounded-lg border border-gray-200">
              <Plug className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">
                {searchTerm ? 'No connected integrations match your search' : 'No integrations connected yet'}
              </p>
            </div>
          )}
        </div>

        {/* Available Integrations */}
        <div>
          <h2 className="text-xl font-semibold text-text mb-6">Available Integrations</h2>
          {filteredAvailable.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAvailable.map(tool => (
                <div key={tool.name} className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card hover:shadow-lg transition-all">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                        <Plug className="w-6 h-6 text-gray-500" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-text">{tool.name}</h3>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {tool.category}
                        </span>
                      </div>
                    </div>
                    <ExternalLink className="w-4 h-4 text-gray-400" />
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4">{tool.description}</p>
                  
                  <button
                    onClick={() => handleAddIntegration(tool.name)}
                    className="w-full px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all"
                  >
                    Connect
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-surface rounded-lg border border-gray-200">
              <Plus className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">
                {searchTerm ? 'No available integrations match your search' : 'All available integrations are already connected'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Integrations