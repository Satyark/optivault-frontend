import React, { useState } from 'react';

interface TooltipProps {
  content: string;
  children: React.ReactNode;
}

const Tooltip: React.FC<TooltipProps> = ({ content, children }) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <div
      className="relative flex items-center"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      {children}
      {showTooltip && (
        <div className="absolute bottom-full mb-2 w-64 p-3 bg-gray-600 border text-white text-[12px] shadow-lg z-10">
          <h3 className="font-semibold mb-1">Fee Token</h3>
          <p>{content}</p>
        </div>
      )}
    </div>
  );
};

export default Tooltip;
