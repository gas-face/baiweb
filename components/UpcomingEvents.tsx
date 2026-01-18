
import React from 'react';
import { Event } from '../types';

const MOCK_EVENTS: Event[] = [
  {
    id: '1',
    title: '城市摄影工坊',
    date: '2024年5月15日',
    location: '芝加哥艺术学院',
    description: '探索光影的魔力，由专业导师带队的实景拍摄课程。',
    imageUrl: 'https://picsum.photos/id/250/600/400',
    category: 'Academic'
  },
  {
    id: '2',
    title: '仲夏之夜社交酒会',
    date: '2024年6月20日',
    location: '曼哈顿顶楼花园',
    description: '连接你我，与优秀青年才俊畅聊未来。',
    imageUrl: 'https://picsum.photos/id/158/600/400',
    category: 'Social'
  },
  {
    id: '3',
    title: '科技与人文论坛',
    date: '2024年7月02日',
    location: '线上会议',
    description: '深度讨论AI时代下的艺术创作与社会变革。',
    imageUrl: 'https://picsum.photos/id/180/600/400',
    category: 'Academic'
  }
];

const UpcomingEvents: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {MOCK_EVENTS.map((event) => (
        <div key={event.id} className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 flex flex-col">
          <div className="relative h-56 overflow-hidden">
            <img 
              src={event.imageUrl} 
              alt={event.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-indigo-600 shadow-sm">
              {event.date}
            </div>
          </div>
          <div className="p-6 flex flex-col flex-grow">
            <div className="flex items-center text-xs font-medium text-gray-500 mb-3">
               <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
               </svg>
               {event.location}
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors">
              {event.title}
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed mb-6 line-clamp-2">
              {event.description}
            </p>
            <div className="mt-auto">
              <button className="w-full py-3 bg-gray-50 text-gray-900 font-semibold rounded-xl hover:bg-indigo-600 hover:text-white transition-all">
                立即报名
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UpcomingEvents;
