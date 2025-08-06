"use client"

import { useState } from "react"

interface SidebarProps {
  className?: string
}

export function Sidebar({ className = "" }: SidebarProps) {
  const [isUpgradeHovered, setIsUpgradeHovered] = useState(false)

  return (
    <div className={`w-80 bg-sidebar-bg border-r border-border-color flex flex-col h-full ${className}`}>
      {/* Logo */}
      <div className="p-6 border-b border-border-color">
        <h1 className="text-2xl font-semibold text-foreground">Claude</h1>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-4 space-y-6">
        {/* New Chat */}
        <button className="w-full text-left text-foreground hover:opacity-80 transition-opacity">
          <span className="text-sm">New chat</span>
        </button>

        {/* Chats - Large Icon Layout */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full border-2 border-text-muted flex items-center justify-center">
            <svg className="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <span className="text-sm font-medium text-foreground">Chats</span>
        </div>

        {/* Projects - Large Icon Layout */}
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-lg border-2 border-text-muted flex items-center justify-center">
            <svg className="w-8 h-8 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z" />
            </svg>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">Projects</span>
            <button 
              className={`px-2 py-1 rounded text-xs font-medium transition-colors ${
                isUpgradeHovered 
                  ? 'bg-accent-blue text-white' 
                  : 'text-accent-blue hover:bg-accent-blue hover:text-white'
              }`}
              onMouseEnter={() => setIsUpgradeHovered(true)}
              onMouseLeave={() => setIsUpgradeHovered(false)}
            >
              Upgrade
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Icon */}
      <div className="p-4">
        <div className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center">
          <span className="text-white text-sm font-medium">N</span>
        </div>
      </div>
    </div>
  )
} 