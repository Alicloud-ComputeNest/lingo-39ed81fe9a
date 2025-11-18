import React from 'react';

interface HeatPoint {
  x: number;
  y: number;
  value: number;
}

interface HeatmapProps {
  data: HeatPoint[];
}

const Heatmap: React.FC<HeatmapProps> = ({ data }) => {
  // 创建一个模拟的网页布局作为背景
  const renderWebPageLayout = () => {
    return (
      <div className="absolute inset-0 bg-gray-50 border border-gray-200 rounded-lg">
        {/* 头部导航 */}
        <div className="h-12 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-t-lg"></div>
        
        {/* 搜索栏 */}
        <div className="mx-4 mt-3 h-8 bg-gray-200 rounded"></div>
        
        {/* 内容区域 */}
        <div className="p-4">
          <div className="grid grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 bg-white border border-gray-200 rounded shadow-sm"></div>
            ))}
          </div>
          
          {/* 文章内容 */}
          <div className="mt-4 bg-white border border-gray-200 rounded p-4">
            <div className="h-4 bg-gray-200 rounded mb-2"></div>
            <div className="h-4 bg-gray-200 rounded mb-2 w-5/6"></div>
            <div className="h-4 bg-gray-200 rounded mb-2 w-4/6"></div>
            <div className="h-4 bg-gray-200 rounded w-3/6"></div>
          </div>
        </div>
      </div>
    );
  };

  // 渲染热力点
  const renderHeatPoints = () => {
    return data.map((point, index) => {
      // 根据值确定颜色深浅
      const intensity = Math.min(point.value / 100, 1);
      const size = 20 + (point.value / 10);
      
      return (
        <div
          key={index}
          className="absolute rounded-full animate-pulse"
          style={{
            left: `${point.x}px`,
            top: `${point.y}px`,
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: `rgba(239, 68, 68, ${intensity})`,
            boxShadow: `0 0 ${size/2}px rgba(239, 68, 68, ${intensity * 0.7})`,
            transform: 'translate(-50%, -50%)',
            zIndex: 10
          }}
        ></div>
      );
    });
  };

  return (
    <div className="card">
      <div className="px-6 py-5 border-b border-gray-100">
        <h2 className="text-lg font-medium text-gray-900">用户点击热力图</h2>
        <p className="mt-1 text-sm text-gray-500">可视化用户在页面上的点击热点区域</p>
      </div>
      <div className="p-6">
        <div className="relative h-96 bg-gray-100 rounded-lg overflow-hidden border border-gray-200">
          {renderWebPageLayout()}
          {renderHeatPoints()}
        </div>
        
        <div className="mt-4 flex justify-center">
          <div className="flex items-center">
            <span className="text-sm text-gray-600 mr-2">低热度</span>
            <div className="w-32 h-4 bg-gradient-to-r from-red-100 via-red-300 to-red-500 rounded-full"></div>
            <span className="text-sm text-gray-600 ml-2">高热度</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Heatmap;