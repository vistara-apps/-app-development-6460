import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { LogOut, User } from 'lucide-react'

export default function Header() {
  const { user, logout } = useAuth()

  return (
    <header className="bg-surface border-b border-gray-700 px-lg py-md">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-heading2 text-text-primary">Welcome back</h2>
          <p className="text-caption text-text-secondary">
            Subscription: <span className="capitalize text-accent">{user?.subscriptionPlan}</span>
          </p>
        </div>
        
        <div className="flex items-center space-x-md">
          <div className="flex items-center space-x-2 text-text-secondary">
            <User className="w-5 h-5" />
            <span className="text-body">{user?.email}</span>
          </div>
          <button
            onClick={logout}
            className="flex items-center space-x-2 px-md py-sm bg-gray-700 hover:bg-gray-600 rounded-md text-text-primary transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  )
}