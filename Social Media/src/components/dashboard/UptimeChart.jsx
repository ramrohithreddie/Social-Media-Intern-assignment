import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function UptimeChart() {
  const data = [
    { date: 'Dec 1', uptime: 99.99 },
    { date: 'Dec 5', uptime: 99.98 },
    { date: 'Dec 9', uptime: 99.97 },
    { date: 'Dec 13', uptime: 99.99 },
    { date: 'Dec 17', uptime: 100 },
    { date: 'Dec 21', uptime: 99.99 },
    { date: 'Dec 25', uptime: 99.98 },
    { date: 'Dec 29', uptime: 99.99 },
    { date: 'Jan 1', uptime: 100 },
  ];

  return (
    <Card className="bg-white border-gray-100 shadow-lg">
      <CardHeader className="border-b border-gray-100 pb-4">
        <CardTitle className="text-xl font-bold text-gray-900">
          Uptime — Last 30 Days
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              dataKey="date" 
              stroke="#6B7280"
              style={{ fontSize: '12px', fontWeight: 500 }}
            />
            <YAxis 
              domain={[99.5, 100]}
              stroke="#6B7280"
              style={{ fontSize: '12px', fontWeight: 500 }}
              tickFormatter={(value) => `${value}%`}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: '#0B2B4A',
                border: 'none',
                borderRadius: '8px',
                color: 'white',
                fontWeight: 600
              }}
              formatter={(value) => [`${value}%`, 'Uptime']}
            />
            <Line 
              type="monotone" 
              dataKey="uptime" 
              stroke="#00BFA6" 
              strokeWidth={3}
              dot={{ fill: '#00BFA6', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-gray-600">
          <div className="w-3 h-3 rounded-full bg-teal-500"></div>
          <span className="font-medium">Average uptime: 99.99%</span>
        </div>
      </CardContent>
    </Card>
  );
}