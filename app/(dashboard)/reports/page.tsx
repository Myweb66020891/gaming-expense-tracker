import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { Database } from '../../../types/supabase'

type Receipt = Database['public']['Tables']['receipts']['Row']

export default async function ReportsPage() {
  const cookieStore = await cookies()
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll() },
        setAll(cookiesToSet) { try { cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options)) } catch {} }
      }
    }
  )

  const { data: { session } } = await supabase.auth.getSession()
  let receipts: Receipt[] = []

  if (session) {
    const { data } = await supabase
      .from('receipts')
      .select('*')
      .eq('user_id', session.user.id)
      .order('purchase_date', { ascending: false })

    receipts = (data as Receipt[]) || []
  }

  // รวมยอดตามเดือน
  const monthlyData = receipts.reduce((acc: any, item) => {
    const date = new Date(item.purchase_date as string)
    const monthYear = `${date.getMonth() + 1}/${date.getFullYear()}`
    acc[monthYear] = (acc[monthYear] || 0) + Number(item.total_amount || 0)
    return acc
  }, {})

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-8">สรุปรายเดือน</h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(monthlyData).map(([month, total]) => (
          <div key={month} className="bg-gray-800 p-6 rounded-lg shadow-md border-b-4 border-blue-500">
            <h3 className="text-gray-400 uppercase text-sm">เดือน/ปี (เดือน/ค.ศ.)</h3>
            <p className="text-2xl font-bold mt-1">{month}</p>
            <p className="text-4xl font-extrabold text-blue-400 mt-4">
              {Number(total).toLocaleString()} ฿
            </p>
          </div>
        ))}
      </div>

      {receipts.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          ยังไม่มีข้อมูลให้แสดงผลในขณะนี้
        </div>
      )}
    </div>
  )
}