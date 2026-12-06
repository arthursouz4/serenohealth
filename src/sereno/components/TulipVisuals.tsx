import React from 'react';

export function WhiteTulipEmblem({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M12 21V11"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M12 16C9.5 16 7.5 14.2 7.5 12C9.8 12 11.5 13.5 12 16Z"
        fill="#93C5FD"
      />
      <path
        d="M12 11C8.8 11 6.5 8.6 6.5 5.3C6.5 4.2 6.8 3.2 7.3 2.5L10 5L12 2.2L14 5L16.7 2.5C17.2 3.2 17.5 4.2 17.5 5.3C17.5 8.6 15.2 11 12 11Z"
        fill="#FFFFFF"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TulipDivider() {
  return (
    <div className="flex items-center gap-3" aria-hidden="true">
      <div className="h-px flex-1 bg-light-outline-variant dark:bg-dark-outline-variant opacity-60" />
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-light-secondary dark:text-dark-secondary"
      >
        <path
          d="M12 20V11"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M12 11C9 11 7 8.8 7 5.8C7 4.6 7.3 3.6 7.8 3L10.2 5.2L12 2.5L13.8 5.2L16.2 3C16.7 3.6 17 4.6 17 5.8C17 8.8 15 11 12 11Z"
          fill="#FFFFFF"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
      <div className="h-px flex-1 bg-light-outline-variant dark:bg-dark-outline-variant opacity-60" />
    </div>
  );
}

export function MaterialIcon({
  name,
  filled = false,
  className = '',
}: {
  name: string;
  filled?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`material-symbols-outlined ${filled ? 'material-symbols-filled' : ''} ${className}`}
    >
      {name}
    </span>
  );
}
