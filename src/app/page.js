import { getAllSkills, getAllTools, CATEGORIES, CATEGORY_COLORS, CATEGORY_ICONS } from '@/lib/skills';
import Link from 'next/link';

const IconMap = {
  Search: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
  TrendingUp: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>,
  PenTool: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>,
  BarChart3: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>,
  Rocket: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>,
  Target: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
  Lightbulb: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5"/><path d="M9 18h6"/><path d="M10 22h4"/></svg>,
};

export default function Home() {
  const skills = getAllSkills();
  const tools = getAllTools();

  const categoryGroups = {};
  for (const [cat, slugs] of Object.entries(CATEGORIES)) {
    categoryGroups[cat] = skills.filter(s => s.category === cat);
  }

  const toolCategories = {};
  tools.forEach(t => {
    if (!toolCategories[t.category]) toolCategories[t.category] = [];
    toolCategories[t.category].push(t);
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-violet-600 flex items-center justify-center font-bold text-sm">MS</div>
            <div>
              <h1 className="text-lg font-semibold">Marketing Skills</h1>
              <p className="text-xs text-zinc-500">AI Agent Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-6 text-sm text-zinc-400">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-violet-500"></span>
              {skills.length} Skills
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
              {tools.length} Tools
            </span>
            <Link href="/tools" className="px-3 py-1.5 rounded-md bg-zinc-800 hover:bg-zinc-700 transition text-zinc-300">
              Tools Registry
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <h2 className="text-3xl font-bold mb-2">Marketing Operations Hub</h2>
        <p className="text-zinc-400 text-lg max-w-2xl">
          {skills.length} AI agent skills across {Object.keys(CATEGORIES).length} categories, 
          plus {tools.length} tool integrations with CLIs, APIs, and MCP servers.
        </p>
      </section>

      {/* Skills by Category */}
      <main className="max-w-7xl mx-auto px-6 pb-20">
        {Object.entries(categoryGroups).map(([category, catSkills]) => {
          const colors = CATEGORY_COLORS[category];
          const iconName = CATEGORY_ICONS[category];
          const Icon = IconMap[iconName] || IconMap.Lightbulb;
          
          return (
            <section key={category} className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: colors.bg, color: colors.text }}>
                  <Icon />
                </div>
                <h3 className="text-xl font-semibold">{category}</h3>
                <span className="text-sm text-zinc-500">{catSkills.length} skills</span>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {catSkills.map(skill => (
                  <Link key={skill.slug} href={`/skills/${skill.slug}`}
                    className="group block p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800/80 hover:border-zinc-700 transition-all duration-200">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-zinc-100 group-hover:text-violet-400 transition-colors">
                        {skill.name}
                      </h4>
                      <span className="text-xs px-2 py-0.5 rounded-full whitespace-nowrap" style={{ background: colors.bg, color: colors.text }}>
                        {category}
                      </span>
                    </div>
                    <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed">
                      {skill.description.slice(0, 140)}{skill.description.length > 140 ? '...' : ''}
                    </p>
                    {skill.references.length > 0 && (
                      <div className="mt-2 flex items-center gap-1 text-xs text-zinc-600">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/></svg>
                        {skill.references.length} reference{skill.references.length > 1 ? 's' : ''}
                      </div>
                    )}
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-8 text-center text-sm text-zinc-600">
        Marketing Skills Dashboard — Built for AI Agents
      </footer>
    </div>
  );
}
