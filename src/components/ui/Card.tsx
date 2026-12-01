import React from 'react';

interface CardProps {
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
}

export default function Card({ className = '', children, onClick }: CardProps) {
  const handleClick = onClick || (() => {});

  return (
    <div
      className={`rounded-lg border bg-card text-card-foreground shadow-sm ${className}`}
      onClick={handleClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <div className="p-6">{children}</div>
    </div>
  );
}