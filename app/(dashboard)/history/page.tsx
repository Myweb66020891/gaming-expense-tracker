import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { Database } from '../../../types/supabase'

type Receipt = Database['public']['Tables']['receipts']['Row']

export default async function HistoryPage() {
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

  return (
    <div className="p-8 text-white">
      <h1 className="text-3xl font-bold mb-8">ประวัติการซื้อทั้งหมด</h1>

      <div className="bg-gray-800 rounded-lg overflow-hidden shadow-lg">
        <table className="w-full text-left">
          <thead className="bg-gray-700 text-gray-300">
            <tr>
              <th className="p-4">ชื่อรายการ</th>
              <th className="p-4">วันที่</th>
              <th className="p-4 text-right">จำนวนเงิน</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-700">
            {receipts.map((item) => (
              <tr key={item.receipt_id} className="hover:bg-gray-750">
                <td className="p-4">{item.item_name}</td>
                <td className="p-4 text-gray-400">
                  {item.purchase_date ? new Date(item.purchase_date as string).toLocaleDateString('th-TH') : '-'}
                </td>
                <td className="p-4 text-right font-bold text-red-400">
                  {Number(item.total_amount || 0).toLocaleString()} ฿
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}