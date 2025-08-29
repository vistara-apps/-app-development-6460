export interface Agent {
  agentId: string
  name: string
  type: string
  industryTemplate?: string
  status: 'running' | 'stopped' | 'error' | 'pending'
  createdAt: string
  updatedAt: string
  configuration: Record<string, any>
  performanceMetrics: {
    cpuUsage: number
    memoryUsage: number
    tasksCompleted: number
    errorRate: number
  }
}

export interface Workflow {
  workflowId: string
  name: string
  description: string
  industry: string
  status: 'active' | 'paused' | 'completed' | 'error'
  createdAt: string
  updatedAt: string
  agents: string[]
  userId: string
}

export interface AgentTemplate {
  templateId: string
  name: string
  description: string
  industry: 'legal' | 'finance' | 'healthcare' | 'general'
  configurationSchema: Record<string, any>
  createdAt: string
}

export interface User {
  userId: string
  email: string
  subscriptionPlan: 'basic' | 'pro' | 'enterprise'
  createdAt: string
  updatedAt: string
}