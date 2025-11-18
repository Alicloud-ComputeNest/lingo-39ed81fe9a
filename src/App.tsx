import React, { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import SummaryCards from './components/SummaryCards';
import BehaviorTrail from './components/BehaviorTrail';
import ConversionFunnel from './components/ConversionFunnel';
import Heatmap from './components/Heatmap';
import mockData from './mock.json';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Sidebar />
      
      <div className="md:pl-64 flex flex-col flex-1">
        <main className="flex-1 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="py-6">
              <div className="flex flex-wrap items-center justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">数据分析</h1>
                  <p className="mt-1 text-sm text-gray-500">洞察用户行为，优化产品体验</p>
                </div>
                <div className="mt-4 flex md:mt-0 md:ml-4">
                  <button
                    type="button"
                    className="ml-3 inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    导出报告
                  </button>
                </div>
              </div>

              <SummaryCards stats={mockData.summaryStats} />

              <div className="mt-8">
                <div className="border-b border-gray-200">
                  <nav className="-mb-px flex space-x-8">
                    {['dashboard', 'trail', 'funnel', 'heatmap'].map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`tab-button ${
                          activeTab === tab ? 'active' : ''
                        }`}
                      >
                        {tab === 'dashboard' && '概览'}
                        {tab === 'trail' && '行为轨迹'}
                        {tab === 'funnel' && '转化漏斗'}
                        {tab === 'heatmap' && '热力图'}
                      </button>
                    ))}
                  </nav>
                </div>
              </div>

              <div className="mt-6 space-y-6">
                {(activeTab === 'dashboard' || activeTab === 'trail') && (
                  <BehaviorTrail data={mockData.behaviorTrail} />
                )}

                {(activeTab === 'dashboard' || activeTab === 'funnel') && (
                  <ConversionFunnel data={mockData.conversionFunnel} />
                )}

                {(activeTab === 'dashboard' || activeTab === 'heatmap') && (
                  <Heatmap data={mockData.heatmapData} />
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;