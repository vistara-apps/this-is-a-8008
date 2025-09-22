import React from 'react'
import { 
  LayoutDashboard, 
  Workflow, 
  Plug, 
  Brain, 
  BarChart3, 
  Settings, 
  User,
  Sparkles
} from 'lucide-react'
import useAppStore from '../store/useAppStore'

const AppNavigation = () => {
  const { currentView, setCurrentView, user } = useAppStore()

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'workflows', label: 'Workflows', icon: Workflow },
    { id: 'integrations', label: 'Integrations', icon: Plug },
    { id: 'ai-models', label: 'AI Models', icon: Brain },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'settings', label: 'Settings', icon: Settings },
  ]

  return (
    <nav className="w-64 h-screen gradient-dark text-white flex flex-col">
      {/* Logo and Brand */}
      <div className="p-6 border-b border-white/20">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold">WorkflowAI</h1>
            <p className="text-sm text-white/70">Suite</p>
          </div>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                currentView === item.id 
                  ? 'bg-white/20 text-white shadow-lg' 
                  : 'text-white/70 hover:bg-white/10 hover:text-white'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium">{item.label}</span>
            </button>
          )
        })}
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-white/20">
        <div className="flex items-center space-x-3 p-3 rounded-lg bg-white/10">
          <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium">{user.email}</p>
            <p className="text-xs text-white/70">{user.subscriptionTier} Plan</p>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default AppNavigation