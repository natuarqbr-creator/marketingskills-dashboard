import { getAllSkills, getSkillBySlug, CATEGORY_COLORS } from '@/lib/skills';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';

export async function generateStaticParams() {
  return getAllSkills().map(s => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const skill = getSkillBySlug(params.slug);
  return {
    title: skill ? `${skill.name} — Marketing Skills` : 'Skill Not Found',
    description: skill?.description || '',
  };
}

export default function SkillPage({ params }) {
  const skill = getSkillBySlug(params.slug);
  if (!skill) return <div className="p-12 text-center text-zinc-500">Skill not found</div>;

  const colors = CATEGORY_COLORS[skill.category] || {};

  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-4">
          <Link href="/" className="text-zinc-500 hover:text-zinc-300 transition">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-violet-600 flex items-center justify-center font-bold text-xs">MS</div>
            <span className="text-zinc-400">/</span>
            <h1 className="font-semibold">{skill.name}</h1>
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: colors.bg, color: colors.text }}>
              {skill.category}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-6 py-8">
        {/* Description */}
        <div className="mb-8 p-5 rounded-xl border border-zinc-800 bg-zinc-900/50">
          <p className="text-zinc-400 leading-relaxed">{skill.description}</p>
        </div>

        {/* Main content */}
        <div className="markdown-body">
          <ReactMarkdown>{skill.body}</ReactMarkdown>
        </div>

        {/* References */}
        {skill.references.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/></svg>
              References
            </h2>
            <div className="space-y-4">
              {skill.references.map(ref => (
                <details key={ref.name} className="group border border-zinc-800 rounded-xl overflow-hidden">
                  <summary className="px-5 py-3 bg-zinc-900/50 hover:bg-zinc-800/80 cursor-pointer flex items-center justify-between transition">
                    <span className="font-medium text-zinc-300">{ref.name}</span>
                    <svg className="w-4 h-4 text-zinc-500 group-open:rotate-180 transition-transform" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
                  </summary>
                  <div className="px-5 py-4 border-t border-zinc-800 markdown-body">
                    <ReactMarkdown>{ref.content}</ReactMarkdown>
                  </div>
                </details>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-zinc-800 py-6 mt-12 text-center">
        <Link href="/" className="text-sm text-zinc-500 hover:text-violet-400 transition">
          Back to Dashboard
        </Link>
      </footer>
    </div>
  );
}
