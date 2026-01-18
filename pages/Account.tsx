
import React from 'react';

const Account: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-[60vh]">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-3xl p-12 shadow-sm border border-gray-100 flex flex-col items-center">
          <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white shadow-lg mb-8">
            <img src="https://picsum.photos/id/64/400/400" alt="Avatar" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">未登录用户</h2>
          <p className="text-gray-500 mb-12">请登录以管理您的活动预约和会员特权</p>
          
          <div className="w-full space-y-4">
            <button className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all">
              登录账户
            </button>
            <button className="w-full py-4 bg-transparent border-2 border-gray-200 text-gray-900 font-bold rounded-xl hover:border-indigo-600 transition-all">
              注册成为新成员
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Account;
