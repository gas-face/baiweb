
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 min-h-[60vh]">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div>
          <h1 className="text-4xl font-bold mb-8 text-gray-900">联系我们</h1>
          <p className="text-gray-600 mb-12">
            有问题？或者想与我们合作？请填写右侧表单，我们的团队会在 24 小时内回复您。
          </p>
          <div className="space-y-8">
            <div className="flex items-start">
               <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mr-4">
                 <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
               </div>
               <div>
                 <h4 className="font-bold">邮件</h4>
                 <p className="text-gray-500">hello@thomeclub.org</p>
               </div>
            </div>
            {/* Add more contact methods as needed */}
          </div>
        </div>
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100">
           <form className="space-y-6">
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">姓名</label>
               <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-0 transition-all" />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">电子邮箱</label>
               <input type="email" className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-0 transition-all" />
             </div>
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">留言内容</label>
               <textarea rows={4} className="w-full px-4 py-3 rounded-xl bg-gray-50 border-transparent focus:border-indigo-500 focus:bg-white focus:ring-0 transition-all"></textarea>
             </div>
             <button className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all transform hover:-translate-y-1">
               发送消息
             </button>
           </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
