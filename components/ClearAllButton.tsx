'use client' // ต้องมีบรรทัดนี้

import { useRouter } from 'next/navigation'

export default function ClearAllButton({ userId }: { userId: string }) {
  const router = useRouter()

  const handleClearAll = async () => {
    if (confirm("คุณแน่ใจหรือไม่ว่าจะลบรายการทั้งหมด?")) {
      // เรียก API หรือ Server Action จากตรงนี้
      await fetch('/api/clear-receipts', { method: 'POST', body: JSON.stringify({ userId }) })
      router.refresh()
    }
  }

  return (
    <button 
      onClick={handleClearAll} // ตรงนี้คือ Client Component จึงใช้ onClick ได้!
      className="bg-red-900 hover:bg-red-800 text-red-200 text-xs px-3 py-1 rounded transition"
    >
      ลบรายการทั้งหมด
    </button>
  )
}