'use client'

import { createBrowserClient } from '@supabase/ssr'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function DeleteButton({ id }: { id: string | number }) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  
  // ใช้ createBrowserClient เพื่อติดต่อ Supabase ฝั่ง Client
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const handleDelete = async () => {
    if (!window.confirm('คุณแน่ใจหรือไม่ว่าต้องการลบรายการนี้?')) return
    
    setLoading(true)
    
    // 🛠️ ลบจากตาราง 'receipts' โดยอ้างอิงจาก 'receipt_id'
    const { error } = await supabase
      .from('receipts')
      .delete()
      .eq('receipt_id', id)
    
    if (!error) {
      // router.refresh() คือดีแล้วครับ มันจะสั่งให้หน้าเว็บดึงข้อมูลใหม่จาก Server
      router.refresh() 
    } else {
      console.error('Delete error:', error)
      alert('ลบรายการไม่ได้: ' + error.message)
    }
    setLoading(false)
  }

  return (
    <button 
      onClick={handleDelete} 
      disabled={loading}
      className="ml-4 p-2 bg-red-900/50 text-red-400 hover:bg-red-600 hover:text-white rounded transition disabled:opacity-50"
      title="ลบรายการ"
      aria-label="ลบรายการ"
    >
      {loading ? '⏳' : '🗑️'}
    </button>
  )
}