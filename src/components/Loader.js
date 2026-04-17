import React from 'react';

function Loader({ message = 'Loading...', count = 6 }) {
  const placeholders = Array.from({ length: count });

  return (
    <div className="loader">
      <div className="skeleton-grid">
        {placeholders.map((_, index) => (
          <div key={index} className="skeleton-card">
            <div className="skeleton-image" />
            <div className="skeleton-body">
              <div className="skeleton-line skeleton-line-title" />
              <div className="skeleton-line skeleton-line-status" />
            </div>
          </div>
        ))}
      </div>
      <span className="loader-message">{message}</span>
    </div>
  );
}

export default React.memo(Loader);
