import React from 'react';

export default function GlitchText({ text, className = '', as: Component = 'span', ...props }) {
  return (
    <Component 
      className={`glitch-hover inline-block cursor-default ${className}`}
      data-text={text}
      {...props}
    >
      {text}
    </Component>
  );
}
