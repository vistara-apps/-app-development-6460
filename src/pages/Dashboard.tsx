import React from 'react'
import MetricCard from '../components/MetricCard'
import Card from '../components/Card'
import AgentStatusBadge from '../components/AgentStatusBadge'
import { Bot, Cpu, DollarSign, Activity, TrendingUp } from 'lucide-react'

// Mock data
const metrics = [
  {
    title: 'Active Agents',
    value: 147,
    change: { value: '+12 from last hour', trend: 'up' as const },
    icon: <Bot className="w-6 h-6" />
  },
  {
    title: 'CPU Usage',
    value: '68%',
    change: { value: '-5% from last hour', trend: 'down' as const },
    icon: <Cpu className="w-6 h-6" />
  },
  {
    title: 'Monthly Cost',
    value: '$2,847',
    change: { value: '+15% from last month', trend: 'up' as const },
    icon: <DollarSign className="w-6 h-6" />
  },
  {
    title: 'Tasks Completed',
    value: '12.4K',
    change: { value: '+8% from yesterday', trend: 'up' as const },
    icon: <Activity className="w-6 h-6" />
  }
]

const recentAgents = [
  { name: 'Legal Document Analyzer', status: 'running' as const, industry: 'Legal', tasksCompleted: 156 },
  { name: 'Financial Risk Assessor', status: 'running' as const, industry: 'Finance', tasksCompleted: 89 },
  { name: 'Healthcare Data Processor', status: 'pending' as const, industry: 'Healthcare', tasksCompleted: 0 },
  { name: 'Code Review Bot', status: 'error' as const, industry: 'General', tasksCompleted: 45 },
]

export default function Dashboard() {
  return (
    <div className="space-y-lg">
      <div>
        <h1 className="text-display text-text-primary">Dashboard</h1>
        <p className="text-body text-text-secondary mt-2">
          Monitor your AI agent deployment and performance
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        {metrics.map((metric, index) => (
          <MetricCard
            key={index}
            title={metric.title}
            value={metric.value}
            change={metric.change}
            icon={metric.icon}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {/* Recent Agents */}
        <Card>
          <h3 className="text-heading2 text-text-primary mb-md">Recent Agents</h3>
          <div className="space-y-md">
            {recentAgents.map((agent, index) => (
              <div key={index} className="flex items-center justify-between p-md bg-gray-700 rounded-md">
                <div>
                  <p className="text-body text-text-primary font-medium">{agent.name}</p>
                  <p className="text-caption text-text-secondary">{agent.industry} • {agent.tasksCompleted} tasks</p>
                </div>
                <AgentStatusBadge status={agent.status} />
              </div>
            ))}
          </div>
        </Card>

        {/* Resource Optimization */}
        <Card>
          <h3 className="text-heading2 text-text-primary mb-md">Resource Optimization</h3>
          <div className="space-y-md">
            <div className="flex items-center justify-between">
              <span className="text-body text-text-secondary">Auto-scaling enabled</span>
              <span className="text-accent">Active</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-body text-text-secondary">Idle agent shutdown</span>
              <span className="text-accent">5 min</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-body text-text-secondary">Cost optimization</span>
              <div className="flex items-center text-green-400">
                <TrendingUp className="w-4 h-4 mr-1" />
                <span>15% saved</span>
              </div>
            </div>
            <div className="mt-md">
              <button className="w-full bg-primary hover:bg-blue-600 text-white py-2 px-4 rounded-md transition-colors">
                Optimize Resources
              </button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}