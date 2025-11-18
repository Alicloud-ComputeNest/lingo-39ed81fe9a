import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface FunnelStep {
  step: number;
  name: string;
  value: number;
  conversionRate: string;
}

interface ConversionFunnelProps {
  data: FunnelStep[];
}

const COLORS = ['#3b82f6', '#60a5fa', '#93c5fd', '#bfdbfe', '#dbeafe'];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 border border-gray-200 shadow-lg rounded-md">
        <p className="font-medium text-gray-900">{payload[0].payload.name}</p>
        <p className="text-sm text-gray-500">用户数: {payload[0].value.toLocaleString()}</p>
        <p className="text-sm text-gray-500">转化率: {payload[0].payload.conversionRate}</p>
      </div>
    );
  }
  return null;
};

const ConversionFunnel: React.FC<ConversionFunnelProps> = ({ data }) => {
  return (
    <div className="card">
      <div className="px-6 py-5 border-b border-gray-100">
        <h2 className="text-lg font-medium text-gray-900">转化漏斗分析</h2>
        <p className="mt-1 text-sm text-gray-500">展示用户从访问到最终转化的全过程</p>
      </div>
      <div className="p-6">
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              layout="vertical"
              data={data}
              margin={{ top: 20, right: 30, left: 100, bottom: 5 }}
            >
              <CartesianGrid horizontal={true} vertical={false} strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis 
                dataKey="name" 
                type="category" 
                axisLine={false} 
                tickLine={false} 
                width={90}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" barSize={30}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-5">
          {data.map((step, index) => (
            <div key={step.step} className="text-center">
              <div className="text-lg font-semibold text-gray-900">{step.value.toLocaleString()}</div>
              <div className="text-sm text-gray-500 mt-1">{step.name}</div>
              <div className="text-xs text-blue-500 mt-1">{step.conversionRate}</div>
              {index < data.length - 1 && (
                <div className="mt-2 text-xs text-gray-400">↓</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ConversionFunnel;