import { NextResponse } from 'next/server';
import { getSkillBySlug } from '@/lib/skills';

export async function GET(request, { params }) {
  const skill = getSkillBySlug(params.slug);
  if (!skill) return NextResponse.json({ error: 'Skill not found' }, { status: 404 });
  return NextResponse.json(skill);
}
