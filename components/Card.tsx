
import React from 'react';

interface CardProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, icon, children }) => {
  return (
    <div className="bg-dark-secondary rounded-lg shadow-xl h-full flex flex-col">
      <div className="p-4 border-b border-gray-600 flex items-center space-x-3">
        {icon}
        <h2 className="text-xl font-semibold text-gray-100">{title}</h2>
      </div>
      <div className="p-6 flex-grow">
        {children}
      </div>
    </div>
  );
};

export default Card;
