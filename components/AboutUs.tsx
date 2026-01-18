
import React from 'react';

const AboutUs: React.FC = () => {
  return (
    <div className="flex flex-col lg:flex-row items-center gap-16">
      <div className="w-full lg:w-1/2">
        <h2 className="text-4xl font-extrabold text-gray-900 mb-8 leading-tight">
          我们是谁？<br />
          <span className="text-indigo-600">不只是一个社团，更是一个梦想孵化器。</span>
        </h2>
        <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
          <p>
            THOME CLUB 成立于 2018 年，致力于连接北美留学生群体，为跨文化青年提供艺术、学术与职业发展的交流平台。
          </p>
          <p>
            我们相信每一个想法都值得被听见，每一个灵魂都拥有创造力。通过举办高质量的线下活动与线上交流，我们打破了物理的隔阂。
          </p>
        </div>
        <div className="grid grid-cols-3 gap-8 mt-12">
          <div>
            <div className="text-3xl font-bold text-indigo-600">500+</div>
            <div className="text-sm text-gray-500 mt-1">活跃成员</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-indigo-600">120+</div>
            <div className="text-sm text-gray-500 mt-1">成功活动</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-indigo-600">15+</div>
            <div className="text-sm text-gray-500 mt-1">合作院校</div>
          </div>
        </div>
      </div>
      <div className="w-full lg:w-1/2 relative">
        <div className="aspect-square relative z-10 rounded-2xl overflow-hidden shadow-2xl rotate-3 transition-transform hover:rotate-0 duration-500">
          <img src="https://picsum.photos/id/445/800/800" alt="About us team" className="w-full h-full object-cover" />
        </div>
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-100 rounded-full -z-0"></div>
        <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-gray-200 rounded-full -z-0 opacity-50"></div>
      </div>
    </div>
  );
};

export default AboutUs;
