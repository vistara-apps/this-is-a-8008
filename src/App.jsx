import React from 'react'
import AppNavigation from './components/AppNavigation'
import Dashboard from './views/Dashboard'
import Workflows from './views/Workflows'
import Integrations from './views/Integrations'
import AIModels from './views/AIModels'
import Analytics from './views/Analytics'
import Settings from './views/Settings'
import useAppStore from './store/useAppStore'

function App() {
  const { currentView } = useAppStore()

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'workflows':
        return <Workflows />
      case 'integrations':
        return <Integrations />
      case 'ai-models':
        return <AIModels />
      case 'analytics':
        return <Analytics />
      case 'settings':
        return <Settings />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-background flex">
      <AppNavigation />
      {renderCurrentView()}
    </div>
  )
}

export default App