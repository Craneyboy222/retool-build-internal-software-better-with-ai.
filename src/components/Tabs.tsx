import React, { useState } from 'react';
import 'tailwindcss/tailwind.css';

type TabProps = {
  label: string;
  content: React.ReactNode;
};

type TabsProps = {
  tabs: TabProps[];
};

const Tabs: React.FC<TabsProps> = ({ tabs }) => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      <div className="flex space-x-4 border-b">
        {tabs.map((tab, idx) => (
          <button
            key={idx}
            className={`px-4 py-2 ${activeTab === idx ? 'border-b-2 border-blue-500' : ''}`}
            onClick={() => setActiveTab(idx)}
            role="tab"
            aria-selected={activeTab === idx}
            aria-label={`Tab ${tab.label}`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="mt-4">
        {tabs[activeTab].content}
      </div>
    </div>
  );
};

export default Tabs;