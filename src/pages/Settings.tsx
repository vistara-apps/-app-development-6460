import React, { useState } from 'react'
import Card from '../components/Card'
import { Save, CreditCard, Shield, Bell, Database } from 'lucide-react'

export default function Settings() {
  const [notifications, setNotifications] = useState({
    agentStatus: true,
    costAlerts: true,
    securityAlerts: true,
    weeklyReports: false
  })

  const [autoScaling, setAutoScaling] = useState({
    enabled: true,
    maxAgents: 1000,
    cpuThreshold: 80,
    memoryThreshold: 85
  })

  const handleNotificationChange = (key: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [key]: value }))
  }

  const handleAutoScalingChange = (key: string, value: boolean | number) => {
    setAutoScaling(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="space-y-lg">
      <div>
        <h1 className="text-display text-text-primary">Settings</h1>
        <p className="text-body text-text-secondary mt-2">
          Configure your ParallelAI Forge preferences and integrations
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        {/* Account & Billing */}
        <Card>
          <div className="flex items-center space-x-2 mb-md">
            <CreditCard className="w-5 h-5 text-primary" />
            <h3 className="text-heading2 text-text-primary">Account & Billing</h3>
          </div>
          
          <div className="space-y-md">
            <div>
              <label className="block text-body text-text-primary mb-2">Subscription Plan</label>
              <div className="flex items-center justify-between p-3 bg-gray-700 rounded-md">
                <span className="text-text-primary">Pro Plan</span>
                <span className="text-accent font-medium">$299/month</span>
              </div>
            </div>
            
            <div>
              <label className="block text-body text-text-primary mb-2">Usage Limits</label>
              <div className="space-y-2 text-caption text-text-secondary">
                <div className="flex justify-between">
                  <span>Agents</span>
                  <span>147 / 500</span>
                </div>
                <div className="flex justify-between">
                  <span>Monthly Tasks</span>
                  <span>12.4K / 50K</span>
                </div>
                <div className="flex justify-between">
                  <span>Storage</span>
                  <span>2.3 GB / 100 GB</span>
                </div>
              </div>
            </div>
            
            <button className="w-full bg-primary hover:bg-blue-600 text-white py-2 px-4 rounded-md transition-colors">
              Manage Billing
            </button>
          </div>
        </Card>

        {/* Notifications */}
        <Card>
          <div className="flex items-center space-x-2 mb-md">
            <Bell className="w-5 h-5 text-primary" />
            <h3 className="text-heading2 text-text-primary">Notifications</h3>
          </div>
          
          <div className="space-y-md">
            {Object.entries(notifications).map(([key, value]) => (
              <div key={key} className="flex items-center justify-between">
                <span className="text-body text-text-primary capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) => handleNotificationChange(key, e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            ))}
          </div>
        </Card>

        {/* Auto-scaling Configuration */}
        <Card>
          <div className="flex items-center space-x-2 mb-md">
            <Database className="w-5 h-5 text-primary" />
            <h3 className="text-heading2 text-text-primary">Auto-scaling</h3>
          </div>
          
          <div className="space-y-md">
            <div className="flex items-center justify-between">
              <span className="text-body text-text-primary">Enable Auto-scaling</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoScaling.enabled}
                  onChange={(e) => handleAutoScalingChange('enabled', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            
            {autoScaling.enabled && (
              <>
                <div>
                  <label className="block text-body text-text-primary mb-2">
                    Max Agents: {autoScaling.maxAgents}
                  </label>
                  <input
                    type="range"
                    min="100"
                    max="5000"
                    step="100"
                    value={autoScaling.maxAgents}
                    onChange={(e) => handleAutoScalingChange('maxAgents', parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-body text-text-primary mb-2">
                    CPU Threshold: {autoScaling.cpuThreshold}%
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="95"
                    step="5"
                    value={autoScaling.cpuThreshold}
                    onChange={(e) => handleAutoScalingChange('cpuThreshold', parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-body text-text-primary mb-2">
                    Memory Threshold: {autoScaling.memoryThreshold}%
                  </label>
                  <input
                    type="range"
                    min="50"
                    max="95"
                    step="5"
                    value={autoScaling.memoryThreshold}
                    onChange={(e) => handleAutoScalingChange('memoryThreshold', parseInt(e.target.value))}
                    className="w-full"
                  />
                </div>
              </>
            )}
          </div>
        </Card>

        {/* Security */}
        <Card>
          <div className="flex items-center space-x-2 mb-md">
            <Shield className="w-5 h-5 text-primary" />
            <h3 className="text-heading2 text-text-primary">Security</h3>
          </div>
          
          <div className="space-y-md">
            <div>
              <label className="block text-body text-text-primary mb-2">API Keys</label>
              <div className="space-y-2">
                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-md">
                  <span className="text-text-secondary">OpenAI API Key</span>
                  <span className="text-accent">Connected</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-md">
                  <span className="text-text-secondary">Supabase Key</span>
                  <span className="text-accent">Connected</span>
                </div>
              </div>
            </div>
            
            <div>
              <label className="block text-body text-text-primary mb-2">Two-Factor Authentication</label>
              <button className="w-full bg-accent hover:bg-green-600 text-white py-2 px-4 rounded-md transition-colors">
                Enable 2FA
              </button>
            </div>
          </div>
        </Card>
      </div>

      {/* Save Settings */}
      <div className="flex justify-end">
        <button className="flex items-center space-x-2 bg-primary hover:bg-blue-600 text-white px-lg py-sm rounded-md transition-colors">
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </div>
    </div>
  )
}