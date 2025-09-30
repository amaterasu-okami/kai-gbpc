import React from 'react';

interface TwoColumnSectionProps {
  children: React.ReactNode;
  reverse?: boolean;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
}

export default function TwoColumnSection({
  children,
  reverse = false,
  className = '',
  id,
  style
}: TwoColumnSectionProps) {
  return (
    <div 
      id={id}
      style={style}
      className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
        reverse ? 'lg:flex-row-reverse' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}
