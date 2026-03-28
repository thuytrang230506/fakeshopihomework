import Link from 'next/link'

interface Product {
  id: number,
  title: string,
  price: number,
  description: string,
  image: string,
  rating: {
    rate: number,
    count: number
  },
  category: string,
}

async function fetchProducts(): Promise<Product[]> {
  const res = await fetch('https://fakestoreapi.com/products')
  if (!res.ok) {
    throw new Error('Failed to fetch products')
  }
  return res.json()
}

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const products = await fetchProducts()
  
  const resolvedSearchParams = await searchParams;
  const currentPage = Number(resolvedSearchParams?.page) || 1;
  const itemsPerPage = 8;
  
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentProducts = products.slice(startIndex, startIndex + itemsPerPage);

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-playfair font-bold text-gray-800">
          Danh sách sản phẩm
        </h1>
        <span className="text-gray-500 font-medium bg-gray-200 px-4 py-1.5 rounded-full text-sm">
          {products.length} sản phẩm
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
        {currentProducts.map(product => (
          <Link
            href={`/main/product/${product.id}`}
            key={product.id}
            className="group block h-full">
            <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300 grid grid-rows-[224px_auto_1fr_auto] h-full w-full">
              
              {/*Anh san pham*/}
              <div className="relative p-4 bg-white flex items-center justify-center border-b border-gray-100">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/*Thong tin san pham*/}
              <div className="px-4 pt-4 pb-1">
                {/*Category*/}
                <span className="text-sm text-gray-500 uppercase tracking-wider font-semibold">
                  {product.category}
                </span>
              </div>

              <div className="px-4 pb-2">
                {/*Ten san pham*/}
                <h2 className="font-playfair font-semibold text-lg text-gray-800 line-clamp-2">
                  {product.title}
                </h2>
              </div>

              <div className="p-4 pt-2 flex items-center justify-between border-t border-gray-50">
                {/*Gia san pham*/}
                <p className="text-xl font-bold text-gray-900">
                  ${product.price.toFixed(2)}
                </p>
                {/*Danh gia*/}
                <div className="flex items-center text-sm text-yellow-500 font-medium">
                  ★ {product.rating.rate}
                </div>
              </div>

            </div> 
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-3 pb-8">
          
          {currentPage > 1 ? (
            <Link 
              href={`/main?page=${currentPage - 1}`}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-blue-600 transition-colors font-semibold shadow-sm"
            >
              &larr;
            </Link>
          ) : (
            <button disabled className="px-4 py-2 border border-gray-200 rounded-lg text-gray-300 bg-gray-50 cursor-not-allowed font-semibold">
              &larr;
            </button>
          )}

          <div className="flex gap-2">
            {pageNumbers.map((pageNum) => (
              <Link
                key={pageNum}
                href={`/main?page=${pageNum}`}
                className={`w-10 h-10 flex items-center justify-center rounded-lg font-semibold transition-all ${
                  currentPage === pageNum
                    ? 'bg-[#163875] text-white shadow-md cursor-default pointer-events-none'
                    : 'border border-gray-300 text-gray-700 hover:bg-gray-100 hover:text-[#163875]'
                }`}
              >
                {pageNum}
              </Link>
            ))}
          </div>

          {currentPage < totalPages ? (
            <Link 
              href={`/main?page=${currentPage + 1}`}
              className="px-4 py-2 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-100 hover:text-[#163875] transition-colors font-semibold shadow-sm"
            >
              &rarr;
            </Link>
          ) : (
            <button disabled className="px-4 py-2 border border-gray-200 rounded-lg text-gray-300 bg-gray-50 cursor-not-allowed font-semibold">
              &rarr;
            </button>
          )}
          
        </div>
      )}

    </div>
  )
}