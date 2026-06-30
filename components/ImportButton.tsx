'use client'

export default function ImportButton({ userId }: { userId: string }) {

  const handleImport = () => {
    // 🚀 วาง URL Apps Script ที่ได้จากขั้นตอนที่ 1
    const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwCwPWEsHDxbyz12nNA_xVVSWnbnmhi1J_VCra1fDzMLz66rttvUpyEIaL1BT550r8x/exec"
    
    // แนบ userId ไปด้วย
    const fetchUrl = `${APPS_SCRIPT_URL}?user_id=${userId}`
    
    // 💡 เปิดหน้าต่างใหม่ให้ผู้ใช้ไปกด "ยอมรับสิทธิ์" ของ Google
    window.open(fetchUrl, '_blank')
  }

  return (
    <div className="flex flex-col items-start gap-3 my-4">
      <button 
        onClick={handleImport} 
        className="px-6 py-2 rounded-lg font-bold text-white transition-all bg-green-600 hover:bg-green-700 active:scale-95"
      >
        นำเข้าใบเสร็จจากอีเมล
      </button>
      <p className="text-sm text-gray-400">
        * ระบบจะเปิดหน้าต่างใหม่เพื่อขอสิทธิ์เข้าถึง Gmail ชั่วคราว
      </p>
    </div>
  )
}