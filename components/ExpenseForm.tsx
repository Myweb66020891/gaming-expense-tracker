'use client'

import { useState } from 'react'
import { createBrowserClient } from '@supabase/ssr'
import { useRouter } from 'next/navigation'

export default function ExpenseForm({ userId }: { userId: string }) {
  const [itemName, setItemName] = useState('')
  const [amount, setAmount] = useState('')
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!itemName || !amount) return
    setLoading(true)

    const { error } = await supabase
      .from('receipts')
      .insert([
        { 
          user_id: userId, 
          item_name: itemName, 
          total_amount: Number(amount) 
        }
      ])

    if (!error) {
      setItemName('') 
      setAmount('') 
      router.refresh() 
    } else {
      alert('เกิดข้อผิดพลาด: ' + error.message)
    }
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-lg shadow-md">
      <h2 className="text-xl font-bold mb-4">เพิ่มรายการเกมที่ซื้อ</h2>
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="ชื่อเกม / ไอเทม"
          value={itemName}
          onChange={(e) => setItemName(e.target.value)}
          className="flex-1 px-4 py-2 bg-gray-700 rounded border border-gray-600 text-white focus:outline-none focus:border-blue-500"
          required
        />
        <input
          type="number"
          placeholder="ราคา (บาท)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="w-32 px-4 py-2 bg-gray-700 rounded border border-gray-600 text-white focus:outline-none focus:border-blue-500"
          required
        />
        <button 
          type="submit" 
          disabled={loading}
          className="bg-green-600 hover:bg-green-500 px-6 py-2 rounded font-bold transition disabled:opacity-50"
        >
          {loading ? 'กำลังบันทึก...' : 'บันทึก'}
        </button>
      </div>
    </form>
  )
}