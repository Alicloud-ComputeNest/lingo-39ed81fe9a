import React from 'react';
import { Users, TrendingUp, Clock, MousePointer } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  value: string;
  change: string;
  icon: React.ReactNode;
  color: string;
}

const SummaryCard: React.FC<SummaryCardProps> = ({ title, value, change, icon, color }) => {
  return (
    <div className="card">
      <div className="p-5">
        <div className="flex items-center">
          <div className={`p-3 rounded-lg ${color}`}>
            {icon}
          </div>
          <div className="ml-4">
            <h3 className="text-sm font-medium text-gray-500">{title}</h3>
            <div className="flex items-baseline">
              <p className="text-2xl font-semibold text-gray-900">{value}</p>
              <p className="ml-2 text-sm font-medium text-green-500">{change}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface SummaryStats {
  totalVisitors: number;
  conversionRate: string;
  avgSessionDuration: string;
  bounceRate: string;
}

interface SummaryCardsProps {
  stats: SummaryStats;
}

const SummaryCards: React.FC<SummaryCardsProps> = ({ stats }) => {
  const cards = [
    {
      title: '总访客数',
      value: stats.totalVisitors.toLocaleString(),
      change: '+12%',
      icon: <Users className="h-6 w-6 text-white" />,
      color: 'bg-blue-500'
    },
    {
      title: '转化率',
      value: stats.conversionRate,
      change: '+3.2%',
      icon: <TrendingUp className="h-6 w-6 text-white" />,
      color: 'bg-green-500'
    },
    {
      title: '平均会话时长',
      value: stats.avgSessionDuration,
      change: '+0.5m',
      icon: <Clock className="h-6 w-6 text-white" />,
      color: 'bg-purple-500'
    },
    {
      title: '跳出率',
      value: stats.bounceRate,
      change: '-2.1%',
      icon: <MousePointer className="h-6 w-6 text-white" />,
      color: 'bg-orange-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <SummaryCard
          key={index}
          title={card.title}
          value={card.value}
          change={card.change}
          icon={card.icon}
          color={card.color}
        />
      ))}
    </div>
  );
};

export default SummaryCards;