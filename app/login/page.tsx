'use client'

import { createBrowserClient } from '@supabase/ssr'

export default function LoginPage() {
  // สร้าง Client สำหรับใช้งานบน Browser ด้วย @supabase/ssr
  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  const handleLogin = async () => {
    // ฟังก์ชันสั่งล็อกอินด้วย Google
    await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        // ต้องตรงกับ URL ของไฟล์ callback ที่เราสร้างไว้ใน app/auth/callback/route.ts
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    })
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <div className="p-10 bg-gray-800 rounded-2xl shadow-xl text-center">
        <h1 className="text-3xl font-bold mb-6">Gaming Expense Tracker</h1>
        <button
          onClick={handleLogin}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold transition-all"
        >
          Login with Google
        </button>
      </div>
    </div>
  )
}