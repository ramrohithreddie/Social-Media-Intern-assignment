import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, AlertCircle, Activity } from "lucide-react";

export default function StatCard({ title, value, subtitle, trend, icon, size = "default" }) {
  const icons = {
    uptime: Activity,
    incident: AlertCircle,
    requests: TrendingUp
  };

  const Icon = icons[icon] || Activity;

  return (
    <Card className={`bg-white border-gray-100 shadow-lg hover:shadow-xl transition-shadow duration-300 ${
      size === "large" ? "col-span-2" : ""
    }`}>
      <CardContent className={`${size === "large" ? "p-8" : "p-6"}`}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-teal-400 to-teal-600 rounded-xl flex items-center justify-center shadow-lg">
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">{title}</p>
              <p className={`font-bold text-gray-900 ${size === "large" ? "text-6xl mt-2" : "text-3xl"}`}>
                {value}
              </p>
            </div>
          </div>
        </div>
        {subtitle && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-600 flex items-center gap-2">
              {trend && (
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                  ↑ {trend}
                </span>
              )}
              {subtitle}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}