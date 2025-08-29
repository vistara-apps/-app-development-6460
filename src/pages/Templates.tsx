import React, { useState } from 'react'
import Card from '../components/Card'
import { Download, Star, Filter } from 'lucide-react'
import type { AgentTemplate } from '../types'

// Mock data
const templates: AgentTemplate[] = [
  {
    templateId: '1',
    name: 'Legal Document Analyzer',
    description: 'Analyzes legal documents for key clauses, risks, and compliance issues.',
    industry: 'legal',
    configurationSchema: {
      documentTypes: ['contracts', 'agreements', 'policies'],
      analysisDepth: 'comprehensive'
    },
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    templateId: '2',
    name: 'Financial Risk Assessor',
    description: 'Evaluates financial data to identify potential risks and opportunities.',
    industry: 'finance',
    configurationSchema: {
      riskTypes: ['credit', 'market', 'operational'],
      timeHorizon: '1-year'
    },
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    templateId: '3',
    name: 'Healthcare Data Processor',
    description: 'Processes patient data while maintaining HIPAA compliance.',
    industry: 'healthcare',
    configurationSchema: {
      dataTypes: ['demographics', 'medical_history', 'lab_results'],
      privacyLevel: 'maximum'
    },
    createdAt: '2024-01-01T00:00:00Z'
  },
  {
    templateId: '4',
    name: 'Code Review Assistant',
    description: 'Reviews code for bugs, security issues, and best practices.',
    industry: 'general',
    configurationSchema: {
      languages: ['javascript', 'python', 'java'],
      reviewDepth: 'thorough'
    },
    createdAt: '2024-01-01T00:00:00Z'
  }
]

const industryColors = {
  legal: 'bg-blue-500',
  finance: 'bg-green-500',
  healthcare: 'bg-red-500',
  general: 'bg-gray-500'
}

export default function Templates() {
  const [industryFilter, setIndustryFilter] = useState<string>('all')

  const filteredTemplates = templates.filter(template => 
    industryFilter === 'all' || template.industry === industryFilter
  )

  const handleDeploy = (template: AgentTemplate) => {
    console.log('Deploying template:', template.name)
    // In a real app, this would navigate to a deployment configuration page
  }

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-display text-text-primary">Agent Templates</h1>
          <p className="text-body text-text-secondary mt-2">
            Pre-built AI agent configurations for rapid deployment
          </p>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex items-center space-x-md">
          <Filter className="w-5 h-5 text-text-secondary" />
          <span className="text-body text-text-primary">Filter by industry:</span>
          <select
            value={industryFilter}
            onChange={(e) => setIndustryFilter(e.target.value)}
            className="bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-text-primary focus:outline-none focus:ring-primary focus:border-primary"
          >
            <option value="all">All Industries</option>
            <option value="legal">Legal</option>
            <option value="finance">Finance</option>
            <option value="healthcare">Healthcare</option>
            <option value="general">General</option>
          </select>
        </div>
      </Card>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg">
        {filteredTemplates.map((template) => (
          <Card key={template.templateId} className="h-full flex flex-col">
            <div className="flex items-start justify-between mb-md">
              <div className="flex items-center space-x-2">
                <span className={`inline-block w-3 h-3 rounded-full ${industryColors[template.industry]}`}></span>
                <span className="text-caption text-text-secondary capitalize">{template.industry}</span>
              </div>
              <div className="flex items-center text-yellow-400">
                <Star className="w-4 h-4 fill-current" />
                <span className="text-caption ml-1">4.8</span>
              </div>
            </div>

            <h3 className="text-heading2 text-text-primary mb-2">{template.name}</h3>
            <p className="text-body text-text-secondary mb-md flex-1">{template.description}</p>

            <div className="space-y-2 mb-md">
              <h4 className="text-caption text-text-primary font-medium">Configuration Options:</h4>
              <div className="flex flex-wrap gap-2">
                {Object.keys(template.configurationSchema).map((key) => (
                  <span key={key} className="inline-block bg-gray-700 text-text-secondary text-xs px-2 py-1 rounded">
                    {key}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => handleDeploy(template)}
                className="flex-1 bg-primary hover:bg-blue-600 text-white py-2 px-4 rounded-md transition-colors flex items-center justify-center space-x-2"
              >
                <Download className="w-4 h-4" />
                <span>Deploy</span>
              </button>
              <button className="bg-gray-700 hover:bg-gray-600 text-text-primary py-2 px-4 rounded-md transition-colors">
                Preview
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}