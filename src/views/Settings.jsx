import React, { useState } from 'react'
import { User, Bell, Shield, CreditCard, Key, Save } from 'lucide-react'
import useAppStore from '../store/useAppStore'

const Settings = () => {
  const { user } = useAppStore()
  const [activeTab, setActiveTab] = useState('profile')
  const [formData, setFormData] = useState({
    email: user.email,
    notifications: {
      workflowFailures: true,
      weeklyReports: true,
      newFeatures: false
    },
    privacy: {
      dataSharing: false,
      analytics: true
    }
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'billing', label: 'Billing', icon: CreditCard },
    { id: 'api', label: 'API Keys', icon: Key }
  ]

  const handleSave = () => {
    // In a real app, this would save to backend
    console.log('Saving settings:', formData)
    alert('Settings saved successfully!')
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case 'profile':
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-text mb-2">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text mb-2">Subscription Plan</label>
              <div className="p-4 bg-primary/10 rounded-lg">
                <p className="font-medium text-primary">{user.subscriptionTier} Plan</p>
                <p className="text-sm text-gray-600">Active since {new Date(user.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        )

      case 'notifications':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-text">Email Notifications</h3>
            <div className="space-y-4">
              {Object.entries(formData.notifications).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-text capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                    <p className="text-sm text-gray-600">
                      {key === 'workflowFailures' && 'Get notified when workflows fail'}
                      {key === 'weeklyReports' && 'Receive weekly performance summaries'}
                      {key === 'newFeatures' && 'Learn about new platform features'}
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) => setFormData({
                        ...formData,
                        notifications: { ...formData.notifications, [key]: e.target.checked }
                      })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )

      case 'privacy':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-text">Privacy Settings</h3>
            <div className="space-y-4">
              {Object.entries(formData.privacy).map(([key, value]) => (
                <div key={key} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-text capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                    <p className="text-sm text-gray-600">
                      {key === 'dataSharing' && 'Allow sharing anonymized data for platform improvements'}
                      {key === 'analytics' && 'Enable usage analytics to help improve your experience'}
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={value}
                      onChange={(e) => setFormData({
                        ...formData,
                        privacy: { ...formData.privacy, [key]: e.target.checked }
                      })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>
        )

      case 'billing':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-text">Billing Information</h3>
            <div className="p-6 border border-gray-200 rounded-lg">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="font-medium text-text">{user.subscriptionTier} Plan</h4>
                  <p className="text-sm text-gray-600">
                    {user.subscriptionTier === 'Pro' ? '$199/month' : 'Custom pricing'}
                  </p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm">Active</span>
              </div>
              <div className="space-y-2 text-sm">
                <p className="text-gray-600">Next billing date: January 15, 2024</p>
                <p className="text-gray-600">Payment method: •••• •••• •••• 4242</p>
              </div>
              <div className="mt-4 flex space-x-3">
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-all">
                  Update Payment Method
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-all">
                  View Invoices
                </button>
              </div>
            </div>
          </div>
        )

      case 'api':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium text-text">API Keys</h3>
            <div className="p-6 border border-gray-200 rounded-lg">
              <div className="mb-4">
                <h4 className="font-medium text-text mb-2">Production API Key</h4>
                <div className="flex items-center space-x-3">
                  <code className="flex-1 p-3 bg-gray-50 rounded text-sm font-mono">
                    wf_prod_••••••••••••••••••••••••••••••••
                  </code>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-all">
                    Regenerate
                  </button>
                </div>
              </div>
              <div className="mb-4">
                <h4 className="font-medium text-text mb-2">Test API Key</h4>
                <div className="flex items-center space-x-3">
                  <code className="flex-1 p-3 bg-gray-50 rounded text-sm font-mono">
                    wf_test_••••••••••••••••••••••••••••••••
                  </code>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg text-sm hover:bg-gray-50 transition-all">
                    Regenerate
                  </button>
                </div>
              </div>
              <div className="text-sm text-gray-600">
                <p className="mb-2">Keep your API keys secure and never share them publicly.</p>
                <p>For API documentation, visit our <a href="#" className="text-primary hover:underline">developer docs</a>.</p>
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="flex-1 p-8 bg-background">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">Settings</h1>
          <p className="text-gray-600">Manage your account and workflow preferences</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="space-y-2">
              {tabs.map(tab => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all ${
                      activeTab === tab.id 
                        ? 'bg-primary text-white' 
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{tab.label}</span>
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="bg-surface rounded-lg border border-gray-200 shadow-card">
              <div className="p-6">
                {renderTabContent()}
              </div>
              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 rounded-b-lg">
                <button
                  onClick={handleSave}
                  className="flex items-center space-x-2 px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-all"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Changes</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Settings