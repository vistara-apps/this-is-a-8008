import React, { useState } from 'react'
import { Brain, Search, Filter, X } from 'lucide-react'
import useAppStore from '../store/useAppStore'

const ModuleSelector = ({ variant = 'sidebar', onSelect, onClose }) => {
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

  const containerClass = variant === 'modal' 
    ? 'fixed inset-0 bg-black/50 flex items-center justify-center z-50'
    : 'w-80 bg-surface border-l border-gray-200 h-full'

  const contentClass = variant === 'modal'
    ? 'bg-surface rounded-lg w-full max-w-2xl max-h-[80vh] overflow-hidden shadow-modal'
    : 'h-full flex flex-col'

  return (
    <div className={containerClass}>
      <div className={contentClass}>
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text">AI Modules</h3>
            {variant === 'modal' && (
              <button
                onClick={onClose}
                className="p-1 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          
          {/* Search */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search AI modules..."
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
              className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              <option value="all">All Providers</option>
              {providers.map(provider => (
                <option key={provider} value={provider}>{provider}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Modules List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {filteredModels.map(model => (
            <div
              key={model.modelId}
              onClick={() => onSelect && onSelect(model)}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-all"
            >
              <div className="flex items-start space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Brain className="w-5 h-5 text-purple-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-text mb-1">{model.name}</h4>
                  <p className="text-sm text-gray-600 mb-2">{model.description}</p>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                      {model.provider}
                    </span>
                    <span className="text-xs text-gray-500">
                      Input: {model.inputSchema.type}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {filteredModels.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <Brain className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p>No AI modules found matching your criteria</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ModuleSelector