import React from 'react';

interface TimelineItem {
  date: string;
  title: string;
  description: string;
}

interface TimelineProps {
  items: TimelineItem[];
}

const Timeline: React.FC<TimelineProps> = ({ items }) => {
  return (
    <div className="relative">
      {items.map((item, index) => (
        <div key={index} className="mb-8">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <span className="h-8 w-8 rounded-full bg-blue-500 inline-flex items-center justify-center text-white">
                {index + 1}
              </span>
            </div>
            <div className="ml-4 text-lg leading-6 font-medium text-gray-900">
              {item.title}
            </div>
          </div>
          <div className="ml-12 mt-2 text-base text-gray-500">
            <span>{item.date}</span>
            <p>{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
