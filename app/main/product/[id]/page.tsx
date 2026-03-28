import Link from 'next/link'

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  image: string;
  rating: {
    rate: number;
    count: number;
  };
  category: string;
}

async function fetchProduct(id: string): Promise<Product | null> {
  try {
    const res = await fetch(`https://fakestoreapi.com/products/${id}`, { cache: 'no-store' })
    if (!res.ok) return null;
    const text = await res.text();
    if (!text) return null;
    return JSON.parse(text);
  } catch (error) {
    return null;
  }
}

export default async function ProductDetailPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const resolvedParams = await params;
  const product = await fetchProduct(resolvedParams.id);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto mt-20 text-center bg-white p-10 rounded-2xl shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-red-600 mb-4">Không thể tải thông tin sản phẩm!</h2>
        <p className="text-gray-600 mb-6">Server Fake Store API không phản hồi hoặc sản phẩm không tồn tại.</p>
        {/* Đã sửa href thành /main */}
        <Link href="/main" className="px-6 py-2 bg-[#163875] text-white rounded-lg hover:bg-blue-700">
          Quay lại danh sách
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mt-6">
      <div className="p-5 pb-0">
        {/* Đã sửa href thành /main */}
        <Link href="/main" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">
          &larr; Quay lại danh sách
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8 lg:p-8">
        <div className="relative h-96 md:h-full min-h-[400px] bg-gray-50 rounded-xl p-8 flex items-center justify-center border border-gray-100">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain hover:scale-105 transition-transform duration-500 cursor-zoom-in"
          />
        </div>

        <div className="flex flex-col justify-center">
          <span className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-3">
            {product.category}
          </span>
          
          <h1 className="text-3xl md:text-4xl font-playfair font-bold text-gray-900 leading-tight mb-4">
            {product.title}
          </h1>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-gray-900">
              ${product.price.toFixed(2)}
            </span>
            <div className="flex items-center text-yellow-500 bg-yellow-50 px-3 py-1 rounded-full text-sm font-medium">
              ★ {product.rating.rate} <span className="text-gray-500 ml-1">({product.rating.count})</span>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6 mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Mô tả sản phẩm</h3>
            <p className="text-gray-600 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="mt-auto flex gap-4">
            <button className="flex-1 bg-[#163875] text-white font-semibold py-4 px-6 rounded-xl hover:bg-blue-700 active:scale-[0.98] transition-all shadow-md flex items-center justify-center gap-2">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
              Thêm vào giỏ hàng
            </button>
            <button className="p-4 rounded-xl border-2 border-gray-200 text-gray-400 hover:text-red-500 hover:border-red-500 hover:bg-red-50 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}