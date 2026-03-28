'use client'

import { useEffect } from 'react'

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] bg-red-50 p-8 rounded-xl border border-red-100 mt-8">
      {/* Icon cảnh báo */}
      <svg className="w-16 h-16 text-red-500 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
      
      <h2 className="text-2xl font-playfair font-bold text-red-800 mb-2">
        Oops!.
      </h2>
      
      <p className="text-red-600 mb-6 text-center max-w-md">
        {error.message || 'Đã có lỗi xảy ra khi kết nối với máy chủ. Vui lòng kiểm tra lại đường truyền.'}
      </p>
      <button
        onClick={() => reset()}
        className="px-6 py-2.5 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors shadow-sm"
      >
        Try again
      </button>
    </div>
  )
}