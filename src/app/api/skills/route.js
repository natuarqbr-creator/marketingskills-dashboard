import { NextResponse } from 'next/server';
import { getAllSkills } from '@/lib/skills';

export async function GET() {
  const skills = getAllSkills().map(({ body, ...rest }) => rest);
  return NextResponse.json({ count: skills.length, skills });
}
