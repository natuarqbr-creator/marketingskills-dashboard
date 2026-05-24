import { getAllTools } from '@/lib/skills';
import Link from 'next/link';

export const metadata = {
  title: 'Tools Registry — Marketing Skills',
  description: '64+ marketing tool integrations with APIs, CLIs, MCP servers, and SDKs',
};

const catColors = {
  'Analytics': '#3b82f6', 'SEO': '#22c55e', 'Data Enrichment': '#f59e0b',
  'Data Aggregation': '#f59e0b', 'CRM': '#ec4899', 'Payments': '#8b5cf6',
  'Referral': '#14b8a6', 'Affiliate': '#14b8a6', 'Links': '#06b6d4',
  'Email': '#ef4444', 'Email/SMS': '#ef4444', 'Email/CRM': '#ef4444',
  'Newsletter': '#ef4444', 'SMS/Voice': '#f97316', 'SMS': '#f97316',
  'SMS/Email': '#f97316', 'Email Outreach': '#f43f5e', 'Ads': '#a855f7',
  'Automation': '#6366f1', 'CRO': '#22d3ee', 'A/B Testing': '#22d3ee',
  'Scheduling': '#84cc16', 'Forms': '#eab308', 'Messaging': '#0ea5e9',
  'Sales Engagement': '#e11d48', 'Partner Ecosystem': '#7c3aed',
  'Product Analytics': '#2563eb', 'Social': '#06b6d4', 'Video': '#dc2626',
  'Review': '#fbbf24',
};

export default function ToolsPage() {
  const tools = getAllTools();
  const categories = {};
  tools.forEach(t => {
    if (!categories[t.category]) categories[t.category] = [];
    categories[t.category].push(t);
  });

  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-4">
          <Link href="/" className="text-zinc-500 hover:text-zinc-300 transition">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-xs">TR</div>
            <h1 className="font-semibold">Tools Registry</h1>
          </div>
          <span className="text-sm text-zinc-500">{tools.length} integrations</span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Marketing Tool Integrations</h2>
          <p className="text-zinc-400">API endpoints, CLI tools, MCP servers, and SDKs for every marketing platform.</p>
        </div>

        <div className="flex flex-wrap gap-4 mb-8 p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 text-sm">
          <div className="flex items-center gap-1.5"><span className="w-5 h-5 rounded bg-violet-600/20 text-violet-400 flex items-center justify-center text-xs font-bold">A</span> API</div>
          <div className="flex items-center gap-1.5"><span className="w-5 h-5 rounded bg-emerald-600/20 text-emerald-400 flex items-center justify-center text-xs font-bold">M</span> MCP Server</div>
          <div className="flex items-center gap-1.5"><span className="w-5 h-5 rounded bg-amber-600/20 text-amber-400 flex items-center justify-center text-xs font-bold">C</span> CLI Tool</div>
          <div className="flex items-center gap-1.5"><span className="w-5 h-5 rounded bg-blue-600/20 text-blue-400 flex items-center justify-center text-xs font-bold">S</span> SDK</div>
        </div>

        {Object.entries(categories).map(([category, catTools]) => (
          <section key={category} className="mb-8">
            <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ background: catColors[category] || '#6b7280' }}></span>
              {category}
              <span className="text-sm text-zinc-500 font-normal">{catTools.length}</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
              {catTools.map(tool => (
                <Link key={tool.name} href={`/tools/${tool.name}`}
                  className="group p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800/80 hover:border-zinc-700 transition-all">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-zinc-200 group-hover:text-emerald-400 transition">{tool.name}</h4>
                  </div>
                  <div className="flex gap-1.5">
                    {tool.hasApi && <span className="w-6 h-6 rounded bg-violet-600/20 text-violet-400 flex items-center justify-center text-xs font-bold">A</span>}
                    {tool.hasMcp && <span className="w-6 h-6 rounded bg-emerald-600/20 text-emerald-400 flex items-center justify-center text-xs font-bold">M</span>}
                    {tool.hasCli && <span className="w-6 h-6 rounded bg-amber-600/20 text-amber-400 flex items-center justify-center text-xs font-bold">C</span>}
                    {tool.hasSdk && <span className="w-6 h-6 rounded bg-blue-600/20 text-blue-400 flex items-center justify-center text-xs font-bold">S</span>}
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </main>

      <footer className="border-t border-zinc-800 py-6 text-center">
        <Link href="/" className="text-sm text-zinc-500 hover:text-violet-400 transition">Back to Dashboard</Link>
      </footer>
    </div>
  );
}
