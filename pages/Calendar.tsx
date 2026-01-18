
import React from 'react';

const Calendar: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-[60vh] flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-8">活动日历</h1>
      <p className="text-gray-500 text-lg max-w-lg text-center">
        查看全年活动规划，不错过任何一个精彩瞬间。完整的交互式日历组件正在加载中...
      </p>
      <div className="mt-12 w-full max-w-4xl bg-gray-50 rounded-3xl h-96 border-2 border-dashed border-gray-200 flex items-center justify-center text-gray-400">
        日历视图占位符
      </div>
    </div>
  );
};

export default Calendar;
