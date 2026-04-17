import React from 'react';

function Button({ children, onClick, disabled, type = 'button', variant = 'primary', ...rest }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`button button-${variant}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export default React.memo(Button);
