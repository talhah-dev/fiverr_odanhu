import React from 'react'

export default function SpinningWheel({ text = 'Loading…' }) {
  return (
    <div className="flex items-center justify-center h-screen space-x-4 flex-col gap-5">
      <svg
        className="animate-spin h-12 w-12 text-gray-500"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
        />
      </svg>
      <span className="text-lg text-gray-500 font-medium">{text}</span>
    </div>
  )
}