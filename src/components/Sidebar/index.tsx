import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  MapPin, 
  Users, 
  Settings, 
  Home,
  PieChart,
  Activity
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: Home, label: '仪表板', active: true },
    { icon: BarChart3, label: '行为轨迹' },
    { icon: TrendingUp, label: '转化漏斗' },
    { icon: MapPin, label: '热力图' },
    { icon: Users, label: '用户画像' },
    { icon: PieChart, label: '数据分析' },
    { icon: Activity, label: '实时监控' },
    { icon: Settings, label: '系统设置' },
  ];

  return (
    <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
      <div className="flex flex-col flex-grow border-r border-gray-200 bg-white pt-5">
        <div className="flex flex-col flex-grow mt-5">
          <nav className="flex-1 px-2 space-y-1">
            {menuItems.map((item, index) => (
              <a
                key={index}
                href="#"
                className={`${
                  item.active
                    ? 'bg-blue-50 text-blue-700 group flex items-center px-2 py-2 text-sm font-medium rounded-md'
                    : 'text-gray-600 hover:bg-gray-50 group flex items-center px-2 py-2 text-sm font-medium rounded-md'
                }`}
              >
                <item.icon
                  className={`${
                    item.active ? 'text-blue-500' : 'text-gray-400 group-hover:text-gray-500'
                  } mr-3 flex-shrink-0 h-5 w-5`}
                />
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;