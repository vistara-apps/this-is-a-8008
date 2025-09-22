import React, { useState } from 'react'
import { Brain, Search, Filter, ExternalLink, Zap } from 'lucide-react'
import useAppStore from '../store/useAppStore'

const AIModels = () => {
  const { aiModels } = useAppStore()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProvider, setSelectedProvider] = useState('all')

  const filteredModels = aiModels.filter(model => {
    const matchesSearch = model.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         model.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesProvider = selectedProvider === 'all' || model.provider === selectedProvider
    return matchesSearch && matchesProvider
  })

  const providers = [...new Set(aiModels.map(model => model.provider))]

  const getSchemaDisplay = (schema) => {
    if (typeof schema === 'object') {
      return schema.type || 'object'
    }
    return schema
  }

  return (
    <div className="flex-1 p-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">AI Models</h1>
          <p className="text-gray-600">Explore and use pre-built AI modules for your workflows</p>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search AI models..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>

          {/* Provider Filter */}
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select
              value={selectedProvider}
              onChange={(e) => setSelectedProvider(e.target.value)}
              className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="all">All Providers</option>
              {providers.map(provider => (
                <option key={provider} value={provider}>{provider}</option>
              ))}
            </select>
          </div>
        </div>

        {/* AI Models Grid */}
        {filteredModels.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredModels.map(model => (
              <div key={model.modelId} className="bg-surface rounded-lg border border-gray-200 p-6 shadow-card hover:shadow-lg transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                      <Brain className="w-6 h-6 text-purple-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-text">{model.name}</h3>
                      <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                        {model.provider}
                      </span>
                    </div>
                  </div>
                  <ExternalLink className="w-4 h-4 text-gray-400" />
                </div>

                <p className="text-sm text-gray-600 mb-4">{model.description}</p>

                {/* Schema Information */}
                <div className="space-y-3 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Input Type:</span>
                    <span className="font-medium text-text">{getSchemaDisplay(model.inputSchema)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Output Type:</span>
                    <span className="font-medium text-text">{getSchemaDisplay(model.outputSchema)}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-2">
                  <button className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all">
                    Use in Workflow
                  </button>
                  <button className="px-3 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all">
                    <Zap className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Brain className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-text mb-2">No AI models found</h3>
            <p className="text-gray-600">
              {searchTerm || selectedProvider !== 'all' 
                ? 'Try adjusting your search or filter criteria'
                : 'No AI models available at the moment'
              }
            </p>
          </div>
        )}

        {/* Information Panel */}
        <div className="mt-12 bg-surface rounded-lg border border-gray-200 p-6 shadow-card">
          <h3 className="text-lg font-semibold text-text mb-4">About AI Models</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
            <div>
              <h4 className="font-medium text-text mb-2">Text Processing</h4>
              <p className="text-gray-600">Summarization, sentiment analysis, and content generation models</p>
            </div>
            <div>
              <h4 className="font-medium text-text mb-2">Data Analysis</h4>
              <p className="text-gray-600">Classification, scoring, and pattern recognition capabilities</p>
            </div>
            <div>
              <h4 className="font-medium text-text mb-2">Integration Ready</h4>
              <p className="text-gray-600">Pre-configured models that work seamlessly with your workflows</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIModels