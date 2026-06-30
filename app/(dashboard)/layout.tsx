// Path: app/(dashboard)/layout.tsx
import Link from 'next/link'

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <aside className="w-64 border-r border-gray-700 p-6">
        <h1 className="text-xl font-bold mb-8">Gaming Expenses</h1>
        <nav className="space-y-4">
          <Link href="/" className="block p-2 hover:bg-gray-800 rounded">Dashboard</Link>
          <Link href="/history" className="block p-2 hover:bg-gray-800 rounded">ประวัติการซื้อ</Link>
          <Link href="/reports" className="block p-2 hover:bg-gray-800 rounded">สรุปรายเดือน</Link>
        </nav>
      </aside>

      {/* เนื้อหาหน้าเว็บที่จะเปลี่ยนไปตามเมนู */}
      <main className="flex-1 p-8 overflow-y-auto">
        {children}
      </main>
    </div>
  )
}