import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const skillsDir = path.join(process.cwd(), 'src/data/skills');
const toolsDir = path.join(process.cwd(), 'src/data/tools');

const CATEGORIES = {
  'SEO & Content': ['seo-audit', 'ai-seo', 'site-architecture', 'programmatic-seo', 'schema', 'content-strategy', 'aso'],
  'CRO': ['cro', 'signup', 'onboarding', 'popups', 'paywalls'],
  'Content & Copy': ['copywriting', 'copy-editing', 'cold-email', 'emails', 'social', 'video', 'image', 'sms'],
  'Paid & Measurement': ['ads', 'ad-creative', 'ab-testing', 'analytics'],
  'Growth & Retention': ['referrals', 'free-tools', 'churn-prevention', 'community-marketing', 'lead-magnets', 'co-marketing'],
  'Sales & GTM': ['revops', 'sales-enablement', 'launch', 'pricing', 'competitors', 'competitor-profiling', 'directory-submissions'],
  'Strategy': ['marketing-ideas', 'marketing-psychology', 'customer-research', 'product-marketing'],
};

const CATEGORY_ICONS = {
  'SEO & Content': 'Search',
  'CRO': 'TrendingUp',
  'Content & Copy': 'PenTool',
  'Paid & Measurement': 'BarChart3',
  'Growth & Retention': 'Rocket',
  'Sales & GTM': 'Target',
  'Strategy': 'Lightbulb',
};

const CATEGORY_COLORS = {
  'SEO & Content': { bg: '#dbeafe', text: '#1e40af', accent: '#3b82f6' },
  'CRO': { bg: '#dcfce7', text: '#166534', accent: '#22c55e' },
  'Content & Copy': { bg: '#fef3c7', text: '#92400e', accent: '#f59e0b' },
  'Paid & Measurement': { bg: '#ede9fe', text: '#5b21b6', accent: '#8b5cf6' },
  'Growth & Retention': { bg: '#fce7f3', text: '#9d174d', accent: '#ec4899' },
  'Sales & GTM': { bg: '#ffedd5', text: '#9a3412', accent: '#f97316' },
  'Strategy': { bg: '#e0e7ff', text: '#3730a3', accent: '#6366f1' },
};

export function getAllSkills() {
  const dirs = fs.readdirSync(skillsDir).filter(d => {
    const fullPath = path.join(skillsDir, d, 'SKILL.md');
    return fs.existsSync(fullPath);
  });

  return dirs.map(dir => {
    const filePath = path.join(skillsDir, dir, 'SKILL.md');
    const content = fs.readFileSync(filePath, 'utf-8');
    const { data, content: body } = matter(content);
    
    let category = 'Strategy';
    for (const [cat, skills] of Object.entries(CATEGORIES)) {
      if (skills.includes(dir)) { category = cat; break; }
    }

    const hasRefs = fs.existsSync(path.join(skillsDir, dir, 'references'));
    const refFiles = hasRefs ? fs.readdirSync(path.join(skillsDir, dir, 'references')).filter(f => f.endsWith('.md')) : [];

    return {
      slug: dir,
      name: data.name || dir,
      description: (data.description || '').replace(/^"|"$/g, ''),
      category,
      categoryColor: CATEGORY_COLORS[category],
      categoryIcon: CATEGORY_ICONS[category],
      body,
      references: refFiles,
    };
  }).sort((a, b) => a.name.localeCompare(b.name));
}

export function getSkillBySlug(slug) {
  const filePath = path.join(skillsDir, slug, 'SKILL.md');
  if (!fs.existsSync(filePath)) return null;
  
  const content = fs.readFileSync(filePath, 'utf-8');
  const { data, content: body } = matter(content);

  let category = 'Strategy';
  for (const [cat, skills] of Object.entries(CATEGORIES)) {
    if (skills.includes(slug)) { category = cat; break; }
  }

  const hasRefs = fs.existsSync(path.join(skillsDir, slug, 'references'));
  const refFiles = hasRefs ? fs.readdirSync(path.join(skillsDir, slug, 'references')).filter(f => f.endsWith('.md')) : [];
  const references = refFiles.map(f => {
    const refContent = fs.readFileSync(path.join(skillsDir, slug, 'references', f), 'utf-8');
    return { name: f.replace('.md', ''), content: refContent };
  });

  return {
    slug,
    name: data.name || slug,
    description: (data.description || '').replace(/^"|"$/g, ''),
    category,
    categoryColor: CATEGORY_COLORS[category],
    categoryIcon: CATEGORY_ICONS[category],
    body,
    references,
  };
}

export function getAllTools() {
  const registryPath = path.join(toolsDir, 'REGISTRY.md');
  if (!fs.existsSync(registryPath)) return [];
  const content = fs.readFileSync(registryPath, 'utf-8');
  
  const lines = content.split('\n').filter(l => l.startsWith('| ') && !l.startsWith('| Tool') && !l.startsWith('|---'));
  return lines.map(line => {
    const cols = line.split('|').map(c => c.trim()).filter(Boolean);
    if (cols.length < 7) return null;
    const hasCli = fs.existsSync(path.join(toolsDir, 'clis', `${cols[0]}.js`));
    return {
      name: cols[0],
      category: cols[1],
      hasApi: cols[2] === '✓',
      hasMcp: cols[3] === '✓',
      hasCli: hasCli,
      hasSdk: cols[5] === '✓',
      guide: cols[6]?.replace(/\[.*?\]\((.*?)\)/, '$1') || null,
    };
  }).filter(Boolean);
}

export function getToolCli(name) {
  const cliPath = path.join(toolsDir, 'clis', `${name}.js`);
  if (!fs.existsSync(cliPath)) return null;
  return fs.readFileSync(cliPath, 'utf-8');
}

export function getToolGuide(name) {
  const guidePath = path.join(toolsDir, 'integrations', `${name}.md`);
  if (!fs.existsSync(guidePath)) return null;
  return fs.readFileSync(guidePath, 'utf-8');
}

export { CATEGORIES, CATEGORY_ICONS, CATEGORY_COLORS };
