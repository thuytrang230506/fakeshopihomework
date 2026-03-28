'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function AddProductPage() {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: '',
    image: '',
    description: ''
  })
  
  const [status, setStatus] = useState({ 
    loading: false, 
    message: '', 
    isSuccess: false 
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus({ loading: true, message: '', isSuccess: false })
    
    try {
      const res = await fetch('https://fakestoreapi.com/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: formData.title,
          price: Number(formData.price),
          description: formData.description,
          image: formData.image,
          category: formData.category
        })
      })
      
      if (!res.ok) throw new Error('Error')
      
      setStatus({ 
        loading: false, 
        message: 'Thêm sản phẩm thành công! (Dữ liệu đã được gửi lên Fake Store API)', 
        isSuccess: true 
      })
      setFormData({ title: '', price: '', category: '', image: '', description: '' })
    } catch (error) {
      setStatus({ 
        loading: false, 
        message: 'Có lỗi xảy ra khi thêm sản phẩm.', 
        isSuccess: false 
      })
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-12">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-playfair font-bold text-gray-800">Thêm sản phẩm mới</h1>
        <Link href="/main" className="text-sm font-medium text-gray-500 hover:text-blue-600 transition-colors">
          &larr; Quay lại
        </Link>
      </div>

      {status.message && (
        <div className={`p-4 mb-6 rounded-lg text-sm font-medium ${status.isSuccess ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
          {status.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Tên sản phẩm *</label>
          <input required type="text" name="title" value={formData.title} onChange={handleChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#163875] focus:border-[#163875] outline-none transition-all" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Giá ($) *</label>
          <input required type="number" step="0.01" name="price" value={formData.price} onChange={handleChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#163875] focus:border-[#163875] outline-none transition-all" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Danh mục *</label>
          <select required name="category" value={formData.category} onChange={handleChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#163875] focus:border-[#163875] outline-none transition-all bg-white">
            <option value="" disabled>-- Chọn danh mục --</option>
            <option value="men's clothing">Thời trang nam</option>
            <option value="women's clothing">Thời trang nữ</option>
            <option value="jewelery">Trang sức</option>
            <option value="electronics">Điện tử</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Đường dẫn ảnh (URL) *</label>
          <input required type="url" name="image" value={formData.image} onChange={handleChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#163875] focus:border-[#163875] outline-none transition-all" />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Mô tả sản phẩm *</label>
          <textarea required rows={4} name="description" value={formData.description} onChange={handleChange} className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#163875] focus:border-[#163875] outline-none transition-all"></textarea>
        </div>

        <button 
          type="submit" 
          disabled={status.loading}
          className={`w-full py-3.5 px-4 rounded-xl text-white font-semibold transition-all ${status.loading ? 'bg-[#163875] opacity-70 cursor-not-allowed' : 'bg-[#163875] hover:bg-blue-600 shadow-md hover:shadow-lg'}`}
        >
          {status.loading ? 'Đang xử lý...' : 'Thêm sản phẩm'}
        </button>
      </form>
    </div>
  )
}