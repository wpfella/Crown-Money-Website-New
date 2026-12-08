import React, { useEffect } from 'react';

interface GoogleReviewsWidgetProps {
  className?: string;
}

export const GoogleReviewsWidget: React.FC<GoogleReviewsWidgetProps> = ({ className = '' }) => {
  useEffect(() => {
    const scriptSrc = 'https://elfsightcdn.com/platform.js';
    const existingScript = document.querySelector(`script[src="${scriptSrc}"]`);
    if (!existingScript) {
      const script = document.createElement('script');
      script.src = scriptSrc;
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className={className}>
      {/* Elfsight Google Reviews | CM Google Reviews */}
      <div className="elfsight-app-c912648e-ee80-4fa9-aad8-dd9c4c6145fa" data-elfsight-app-lazy></div>
    </div>
  );
};
