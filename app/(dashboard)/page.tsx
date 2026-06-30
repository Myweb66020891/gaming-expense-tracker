import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import Link from 'next/link'
import LogoutButton from '../../components/LogoutButton';
import ExpenseForm from '../../components/ExpenseForm';
import ExpenseChart from '../../components/ExpenseChart';
import DeleteButton from '../../components/DeleteButton';
import ImportButton from '@/components/ImportButton';
import ClearAllButton from '@/components/ClearAllButton'; 
import { Database } from '../../types/supabase'; 

type Receipt = Database['public']['Tables']['receipts']['Row']

// ในไฟล์ page.tsx
export default async function Dashboard() {
  const cookieStore = await cookies()
  // ต้องดึงค่าทั้งหมดออกมาเป็นตัวแปรก่อนส่งให้ Supabase เพื่อแก้ Error ของ Next.js 15
  const allCookies = cookieStore.getAll() 
  
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return allCookies },
        setAll(cookiesToSet) { 
          try { 
            cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options)) 
          } catch {} 
        }
      }
    }
  )
  // ... ส่วนที่เหลือคงเดิม
  
  const { data: { user } } = await supabase.auth.getUser()
  // ... โค้ดส่วนที่เหลือด้านล่างเหมือนเดิมทั้งหมดครับ

  let receipts: Receipt[] = []
  let totalAmount = 0 

  if (user) {
    const { data } = await supabase
      .from('receipts')
      .select('*')
      .eq('user_id', user.id) // ดึงข้อมูลเฉพาะของ User ปัจจุบัน
      .order('purchase_date', { ascending: false }) 
    
    receipts = (data as Receipt[]) || []
    totalAmount = receipts.reduce((sum, item) => sum + Number(item.total_amount || 0), 0)
  }
  
  return (
    <main className="p-8 text-white">
      <div className="flex justify-between items-center border-b border-gray-700 pb-4">
        <h1 className="text-2xl font-bold">Gaming Expense Dashboard</h1>
        <div className="flex items-center gap-4">
          {/* 💡 แสดงอีเมลของผู้ใช้ปัจจุบัน (แสง) */}
          {user && <span className="text-sm text-gray-400">Login as: {user.email}</span>}
          {user ? <LogoutButton /> : <Link href="/login" className="bg-blue-600 px-4 py-2 rounded">Login</Link>}
        </div>
      </div>

      <div className="mt-8 space-y-6">
        {user ? (
          <>
            <div className="bg-gradient-to-r from-red-600 to-orange-600 rounded-xl p-6 shadow-lg">
              <p className="text-sm uppercase tracking-wider text-red-100 font-semibold">ยอดความเสียหายทั้งหมด</p>
              <h2 className="text-4xl font-extrabold mt-2">
                {totalAmount.toLocaleString()} ฿
              </h2>
            </div>

            <div className="bg-gray-800 rounded-lg p-6 shadow-md">
              <ImportButton userId={user.id} />
            </div>

            <ExpenseForm userId={user.id} />

            <ExpenseChart data={receipts} />

            <div className="bg-gray-800 rounded-lg p-6 shadow-md">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">ประวัติการเสียทรัพย์</h2>
                {receipts.length > 0 && <ClearAllButton userId={user.id} />}
              </div>
              
              {receipts.length > 0 ? (
                <div className="space-y-3">
                  {receipts.map((ex) => (
                    <div key={ex.receipt_id} className="flex justify-between items-center bg-gray-700 p-4 rounded border-l-4 border-red-500">
                      <span>{ex.item_name}</span>
                      <div className="flex items-center">
                        <span className="text-red-400 font-bold">-{Number(ex.total_amount || 0).toLocaleString()} ฿</span>
                        <DeleteButton id={ex.receipt_id} />
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-center py-4">ยังไม่มีประวัติการซื้อเกม</p>
              )}
            </div>
          </>
        ) : (
          <p className="text-yellow-400">กรุณา Login ก่อนครับ</p>
        )}
      </div>
    </main>
  )
}