import { create } from 'zustand'

const useAppStore = create((set, get) => ({
  // User state
  user: {
    userId: 'user-1',
    email: 'demo@workflowai.com',
    subscriptionTier: 'Pro',
    createdAt: new Date().toISOString(),
  },

  // Current view
  currentView: 'dashboard',
  setCurrentView: (view) => set({ currentView: view }),

  // Workflows
  workflows: [
    {
      workflowId: 'wf-1',
      userId: 'user-1',
      name: 'Lead Scoring Automation',
      description: 'Automatically score new leads from HubSpot using AI sentiment analysis',
      status: 'active',
      createdAt: '2024-01-15T10:00:00Z',
      updatedAt: '2024-01-15T10:00:00Z',
      config: {
        trigger: { type: 'hubspot', event: 'new_contact' },
        actions: [
          { type: 'ai_sentiment', model: 'openai-gpt-4' },
          { type: 'update_contact', field: 'lead_score' }
        ]
      }
    },
    {
      workflowId: 'wf-2',
      userId: 'user-1',
      name: 'Content Summarization',
      description: 'Summarize new articles and send to Slack channel',
      status: 'paused',
      createdAt: '2024-01-10T09:00:00Z',
      updatedAt: '2024-01-12T14:00:00Z',
      config: {
        trigger: { type: 'google_sheets', event: 'new_row' },
        actions: [
          { type: 'ai_summarize', model: 'openai-gpt-4' },
          { type: 'slack_message', channel: '#content' }
        ]
      }
    }
  ],

  addWorkflow: (workflow) => set((state) => ({
    workflows: [...state.workflows, workflow]
  })),

  updateWorkflow: (workflowId, updates) => set((state) => ({
    workflows: state.workflows.map(wf => 
      wf.workflowId === workflowId ? { ...wf, ...updates } : wf
    )
  })),

  // Integrations
  integrations: [
    {
      integrationId: 'int-1',
      userId: 'user-1',
      toolName: 'HubSpot',
      status: 'connected',
      apiCredentials: { type: 'oauth', connected: true }
    },
    {
      integrationId: 'int-2',
      userId: 'user-1',
      toolName: 'Google Sheets',
      status: 'connected',
      apiCredentials: { type: 'oauth', connected: true }
    },
    {
      integrationId: 'int-3',
      userId: 'user-1',
      toolName: 'Slack',
      status: 'disconnected',
      apiCredentials: { type: 'oauth', connected: false }
    }
  ],

  addIntegration: (integration) => set((state) => ({
    integrations: [...state.integrations, integration]
  })),

  updateIntegration: (integrationId, updates) => set((state) => ({
    integrations: state.integrations.map(int => 
      int.integrationId === integrationId ? { ...int, ...updates } : int
    )
  })),

  // AI Models
  aiModels: [
    {
      modelId: 'model-1',
      name: 'Text Summarization',
      provider: 'OpenAI',
      description: 'Summarize long text content into concise summaries',
      inputSchema: { type: 'text', required: true },
      outputSchema: { type: 'text', maxLength: 500 }
    },
    {
      modelId: 'model-2',
      name: 'Sentiment Analysis',
      provider: 'OpenAI',
      description: 'Analyze the sentiment of text content',
      inputSchema: { type: 'text', required: true },
      outputSchema: { type: 'object', properties: ['sentiment', 'confidence'] }
    },
    {
      modelId: 'model-3',
      name: 'Lead Scoring',
      provider: 'OpenAI',
      description: 'Score leads based on various data points',
      inputSchema: { type: 'object', required: ['contact_data'] },
      outputSchema: { type: 'number', min: 0, max: 100 }
    }
  ],

  // Workflow executions
  workflowExecutions: [
    {
      executionId: 'exec-1',
      workflowId: 'wf-1',
      startTime: '2024-01-15T14:30:00Z',
      endTime: '2024-01-15T14:30:15Z',
      status: 'success',
      logs: ['Triggered by new HubSpot contact', 'AI sentiment analysis completed', 'Contact updated successfully']
    },
    {
      executionId: 'exec-2',
      workflowId: 'wf-2',
      startTime: '2024-01-15T13:15:00Z',
      endTime: '2024-01-15T13:15:45Z',
      status: 'failed',
      logs: ['Triggered by new row in Google Sheets', 'AI summarization completed', 'Failed to send Slack message: Channel not found']
    }
  ]
}))

export default useAppStore