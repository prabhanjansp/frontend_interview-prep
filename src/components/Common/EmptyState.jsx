import React from 'react';
import { FaInbox } from 'react-icons/fa';

const EmptyState = ({ 
  title = "No items found", 
  description = "Try adjusting your filters or search terms",
  icon = <FaInbox className="w-12 h-12" />,
}) => {
  return (
    <div className="text-center py-12">
      <div className="text-muted mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-medium text-primary mb-2">
        {title}
      </h3>
      <p className="text-muted">
        {description}
      </p>
    </div>
  );
};

export default EmptyState;