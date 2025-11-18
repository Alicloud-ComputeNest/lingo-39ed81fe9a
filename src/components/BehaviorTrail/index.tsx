import React from 'react';
import { Calendar, Clock, Eye, MousePointerClick } from 'lucide-react';

interface TrailItem {
  id: number;
  userId: string;
  timestamp: string;
  page: string;
  action: string;
  duration: number;
}

interface BehaviorTrailProps {
  data: TrailItem[];
}

const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
};

const getActionIcon = (action: string) => {
  switch (action) {
    case '浏览':
      return <Eye className="h-4 w-4 text-blue-500" />;
    case '点击':
      return <MousePointerClick className="h-4 w-4 text-green-500" />;
    case '添加商品':
      return <span className="text-yellow-500">🛒</span>;
    case '提交订单':
      return <span className="text-purple-500">📋</span>;
    case '完成支付':
      return <span className="text-green-500">✅</span>;
    default:
      return <Eye className="h-4 w-4 text-gray-500" />;
  }
};

const BehaviorTrail: React.FC<BehaviorTrailProps> = ({ data }) => {
  return (
    <div className="card">
      <div className="px-6 py-5 border-b border-gray-100">
        <h2 className="text-lg font-medium text-gray-900">用户行为轨迹</h2>
        <p className="mt-1 text-sm text-gray-500">追踪用户在网站上的完整行为路径</p>
      </div>
      <div className="p-6">
        <div className="flow-root">
          <ul className="relative border-l border-gray-200 ml-3">
            {data.map((item, index) => (
              <li key={item.id} className="mb-6 ml-6">
                <div className="absolute -left-3 mt-1.5">
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center">
                    {getActionIcon(item.action)}
                  </div>
                </div>
                <div className="p-4 bg-gray-50 rounded-lg shadow-sm">
                  <div className="flex justify-between">
                    <h3 className="text-sm font-semibold text-gray-900">{item.page}</h3>
                    <time className="text-xs font-normal text-gray-500 flex items-center">
                      <Calendar className="mr-1 h-3 w-3" />
                      {formatTime(item.timestamp)}
                    </time>
                  </div>
                  <div className="mt-2 flex justify-between">
                    <span className="inline-flex items-center text-xs text-gray-500">
                      <span className="mr-1">行为:</span>
                      <span className="font-medium">{item.action}</span>
                    </span>
                    <span className="inline-flex items-center text-xs text-gray-500">
                      <Clock className="mr-1 h-3 w-3" />
                      {item.duration}秒
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default BehaviorTrail;