import React, { useState } from 'react'
import Card from '../components/Card'
import DataTable from '../components/DataTable'
import AgentStatusBadge from '../components/AgentStatusBadge'
import { Plus, Search, Filter } from 'lucide-react'
import type { Agent } from '../types'

// Mock data
const agents: Agent[] = [
  {
    agentId: '1',
    name: 'Legal Document Analyzer',
    type: 'Document Processing',
    industryTemplate: 'legal',
    status: 'running',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T14:30:00Z',
    configuration: {},
    performanceMetrics: {
      cpuUsage: 45,
      memoryUsage: 2.1,
      tasksCompleted: 156,
      errorRate: 0.02
    }
  },
  {
    agentId: '2',
    name: 'Financial Risk Assessor',
    type: 'Risk Analysis',
    industryTemplate: 'finance',
    status: 'running',
    createdAt: '2024-01-14T09:00:00Z',
    updatedAt: '2024-01-15T13:45:00Z',
    configuration: {},
    performanceMetrics: {
      cpuUsage: 32,
      memoryUsage: 1.8,
      tasksCompleted: 89,
      errorRate: 0.01
    }
  },
  {
    agentId: '3',
    name: 'Healthcare Data Processor',
    type: 'Data Processing',
    industryTemplate: 'healthcare',
    status: 'pending',
    createdAt: '2024-01-15T15:00:00Z',
    updatedAt: '2024-01-15T15:00:00Z',
    configuration: {},
    performanceMetrics: {
      cpuUsage: 0,
      memoryUsage: 0,
      tasksCompleted: 0,
      errorRate: 0
    }
  }
]

export default function Agents() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')

  const filteredAgents = agents.filter(agent => {
    const matchesSearch = agent.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || agent.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const columns = [
    { key: 'name', header: 'Name', sortable: true },
    { key: 'type', header: 'Type' },
    { key: 'industry', header: 'Industry' },
    { key: 'status', header: 'Status' },
    { key: 'cpuUsage', header: 'CPU %' },
    { key: 'memoryUsage', header: 'Memory (GB)' },
    { key: 'tasksCompleted', header: 'Tasks' },
    { key: 'actions', header: 'Actions' }
  ]

  const tableData = filteredAgents.map(agent => ({
    name: agent.name,
    type: agent.type,
    industry: agent.industryTemplate || 'General',
    status: <AgentStatusBadge status={agent.status} />,
    cpuUsage: `${agent.performanceMetrics.cpuUsage}%`,
    memoryUsage: agent.performanceMetrics.memoryUsage,
    tasksCompleted: agent.performanceMetrics.tasksCompleted,
    actions: (
      <div className="flex space-x-2">
        <button className="text-primary hover:text-blue-300 text-sm">Edit</button>
        <button className="text-red-400 hover:text-red-300 text-sm">Stop</button>
      </div>
    )
  }))

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display text-text-primary">Agents</h1>
          <p className="text-body text-text-secondary mt-2">
            Manage and monitor your AI agent fleet
          </p>
        </div>
        <button className="flex items-center space-x-2 bg-primary hover:bg-blue-600 text-white px-lg py-sm rounded-md transition-colors">
          <Plus className="w-4 h-4" />
          <span>Deploy Agent</span>
        </button>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-md">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
            <input
              type="text"
              placeholder="Search agents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-primary focus:border-primary"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-text-secondary" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-text-primary focus:outline-none focus:ring-primary focus:border-primary"
            >
              <option value="all">All Status</option>
              <option value="running">Running</option>
              <option value="stopped">Stopped</option>
              <option value="pending">Pending</option>
              <option value="error">Error</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Agents Table */}
      <Card>
        <DataTable
          columns={columns}
          data={tableData}
          variant="sortable"
        />
      </Card>
    </div>
  )
}