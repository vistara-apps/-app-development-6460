import React, { useState } from 'react'
import Card from '../components/Card'
import DataTable from '../components/DataTable'
import AgentStatusBadge from '../components/AgentStatusBadge'
import { Plus, Search, Play, Pause, Settings } from 'lucide-react'
import type { Workflow } from '../types'

// Mock data
const workflows: Workflow[] = [
  {
    workflowId: '1',
    name: 'Legal Discovery Pipeline',
    description: 'Automated legal document discovery and analysis workflow',
    industry: 'Legal',
    status: 'active',
    createdAt: '2024-01-10T00:00:00Z',
    updatedAt: '2024-01-15T12:00:00Z',
    agents: ['1', '2'],
    userId: '1'
  },
  {
    workflowId: '2',
    name: 'Financial Risk Assessment',
    description: 'Comprehensive financial risk analysis and reporting',
    industry: 'Finance',
    status: 'active',
    createdAt: '2024-01-12T00:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
    agents: ['2'],
    userId: '1'
  },
  {
    workflowId: '3',
    name: 'Healthcare Data Processing',
    description: 'HIPAA-compliant patient data analysis workflow',
    industry: 'Healthcare',
    status: 'paused',
    createdAt: '2024-01-14T00:00:00Z',
    updatedAt: '2024-01-15T08:00:00Z',
    agents: ['3'],
    userId: '1'
  }
]

const statusToAgentStatus = {
  active: 'running' as const,
  paused: 'stopped' as const,
  completed: 'stopped' as const,
  error: 'error' as const
}

export default function Workflows() {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredWorkflows = workflows.filter(workflow =>
    workflow.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    workflow.industry.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const columns = [
    { key: 'name', header: 'Name', sortable: true },
    { key: 'industry', header: 'Industry' },
    { key: 'agents', header: 'Agents' },
    { key: 'status', header: 'Status' },
    { key: 'lastUpdated', header: 'Last Updated' },
    { key: 'actions', header: 'Actions' }
  ]

  const tableData = filteredWorkflows.map(workflow => ({
    name: (
      <div>
        <p className="font-medium text-text-primary">{workflow.name}</p>
        <p className="text-caption text-text-secondary">{workflow.description}</p>
      </div>
    ),
    industry: workflow.industry,
    agents: `${workflow.agents.length} agent${workflow.agents.length !== 1 ? 's' : ''}`,
    status: <AgentStatusBadge status={statusToAgentStatus[workflow.status]} />,
    lastUpdated: new Date(workflow.updatedAt).toLocaleDateString(),
    actions: (
      <div className="flex space-x-2">
        {workflow.status === 'active' ? (
          <button className="text-yellow-400 hover:text-yellow-300" title="Pause">
            <Pause className="w-4 h-4" />
          </button>
        ) : (
          <button className="text-green-400 hover:text-green-300" title="Start">
            <Play className="w-4 h-4" />
          </button>
        )}
        <button className="text-text-secondary hover:text-text-primary" title="Settings">
          <Settings className="w-4 h-4" />
        </button>
      </div>
    )
  }))

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display text-text-primary">Workflows</h1>
          <p className="text-body text-text-secondary mt-2">
            Orchestrate multiple agents for complex tasks
          </p>
        </div>
        <button className="flex items-center space-x-2 bg-primary hover:bg-blue-600 text-white px-lg py-sm rounded-md transition-colors">
          <Plus className="w-4 h-4" />
          <span>Create Workflow</span>
        </button>
      </div>

      {/* Search */}
      <Card>
        <div className="relative">
          <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
          <input
            type="text"
            placeholder="Search workflows..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-700 border border-gray-600 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-primary focus:border-primary"
          />
        </div>
      </Card>

      {/* Workflows Table */}
      <Card>
        <DataTable
          columns={columns}
          data={tableData}
          variant="sortable"
        />
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        <Card className="text-center">
          <h3 className="text-heading2 text-text-primary mb-2">Quick Start Templates</h3>
          <p className="text-body text-text-secondary mb-md">
            Use pre-built workflow templates for common industry tasks
          </p>
          <button className="bg-accent hover:bg-green-600 text-white py-2 px-4 rounded-md transition-colors">
            Browse Templates
          </button>
        </Card>

        <Card className="text-center">
          <h3 className="text-heading2 text-text-primary mb-2">Custom Workflows</h3>
          <p className="text-body text-text-secondary mb-md">
            Build custom workflows tailored to your specific needs
          </p>
          <button className="bg-primary hover:bg-blue-600 text-white py-2 px-4 rounded-md transition-colors">
            Create Custom
          </button>
        </Card>

        <Card className="text-center">
          <h3 className="text-heading2 text-text-primary mb-2">Import Workflow</h3>
          <p className="text-body text-text-secondary mb-md">
            Import workflows from YAML configuration files
          </p>
          <button className="bg-gray-700 hover:bg-gray-600 text-text-primary py-2 px-4 rounded-md transition-colors">
            Import YAML
          </button>
        </Card>
      </div>
    </div>
  )
}