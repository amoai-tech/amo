import { useEffect, useRef, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import {
  ArrowDown, ArrowRight, BadgeCheck, Check, ClipboardCheck, Fingerprint, History,
  Layers3, Link2, MessageSquare, Network, Palette, Search, Server, ShieldCheck, Sparkles, Workflow,
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { MiniResult, ProductDemo, Workspace } from '../components/openbot/Workspace';
import { ApprovalVisual, EditorialPanel, PackageVisual } from '../components/openbot/EditorialVisuals';
import { CoworkerStories, WorkspaceStories } from '../components/openbot/ProductStories';
import { faqs, industries, packages, tools } from '../components/openbot/content';
import './openbot.css';

function SectionTitle({ label, title, intro }: { label: string; title: string; intro?: string }) {
  return (
    <div className="ob-section-title max-w-3xl">
      <p className="ob-kicker mb-3">{label}</p>
      <h2 className="ob-heading">{title}</h2>
      {intro && <p className="ob-muted mt-4 max-w-2xl leading-relaxed">{intro}</p>}
    </div>
  );
}

function ProjectLink({ children, variant = 'primary' }: { children: ReactNode; variant?: 'primary' | 'outline' | 'light' }) {
  return <Button asChild variant={variant === 'outline' ? 'outline' : 'default'} className={`ob-${variant} min-h-12 gap-3 px-5`}><Link to="/wizard">{children}<ArrowRight aria-hidden="true"/></Link></Button>;
}

const benefits = [
  ['Spend less time hunting for information', 'Ask in plain language and find answers in approved company knowledge.', MessageSquare],
  ['Hand off repeatable work', 'Let a coworker pull together research, summaries and first drafts.', Workflow],
  ['Keep the final say', 'Review the result before anything is sent, shared or published.', ClipboardCheck],
] as const;

const development = [
  ['Customize', 'Make the workspace yours.', 'Apply your brand, design assistants around real jobs and give people the interfaces they need to review work.', 'customize'],
  ['Connect', 'Bring your tools together.', 'Connect approved applications and data where access and APIs allow it. Decide what each coworker can use.', 'tools'],
  ['Automate', 'Make repeatable work easier.', 'Set up workflows with clear handoffs and approvals. We also help you evaluate hosting and licensing, train your team and plan support.', 'automate'],
] as const;

const controls = [
  ['Permissions', 'Decide who can see specific information and use each tool.', Fingerprint],
  ['Approvals', 'Require a person to review actions such as sending or publishing.', BadgeCheck],
  ['Activity history', 'Review available records of actions and decisions.', History],
  ['Hosting options', 'Assess hosting and model options against your requirements.', Server],
] as const;

const process = [
  ['Discover', 'Map a priority workflow, current tools and the result you want.', 'Workflow brief', Search],
  ['Customize', 'Design the workspace and define what each assistant should do.', 'Workspace prototype', Palette],
  ['Connect & Test', 'Connect agreed tools, test sample tasks and verify approval rules.', 'Tested workflows', Link2],
  ['Launch & Improve', 'Train your team, review feedback and plan what to improve next.', 'Launch and support plan', Sparkles],
] as const;

const industryImages: Record<string, [string, string]> = {
  estate: ['/openbot/estate.webp', 'Sunlit apartment with an arched window and pale oak floors'],
  fashion: ['/openbot/fashion.webp', 'Fabric swatches and garments in a fashion studio'],
  tourism: ['/openbot-lisbon.webp', 'Lisbon’s terracotta rooftops viewed from a hillside'],
  commerce: ['/openbot/commerce.webp', 'Sage carry-on suitcase against a warm studio backdrop'],
  professional: ['/openbot/team.webp', 'A small team gathers around a table to review plans'],
};

function IndustryExamples() {
  return (
    <Tabs defaultValue="estate" className="mt-8 gap-4">
      <TabsList aria-label="Industries" className="ob-industry-tabs flex h-auto w-full flex-wrap justify-start gap-2 bg-transparent p-0">
        {industries.map(({ id, label }) => <TabsTrigger key={id} value={id} className="ob-filter h-auto min-h-11 flex-none px-4">{label}</TabsTrigger>)}
      </TabsList>
      {industries.map(({ id, label, title, problem, solution, prompt, result, preview }) => (
        <TabsContent key={id} value={id} className="ob-portfolio">
          <figure className="ob-portfolio-image">
            <ImageWithFallback src={industryImages[id][0]} alt={industryImages[id][1]} loading="lazy" decoding="async"/>
            <figcaption><MiniResult data={preview}/></figcaption>
          </figure>
          <div className="ob-portfolio-copy">
            <p className="ob-kicker mb-3">{label}</p>
            <h3 className="ob-story-title mb-4">{title}</h3>
            <p className="ob-muted mb-3 leading-relaxed"><strong>Challenge:</strong> {problem}</p>
            <p className="leading-relaxed"><strong>Solution:</strong> {solution}</p>
            <blockquote className="ob-selected my-5 rounded-lg p-4 text-sm"><strong className="mb-1 block">Sample prompt</strong>“{prompt}”</blockquote>
            <p className="text-sm leading-relaxed"><strong>Example result:</strong> {result}</p>
          </div>
        </TabsContent>
      ))}
      <p className="ob-muted text-sm">Proposed solutions, not customer case studies. Each requires scoping, integrations and testing.</p>
    </Tabs>
  );
}

function IntegrationMap() {
  const hub = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = hub.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.inView = 'true';
      observer.disconnect();
    }, { threshold: 0.3 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return (
    <div className="ob-hub" ref={hub}>
      <div className="ob-hub-center"><Layers3 size={26} aria-hidden="true"/> Your AI workspace</div>
      <svg className="ob-hub-lines" viewBox="0 0 800 300" preserveAspectRatio="none" aria-hidden="true">
        <path d="M400 150 C290 150 240 42 115 42 M400 150 C290 150 240 114 115 114 M400 150 C290 150 240 186 115 186 M400 150 C290 150 240 258 115 258 M400 150 C510 150 560 42 685 42 M400 150 C510 150 560 114 685 114 M400 150 C510 150 560 186 685 186 M400 150 C510 150 560 258 685 258"/>
        <path className="ob-hub-flow" d="M400 150 C290 150 240 42 115 42 M400 150 C290 150 240 114 115 114 M400 150 C290 150 240 186 115 186 M400 150 C290 150 240 258 115 258 M400 150 C510 150 560 42 685 42 M400 150 C510 150 560 114 685 114 M400 150 C510 150 560 186 685 186 M400 150 C510 150 560 258 685 258"/>
      </svg>
      <ul className="ob-spokes">
        {tools.map(([label, Icon]) => <li key={label} className="ob-spoke"><Icon size={19} className="shrink-0" aria-hidden="true"/>{label}</li>)}
      </ul>
    </div>
  );
}

export default function OpenBotPage() {
  const { hash, key } = useLocation();
  useEffect(() => {
    if (hash !== '#use-cases' && hash !== '#openbot-demo') return;
    const target = document.getElementById(hash.slice(1));
    target?.focus({ preventScroll: true });
    target?.scrollIntoView();
  }, [hash, key]);

  return (
    <div className="ob-page">
      <section className="ob-hero">
        <div className="ob-wrap ob-hero-grid">
          <div className="min-w-0">
            <p className="ob-kicker mb-5 flex items-center gap-2"><Sparkles size={16} aria-hidden="true"/> Custom AI workspaces</p>
            <h1 className="ob-headline">Your Business.<br/><em>Your Own AI Team.</em></h1>
            <p className="ob-muted ob-editorial mt-6 max-w-xl text-base leading-relaxed sm:text-lg">We build customized AI workspaces that help your team research, organize information and complete everyday tasks. Start with one assistant and add more as your business grows.</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ProjectLink variant="light">Build Your AI Workspace</ProjectLink>
              <Button asChild variant="outline" className="ob-outline min-h-12 px-4"><Link to="#use-cases">Explore Use Cases <ArrowDown aria-hidden="true"/></Link></Button>
            </div>
          </div>
          <div className="min-w-0"><Workspace/></div>
        </div>
      </section>
      <div className="ob-proof border-y">
        <ul className="ob-wrap grid grid-cols-1 gap-4 py-5 sm:grid-cols-3 sm:gap-2">
          {([['Custom branding', Palette], ['Connected tools', Network], ['Human control', ShieldCheck]] as const).map(([label, Icon]) => <li key={label} className="flex items-center gap-2 text-sm font-semibold sm:justify-center"><Icon size={19} aria-hidden="true"/>{label}</li>)}
        </ul>
      </div>
      <section className="ob-section">
        <div className="ob-wrap ob-split">
          <figure className="ob-team-media"><ImageWithFallback src="/openbot/team.webp" alt="Three coworkers reviewing designs together at a studio worktable" width={1150} height={863} loading="lazy" decoding="async"/><figcaption>Built around the people doing the work.</figcaption></figure>
          <div>
            <SectionTitle label="What is OpenBot?" title="Give your team more time for meaningful work." intro="Bring AI assistants, company knowledge and connected tools together in a workspace built around your team."/>
            <ul className="ob-editorial-list mt-6">
              {benefits.map(([title, copy, Icon]) => <li key={title}><span className="ob-icon"><Icon size={20} aria-hidden="true"/></span><div><h3>{title}</h3><p className="ob-muted">{copy}</p></div></li>)}
            </ul>
          </div>
        </div>
      </section>
      <CoworkerStories/>
      <section id="openbot-demo" tabIndex={-1} className="ob-dark ob-section">
        <div className="ob-wrap"><SectionTitle label="Interactive demo" title="From a simple request to useful results." intro="Choose a department to see how an assistant prepares a result and asks for review."/><p className="ob-demo-note mt-5">Illustrative demo · fictional data · no external actions</p><ProductDemo/></div>
      </section>
      <WorkspaceStories/>
      <section className="ob-section ob-warm border-y">
        <div className="ob-wrap">
          <SectionTitle label="Custom development" title="Built for your business. Not someone else’s." intro="AMO AI designs the workspace, builds your assistants and tests your workflows with you before launch."/>
          <div className="ob-development mt-9">
            {development.map(([label, title, copy, kind], index) => <article className="ob-split" key={label}><EditorialPanel kind={kind}/><div><p className="ob-kicker mb-3">0{index + 1} / {label}</p><h3 className="ob-story-title">{title}</h3><p className="ob-muted mt-3 max-w-lg leading-relaxed">{copy}</p></div></article>)}
          </div>
        </div>
      </section>
      <section id="use-cases" tabIndex={-1} className="ob-section">
        <div className="ob-wrap"><SectionTitle label="Industry use cases" title="See what’s possible for your business." intro="Explore how different teams could use a workspace to solve an everyday problem."/><IndustryExamples/></div>
      </section>
      <section className="ob-section ob-warm border-y">
        <div className="ob-wrap ob-integration-section">
          <SectionTitle label="Integrations" title="Keep the tools you already love." intro="Connect approved business applications and information. Available integrations depend on your tools, permissions and project scope."/>
          <IntegrationMap/>
        </div>
      </section>
      <section className="ob-section">
        <div className="ob-wrap ob-split">
          <div>
            <SectionTitle label="Human control" title="AI does the work. You stay in control." intro="Configure access, approvals, activity records and hosting around your requirements."/>
            <ul className="ob-editorial-list mt-6">{controls.map(([title, copy, Icon]) => <li key={title}><span className="ob-icon"><Icon size={20} aria-hidden="true"/></span><div><h3>{title}</h3><p className="ob-muted">{copy}</p></div></li>)}</ul>
          </div>
          <ApprovalVisual/>
        </div>
      </section>
      <section className="ob-section ob-dark">
        <div className="ob-wrap">
          <SectionTitle label="Development process" title="From first idea to everyday impact."/>
          <ol className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.map(([title, copy, output, Icon], index) => <li key={title} className="ob-process"><div><span>0{index + 1}</span><Icon size={27} aria-hidden="true"/></div><h3 className="ob-subheading">{title}</h3><p className="ob-muted mt-2 leading-relaxed">{copy}</p><p className="mt-4 border-t pt-3 text-sm font-semibold">{output}</p></li>)}
          </ol>
        </div>
      </section>
      <section className="ob-section ob-warm border-b">
        <div className="ob-wrap">
          <SectionTitle label="Engagement packages" title="Start small. Build on what works." intro="Start with a focused pilot or scope a larger workspace. Every engagement is quoted based on the work involved."/>
          <div className="ob-grid mt-8">
            {packages.map(({ title, copy, items }, index) => <article key={title} className={`ob-package ob-package-${index} flex flex-col p-5 sm:p-7`}><PackageVisual count={index + 1}/><h3 className="ob-subheading">{title}</h3><p className="ob-muted mt-2 leading-relaxed">{copy}</p><p className="ob-package-example mt-4 text-sm">{['Example: one assistant that drafts lead follow-ups.', 'Example: sales and support coworkers with a shared knowledge library.', 'Example: a branded property concierge with listing and viewing workflows.'][index]}</p><ul className="mb-6 mt-5 grid gap-3 text-sm">{items.map((item) => <li key={item} className="flex gap-2"><Check size={16} className="shrink-0" aria-hidden="true"/>{item}</li>)}</ul><div className="mt-auto"><ProjectLink variant={index === 1 ? 'light' : 'outline'}>Discuss {title}</ProjectLink></div></article>)}
          </div>
          <p className="ob-muted mt-5 text-sm">Licensing, hosting and model usage may be additional. We confirm commercial terms and deployment requirements during discovery.</p>
        </div>
      </section>
      <section className="ob-section">
        <div className="ob-wrap grid gap-8 lg:grid-cols-12"><div className="lg:col-span-4"><SectionTitle label="FAQ" title="Common questions."/></div>
          <Accordion type="single" collapsible className="lg:col-span-8">
            {faqs.map(([question, answer]) => <AccordionItem key={question} value={question}><AccordionTrigger className="min-h-12 text-base font-semibold">{question}</AccordionTrigger><AccordionContent className="ob-muted max-w-2xl leading-relaxed">{answer}</AccordionContent></AccordionItem>)}
          </Accordion>
        </div>
      </section>
      <section className="ob-dark ob-section ob-close text-center">
        <div className="ob-wrap flex flex-col items-center"><SectionTitle label="Start a conversation" title="Let’s build something useful together." intro="Tell us about your business and the tasks you want to improve."/><div className="mt-8"><ProjectLink variant="light">Discuss Your AI Project</ProjectLink></div></div>
      </section>
    </div>
  );
}
