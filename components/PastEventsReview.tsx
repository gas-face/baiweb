
import React from 'react';
import { PastEvent } from '../types';

const PAST_EVENTS: PastEvent[] = [
  {
    id: 'p1',
    title: '2023 极光之夜慈善晚宴',
    year: '2023',
    imageUrl: 'https://picsum.photos/id/352/800/600',
    summary: '筹集资金超过5万美元，用于支持欠发达地区艺术教育。'
  },
  {
    id: 'p2',
    title: '全美辩论邀请赛',
    year: '2022',
    imageUrl: 'https://picsum.photos/id/129/800/600',
    summary: '汇集全美20所名校辩手，展开思想的巅峰对决。'
  },
  {
    id: 'p3',
    title: '硅谷名企访学季',
    year: '2023',
    imageUrl: 'https://picsum.photos/id/2/800/600',
    summary: '实地参观Google, Meta, Apple，与行业专家面对面。'
  },
  {
    id: 'p4',
    title: '冬日恋歌合唱节',
    year: '2022',
    imageUrl: 'https://picsum.photos/id/412/800/600',
    summary: '用歌声温暖寒冬，在中央公园留下了难忘的回忆。'
  }
];

const PastEventsReview: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {PAST_EVENTS.map((item) => (
        <div key={item.id} className="group relative overflow-hidden rounded-2xl h-80 cursor-pointer shadow-md">
          <img 
            src={item.imageUrl} 
            alt={item.title} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity"></div>
          <div className="absolute bottom-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
            <span className="text-xs font-bold text-indigo-400 mb-2 block">{item.year} RECAP</span>
            <h4 className="text-lg font-bold mb-2">{item.title}</h4>
            <p className="text-xs text-gray-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              {item.summary}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default PastEventsReview;
