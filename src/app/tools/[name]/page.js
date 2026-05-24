import { getAllTools, getToolCli, getToolGuide } from '@/lib/skills';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';

export async function generateStaticParams() {
  return getAllTools().map(t => ({ name: t.name }));
}

export async function generateMetadata({ params }) {
  return { title: `${params.name} — Tools Registry` };
}

export default function ToolDetailPage({ params }) {
  const tools = getAllTools();
  const tool = tools.find(t => t.name === params.name);
  const guide = getToolGuide(params.name);
  const cli = getToolCli(params.name);

  if (!tool) return <div className="p-12 text-center text-zinc-500">Tool not found</div>;

  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-4">
          <Link href="/tools" className="text-zinc-500 hover:text-zinc-300 transition">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-xs">TR</div>
            <span className="text-zinc-400">/</span>
            <h1 className="font-semibold">{tool.name}</h1>
            <span className="text-xs px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-400">{tool.category}</span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Capabilities */}
        <div className="mb-8 p-5 rounded-xl border border-zinc-800 bg-zinc-900/50">
          <h2 className="text-lg font-semibold mb-3">Capabilities</h2>
          <div className="flex flex-wrap gap-3">
            {tool.hasApi && <span className="px-3 py-1.5 rounded-lg bg-violet-600/10 text-violet-400 text-sm border border-violet-600/20">REST API</span>}
            {tool.hasMcp && <span className="px-3 py-1.5 rounded-lg bg-emerald-600/10 text-emerald-400 text-sm border border-emerald-600/20">MCP Server</span>}
            {tool.hasCli && <span className="px-3 py-1.5 rounded-lg bg-amber-600/10 text-amber-400 text-sm border border-amber-600/20">CLI Tool</span>}
            {tool.hasSdk && <span className="px-3 py-1.5 rounded-lg bg-blue-600/10 text-blue-400 text-sm border border-blue-600/20">SDK</span>}
          </div>
        </div>

        {/* Integration Guide */}
        {guide && (
          <section className="mb-8">
            <h2 className="text-xl font-semibold mb-4">Integration Guide</h2>
            <div className="markdown-body p-6 rounded-xl border border-zinc-800 bg-zinc-900/30">
              <ReactMarkdown>{guide}</ReactMarkdown>
            </div>
          </section>
        )}

        {/* CLI Source */}
        {cli && (
          <section className="mb-8">
            <details className="group border border-zinc-800 rounded-xl overflow-hidden">
              <summary className="px-5 py-3 bg-zinc-900/50 hover:bg-zinc-800/80 cursor-pointer flex items-center justify-between transition">
                <span className="font-medium text-zinc-300">CLI Source Code ({tool.name}.js)</span>
                <svg className="w-4 h-4 text-zinc-500 group-open:rotate-180 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
              </summary>
              <div className="px-5 py-4 border-t border-zinc-800">
                <pre className="bg-zinc-950 rounded-lg p-4 overflow-x-auto text-sm text-zinc-300"><code>{cli}</code></pre>
              </div>
            </details>
          </section>
        )}
      </main>

      <footer className="border-t border-zinc-800 py-6 mt-12 text-center">
        <Link href="/tools" className="text-sm text-zinc-500 hover:text-violet-400 transition">Back to Tools Registry</Link>
      </footer>
    </div>
  );
}
