import React, { useState } from 'react';

interface TooltipProps {
  content: string;
  title: string;
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ content, children, title }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div
      className="relative flex items-center"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {children}
      {showTooltip && (
        <div className="absolute bottom-full w-64 p-3 border border-gray-700 border-opacity-70 bg-neutral-950 text-white text-[12px] shadow-lg z-[999]">
          <h3 className="font-semibold mb-1">{title}</h3>
          <p>{content}</p>
        </div>
      )}
    </div>
  );
};

export default Tooltip;