const SITE_URL = 'https://www.amoai.ca';
const DEFAULT_DESCRIPTION =
  'AMO AI helps businesses discover, plan, and launch AI automation systems with an AI-powered wizard, client dashboard, and Supabase-backed workflows.';

const PAGE_NAMES: Record<string, string> = {
  '/solutions': 'AI Solutions',
  '/services/infographicv2': 'Premium AI Infographics',
  '/services/infographics': 'AI Infographics',
  '/services/ai-agents': 'AI Agent Services',
  '/services/chatbot': 'AI Chatbot Services',
  '/services/sales-crm': 'AI Sales CRM',
  '/services/crm': 'AI Sales CRM',
  '/services': 'AI Services for Growing Businesses',
  '/industries/e-commerce': 'AI for E-Commerce',
  '/industries/fashion': 'AI for Fashion',
  '/industries/travel': 'AI for Travel',
  '/industries': 'Industries',
  '/financial': 'AI for Financial Services',
  '/web-design': 'AI-Powered Web Design',
  '/web-apps': 'Web App Development',
  '/mvp-builder': 'MVP Builder',
  '/mvp-v2': 'MVP Builder',
  '/agents': 'AI Agents',
  '/ai-agents': 'AI Agents',
  '/chatbots': 'AI Chatbots',
  '/whatsapp-ai': 'WhatsApp AI',
  '/sales-crm': 'AI Sales CRM',
  '/projects': 'Projects',
  '/case-studies': 'Case Studies',
  '/process': 'Our Process',
  '/about': 'About',
  '/booking': 'Book a Consultation',
  '/style-guide': 'Style Guide',
  '/sections': 'Component Sections',
  '/sitemap': 'Sitemap',
  '/docs/supabase': 'Supabase Architecture',
  '/auth': 'Sign In',
  '/wizard/proposal': 'Project Proposal',
  '/wizard/processing': 'Preparing Your Project Brief',
  '/wizard': 'Project Brief Wizard',
  '/app': 'Client Dashboard',
  '/blog/ai-adoption-by-industry': 'AI Adoption by Industry',
};

function upsertMeta(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  const elements = document.head.querySelectorAll<HTMLMetaElement>(selector);
  if (elements.length === 0) {
    const element = document.createElement('meta');
    element.setAttribute(attribute, key);
    element.content = content;
    document.head.appendChild(element);
    return;
  }
  elements[0].content = content;
  for (let i = 1; i < elements.length; i += 1) {
    elements[i].remove();
  }
}

function updateCanonical(url: string) {
  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = url;
}

export function updateSeo(pathname: string) {
  const normalizedPath = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
  const matchedPath = Object.keys(PAGE_NAMES)
    .sort((a, b) => b.length - a.length)
    .find((path) => normalizedPath === path || normalizedPath.startsWith(`${path}/`));
  const pageName = matchedPath ? PAGE_NAMES[matchedPath] : undefined;
  const isOpenBot = normalizedPath === '/openbot';
  const title = isOpenBot
    ? 'Custom OpenBot Development & AI Coworkers — AMO AI'
    : pageName ? `${pageName} | AMO AI` : 'AMO AI — AI Agents & Automation';
  const description = isOpenBot
    ? 'Build your own AI workspace with customized assistants, business integrations and automation. OpenBot development for small and growing businesses.'
    : normalizedPath === '/services'
      ? 'Explore AI coworkers, chatbots, business automation and custom applications that help small and mid-sized businesses save time, serve customers and grow.'
      : DEFAULT_DESCRIPTION;
  const canonicalUrl = normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;

  document.title = title;
  updateCanonical(canonicalUrl);
  upsertMeta('meta[name="description"]', 'name', 'description', description);
  upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
  upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', 'AMO AI');
  upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
}
