export default function Loading() {
  const skeletonArray = Array.from({ length: 8 });

  return (
    <div>
      {/* Khung xương cho phần Tiêu đề và Số lượng */}
      <div className="flex items-center justify-between mb-8 border-b pb-4">
        <div className="h-10 bg-gray-200 rounded w-64 animate-pulse"></div>
        <div className="h-8 bg-gray-200 rounded-full w-24 animate-pulse"></div>
      </div>

      {/* Khung xương cho Grid lưới sản phẩm */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {skeletonArray.map((_, index) => (
          <div 
            key={index} 
            className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 grid grid-rows-[224px_auto_1fr_auto] h-[450px] w-full animate-pulse"
          >
            {/* Vùng ảnh */}
            <div className="bg-gray-200 rounded-lg w-full h-full mb-4"></div>
            
            {/* Vùng Category */}
            <div className="h-4 bg-gray-200 rounded w-1/3 mb-4 mt-2"></div>
            
            {/* Vùng Tên sản phẩm */}
            <div className="space-y-2 mb-4">
              <div className="h-5 bg-gray-200 rounded w-full"></div>
              <div className="h-5 bg-gray-200 rounded w-4/5"></div>
            </div>
            
            {/* Vùng Giá và Đánh giá*/}
            <div className="mt-auto pt-4 border-t border-gray-50 flex justify-between">
              <div className="h-6 bg-gray-200 rounded w-1/4"></div>
              <div className="h-6 bg-gray-200 rounded w-1/4"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}