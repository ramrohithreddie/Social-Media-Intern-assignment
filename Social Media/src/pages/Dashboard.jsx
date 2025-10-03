import React from "react";
import { Button } from "@/components/ui/button";
import { ExternalLink, Shield } from "lucide-react";

import StatCard from "../components/dashboard/StatCard";
import UptimeChart from "../components/dashboard/UptimeChart";
import IssuesList from "../components/dashboard/IssuesList";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-teal-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#0B2B4A] to-[#0B2B4A] shadow-lg border-b border-teal-600">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">Qodex.ai</h1>
                <p className="text-teal-200 text-sm font-medium">API Testing & Security Platform</p>
              </div>
            </div>
            <nav className="flex items-center gap-6">
              <span className="text-teal-100 text-sm font-medium hover:text-white cursor-pointer transition-colors">
                Dashboard
              </span>
              <span className="text-teal-200 text-sm font-medium hover:text-white cursor-pointer transition-colors">
                APIs
              </span>
              <span className="text-teal-200 text-sm font-medium hover:text-white cursor-pointer transition-colors">
                Reports
              </span>
              <Button 
                variant="outline" 
                className="bg-teal-500 text-white border-teal-400 hover:bg-teal-400 font-semibold shadow-lg"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                Documentation
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Hero Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <StatCard 
            title="System Uptime"
            value="99.99%"
            subtitle="Last 30 days"
            trend="+0.02%"
            icon="uptime"
            size="large"
          />
          <StatCard 
            title="Last Incident"
            value="Resolved"
            subtitle="2 hours ago"
            icon="incident"
          />
          <StatCard 
            title="Requests/sec"
            value="2.3k"
            subtitle="Current load"
            trend="+15%"
            icon="requests"
          />
        </div>

        {/* Chart */}
        <div className="mb-10">
          <UptimeChart />
        </div>

        {/* Issues List */}
        <div className="mb-10">
          <IssuesList />
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-[#0B2B4A] to-[#0B2B4A] rounded-2xl p-10 shadow-2xl border border-teal-600">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              See How Qodex.ai Helps Teams Avoid These Mistakes
            </h2>
            <p className="text-teal-100 text-lg mb-8 leading-relaxed">
              Get real-time uptime monitoring, automated API testing, and security scanning. 
              Catch issues before they reach production.
            </p>
            <div className="flex items-center justify-center gap-4">
              <Button className="bg-teal-500 hover:bg-teal-400 text-white px-8 py-6 text-lg font-semibold shadow-xl">
                Book a Demo
              </Button>
              <Button variant="outline" className="border-teal-400 text-teal-100 hover:bg-teal-900 px-8 py-6 text-lg font-semibold">
                Try Free for 14 Days
              </Button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-8 mt-10 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-500">
          <p>© 2025 Qodex.ai — AI-Powered API Testing & Security</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-teal-600 cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-teal-600 cursor-pointer transition-colors">Terms</span>
            <span className="hover:text-teal-600 cursor-pointer transition-colors">Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}