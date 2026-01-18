
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="text-2xl font-bold text-indigo-600 mb-6">THOME CLUB</div>
            <p className="text-gray-500 max-w-sm mb-8">
              服务于跨文化青年的交流社区。在这里，每一次相遇都有意义，每一个活动都是一段新故事的开始。
            </p>
            <div className="flex space-x-4">
              {['WeChat', 'Instagram', 'LinkedIn', 'YouTube'].map(social => (
                <a key={social} href="#" className="text-gray-400 hover:text-indigo-600 transition-colors text-sm font-medium">
                  {social}
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h5 className="text-gray-900 font-bold mb-6">导航</h5>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li><a href="#" className="hover:text-indigo-600">活动日历</a></li>
              <li><a href="#" className="hover:text-indigo-600">往期回顾</a></li>
              <li><a href="#" className="hover:text-indigo-600">加入我们</a></li>
              <li><a href="#" className="hover:text-indigo-600">常见问题</a></li>
            </ul>
          </div>
          
          <div>
            <h5 className="text-gray-900 font-bold mb-6">联系我们</h5>
            <ul className="space-y-4 text-gray-500 text-sm">
              <li className="flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                contact@thomeclub.com
              </li>
              <li className="flex items-center">
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path></svg>
                New York, NY 10001
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-100 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>© 2024 THOME CLUB. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6">
            <a href="#" className="hover:text-indigo-600">隐私政策</a>
            <a href="#" className="hover:text-indigo-600">使用条款</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
