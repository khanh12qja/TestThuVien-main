import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET() {
  const session = (await cookies()).get("admin_session");
  return NextResponse.json({ isAdmin: !!session });
}
