import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle, Shield, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function IssuesList() {
  const issues = [
    {
      icon: Shield,
      title: "Authentication Errors",
      description: "JWT token expiration causing 401 responses",
      severity: "high",
      count: "12 incidents",
      color: "bg-red-100 text-red-800"
    },
    {
      icon: Zap,
      title: "Rate Limit Spikes",
      description: "Unexpected traffic bursts from mobile clients",
      severity: "medium",
      count: "8 incidents",
      color: "bg-amber-100 text-amber-800"
    },
    {
      icon: AlertTriangle,
      title: "Schema Mismatch",
      description: "API response format changed without version update",
      severity: "medium",
      count: "5 incidents",
      color: "bg-orange-100 text-orange-800"
    }
  ];

  return (
    <Card className="bg-white border-gray-100 shadow-lg">
      <CardHeader className="border-b border-gray-100 pb-4">
        <CardTitle className="text-xl font-bold text-gray-900">
          Top 3 API Issues — This Month
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6 space-y-4">
        {issues.map((issue, index) => (
          <div 
            key={index}
            className="p-5 rounded-xl border border-gray-100 hover:border-teal-200 hover:shadow-md transition-all duration-200 bg-gradient-to-r from-white to-gray-50"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                <issue.icon className="w-6 h-6 text-gray-700" />
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-semibold text-gray-900 text-lg">{issue.title}</h4>
                  <Badge className={`${issue.color} border-0 font-semibold`}>
                    {issue.count}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{issue.description}</p>
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}