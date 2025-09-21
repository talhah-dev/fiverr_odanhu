import React from 'react'

export default function ResponsiveSkeleton({ isMobile, rows = 5, items = 5 }) {
  if (isMobile) {
    return (
      <div className="p-4 space-y-4">
        {Array.from({ length: items }).map((_, idx) => (
          <div key={idx} className="border rounded-lg overflow-hidden">
            {/* header */}
            <div className="w-full h-12 bg-gray-200 rounded animate-pulse" />

            {/* expanded panel skeleton */}
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {Array(4)
                  .fill(0)
                  .map((_, j) => (
                    <div key={j} className="h-4 bg-gray-200 rounded animate-pulse" />
                  ))}
              </div>

              <div className="h-4 bg-gray-200 rounded w-full animate-pulse" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Additional info */}
                <div className="space-y-2">
                  <div className="h-4 bg-gray-200 rounded w-1/2 animate-pulse" />
                  <div className="space-y-1">
                    {Array(3)
                      .fill(0)
                      .map((_, k) => (
                        <div key={k} className="h-3 bg-gray-200 rounded animate-pulse" />
                      ))}
                  </div>
                </div>
                {/* Logo */}
                <div className="flex justify-center">
                  <div className="w-24 h-24 bg-gray-200 rounded animate-pulse" />
                </div>
                {/* Founder */}
                <div className="flex justify-center">
                  <div className="w-24 h-24 bg-gray-200 rounded-full animate-pulse" />
                </div>
              </div>

              <div className="text-center space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/3 mx-auto animate-pulse" />
                <div className="w-full h-48 bg-gray-200 rounded animate-pulse" />
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg p-6 mx-10">
      <h2 className="h-8 bg-gray-200 rounded w-3/4 mb-6 mx-auto animate-pulse" />

      <div className="flex flex-col md:flex-row gap-6">
        {/* Table section */}
        <div className="md:w-2/3 overflow-x-auto">
          <table className="w-full table-fixed">
            <thead>
              <tr className="bg-gray-100">
                {['Brand', 'Category', 'Followers', 'Founded', 'Location'].map((col) => (
                  <th key={col} className="p-3 border-b">
                    <div className="h-4 bg-gray-200 rounded animate-pulse" />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: rows }).map((_, i) => (
                <tr key={i} className="border-b">
                  {Array(5)
                    .fill(0)
                    .map((_, j) => (
                      <td key={j} className="p-3">
                        <div className="h-4 bg-gray-200 rounded animate-pulse" />
                      </td>
                    ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Image section */}
        <div className="md:w-1/3">
          <div className="sticky top-6" style={{ minHeight: '400px' }}>
            <div className="w-full rounded-lg aspect-[3/4] bg-gray-200 animate-pulse" />
            <div className="mt-3 text-center">
              <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}