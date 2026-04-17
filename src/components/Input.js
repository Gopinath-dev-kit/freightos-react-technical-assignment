import React from 'react';

function Input({ label, className = '', ...props }) {
  return (
    <label className={`input-group ${className}`.trim()}>
      {label && <span className="input-label">{label}</span>}
      <input className="input-field" {...props} />
    </label>
  );
}

export default React.memo(Input);
