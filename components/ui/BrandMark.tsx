import React from 'react'

export function BrandMark({
  size = 18,
  color = 'currentColor',
  className = '',
}: {
  size?: number
  color?: string
  className?: string
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.5C14.2 2.5 15.8 4.1 15.8 6.3C15.8 8.3 14.3 9.7 12.6 10.6C14.8 9.9 16.9 9.7 18.6 10.7C20.5 11.8 21.1 14 20 15.9C18.9 17.8 16.7 18.4 14.8 17.3C13.1 16.3 12.3 14.4 12.1 12.6C11.9 14.8 11 16.8 9.2 17.8C7.3 18.9 5.1 18.3 4 16.4C2.9 14.5 3.5 12.3 5.4 11.2C7.1 10.2 9.2 10.3 11.1 10.9C9.3 9.8 8.2 8.2 8.2 6.3C8.2 4.1 9.8 2.5 12 2.5Z"
        stroke={color}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1.9" fill={color} />
    </svg>
  )
}
