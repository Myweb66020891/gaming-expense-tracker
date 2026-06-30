import { createClient } from '@supabase/supabase-js';
import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    // 1. ตรวจสอบว่ามี Environment Variables ครบไหม
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
      return NextResponse.json({ 
        error: 'เซิร์ฟเวอร์ตั้งค่าคีย์ไม่ครบ! กรุณาเช็คไฟล์ .env.local ว่ามี SUPABASE_SERVICE_ROLE_KEY หรือยัง และทำการรีสตาร์ท npm run dev' 
      }, { status: 500 });
    }

    // 2. สร้าง Client ภายในฟังก์ชันเพื่อความชัวร์
    const supabase = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    const data = await req.json();

    if (!data.transaction_id || !data.user_id) {
      return NextResponse.json({ error: 'ข้อมูลไม่ครบ:ขาด transaction_id หรือ user_id' }, { status: 400 });
    }

    // 3. ยิงข้อมูลเข้า Database
    const { data: result, error } = await supabase
      .from('receipts')
      .upsert([data], { onConflict: 'transaction_id' })
      .select(); // ใส่ดึงข้อมูลกลับมาดูด้วย

    if (error) {
      return NextResponse.json({ error: `Supabase Error: ${error.message}` }, { status: 400 });
    }

    return NextResponse.json({ success: true, data: result });
  } catch (error: any) {
    return NextResponse.json({ error: `Server Crash: ${error.message}` }, { status: 500 });
  }
}