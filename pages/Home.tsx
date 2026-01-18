
import React from 'react';
import Hero from '../components/Hero';
import UpcomingEvents from '../components/UpcomingEvents';
import AboutUs from '../components/AboutUs';
import PastEventsReview from '../components/PastEventsReview';

const Home: React.FC = () => {
  return (
    <div className="space-y-24 pb-24">
      {/* 1. Headliner Section (THOME North America Tour) */}
      <Hero />

      {/* 2. Upcoming Activities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 flex items-center">
          <span className="w-8 h-1 bg-indigo-600 mr-4 rounded-full"></span>
          即将到来的活动
        </h2>
        <UpcomingEvents />
      </section>

      {/* 3. Who We Are */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AboutUs />
        </div>
      </section>

      {/* 4. Past Events Review */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-12 flex items-center">
          <span className="w-8 h-1 bg-indigo-600 mr-4 rounded-full"></span>
          往期活动回顾
        </h2>
        <PastEventsReview />
      </section>
    </div>
  );
};

export default Home;
