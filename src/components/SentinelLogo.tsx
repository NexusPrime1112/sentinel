import React from 'react';

export const SentinelLogo: React.FC<{ className?: string }> = ({
  className = 'w-8 h-8',
}) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Sentinel Logo"
  >
    <defs>
      <linearGradient id="sntShield" x1="0" y1="0" x2="40" y2="40">
        <stop offset="0%" stopColor="#16A36A" />
        <stop offset="100%" stopColor="#0D7A4E" />
      </linearGradient>
    </defs>
    <rect width="40" height="40" rx="10" fill="url(#sntShield)" />
    <path
      d="M20 7L30 11.5V19.5C30 25.8 25.7 31.2 20 33C14.3 31.2 10 25.8 10 19.5V11.5L20 7Z"
      fill="#0B1210"
      fillOpacity="0.35"
      stroke="#A3E6C1"
      strokeWidth="1.6"
    />
    <circle cx="20" cy="18.5" r="3" fill="#A3E6C1" />
    <circle cx="15" cy="23" r="1.8" fill="#F1F5F2" />
    <circle cx="25" cy="23" r="1.8" fill="#F1F5F2" />
    <path
      d="M16.5 22L18.5 19.8M23.5 22L21.5 19.8"
      stroke="#A3E6C1"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
  </svg>
);
