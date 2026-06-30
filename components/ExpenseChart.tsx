'use client'

import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'
import { Database } from '../types/supabase' 

type Receipt = Database['public']['Tables']['receipts']['Row']

export default function ExpenseChart({ data }: { data: Receipt[] }) {
  if (!data || data.length === 0) return <></>

  const chartData = data.map(item => ({
    name: (item as any).item_name || 'ไม่ระบุ',
    value: Number((item as any).total_amount || 0)
  }))

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#ffc658']

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-md h-96 w-full mt-6">
      <h2 className="text-xl font-bold mb-6 text-center text-white">สัดส่วนการละลายทรัพย์</h2>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={80}
            outerRadius={120}
            paddingAngle={5}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(value: any) => `${Number(value).toLocaleString()} ฿`} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}