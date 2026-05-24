import { NextResponse } from 'next/server';
import { getAllTools } from '@/lib/skills';

export async function GET() {
  const tools = getAllTools();
  return NextResponse.json({ count: tools.length, tools });
}
