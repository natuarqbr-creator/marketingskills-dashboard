import { NextResponse } from 'next/server';
import { getAllTools, getToolCli, getToolGuide } from '@/lib/skills';

export async function GET(request, { params }) {
  const tools = getAllTools();
  const tool = tools.find(t => t.name === params.name);
  if (!tool) return NextResponse.json({ error: 'Tool not found' }, { status: 404 });
  
  const guide = getToolGuide(params.name);
  const hasCli = getToolCli(params.name) !== null;
  
  return NextResponse.json({ ...tool, guide: guide || null, cliAvailable: hasCli });
}
