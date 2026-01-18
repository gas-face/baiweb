
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Calendar from './pages/Calendar';
import Contact from './pages/Contact';
import Account from './pages/Account';
import { NavigationTab } from './types';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavigationTab>(NavigationTab.HOME);

  const renderContent = () => {
    switch (activeTab) {
      case NavigationTab.HOME:
        return <Home />;
      case NavigationTab.CALENDAR:
        return <Calendar />;
      case NavigationTab.CONTACT:
        return <Contact />;
      case NavigationTab.ACCOUNT:
        return <Account />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-grow pt-16">
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
