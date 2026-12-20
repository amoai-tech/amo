import { useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, CircleCheck, Globe2, LayoutGrid, ShieldCheck, Workflow } from 'lucide-react';
import { Link } from 'react-router';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Button } from '../ui/button';
import { AssessmentPreview, ClientPreview, HeroVisual, Mark, Photo, ProjectVisual, SecurityPreview, ServiceVisual, ValueCalculator, WorkspaceDemo, button, sheet } from './PremiumHomeVisuals';
import { faqs, industries, projects, services, stages } from './premiumHomeContent';
import '../../pages/openbot.css';

const jump = 'ob-text-link inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold';
const trust = [['OpenAI', 'openai'], ['Claude', 'claude'], ['Gemini', 'gemini'], ['CopilotKit', 'copilotkit'], ['Mastra', 'mastra'], ['Supabase', 'supabase'], ['Vercel', 'vercel']] as const;
const tech = [
  ['CopilotKit', 'Interactive AI applications', 'Show charts, forms, maps and approvals inside the software people use.', 'copilotkit', 'https://docs.copilotkit.ai/examples'],
  ['Mastra', 'Agents and workflows', 'Give assistants approved tools and clear instructions for business tasks.', 'mastra', 'https://mastra.ai/'],
  ['OpenBot', 'Custom AI workspaces', 'Bring specialized digital coworkers together in a workspace designed for your team.', null, '/openbot'],
  ['n8n', 'Connected automation', 'Move routine work between your existing business tools.', 'n8n', 'https://n8n.io/'],
] as const;
const groups = [
  ['AI intelligence', [['OpenAI', 'openai'], ['Claude', 'claude'], ['Gemini', 'gemini']]],
  ['Applications & data', [['React', 'react'], ['Vite', null], ['Next.js', null], ['Supabase', 'supabase']]],
  ['Infrastructure', [['Vercel', 'vercel'], ['Railway', 'railway']]],
  ['Business integrations', [['Stripe', 'stripe'], ['WhatsApp', 'whatsapp'], ['Cloudinary', 'cloudinary']]],
] as const;

function Heading({ id, label, children, intro }: { id: string; label: string; children: ReactNode; intro?: string }) {
  return <header className="ob-section-title"><p className="ob-kicker mb-3">{label}</p><h2 id={id} className="ob-heading max-w-4xl text-left">{children}</h2>{intro && <p className="ob-muted mt-4 max-w-2xl leading-relaxed [.ob-dark_&]:text-(--ob-sage)">{intro}</p>}</header>;
}

function Wizard({ label = 'Start Your Project' }: { label?: string }) {
  return <Button asChild className={`${button} ob-light px-5 py-3 font-semibold`}><Link to="/wizard">{label}<ArrowUpRight aria-hidden="true" /></Link></Button>;
}

function Hero() {
  return <>
    <section className="ob-hero" aria-labelledby="home-title">
      <div className="ob-wrap grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:gap-12 lg:py-20">
        <div className="min-w-0">
          <p className="ob-kicker mb-5">AI Strategy · Design · Development</p>
          <h1 id="home-title" className="ob-headline max-w-3xl text-pretty lg:text-[clamp(4.5rem,6.12vw,5.5rem)]!">We build AI that <em className="block">works for your business.</em></h1>
          <p className="ob-editorial mt-6 max-w-xl leading-relaxed sm:text-lg">Intelligent applications, AI agents and automation that help your business grow, work smarter and deliver better customer experiences.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Wizard /><Button asChild variant="outline" className={`${button} ob-outline px-5 py-3`}><Link to="#home-work" reloadDocument>Explore Our Work <ArrowDown aria-hidden="true" /></Link></Button></div>
          <p className="mt-5 text-sm text-(--ob-sage)">Custom software · Connected systems · Intelligent automation</p>
        </div>
        <HeroVisual />
      </div>
    </section>
    <section className="ob-warm border-b border-(--ob-line) py-5" aria-label="Technology we build with">
      <div className="ob-wrap flex flex-wrap items-center gap-x-6 gap-y-3">
        <p className="text-sm font-semibold text-(--ob-accent)">Technology we build with</p>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-3">{trust.map(([name, slug]) => <li className="flex items-center gap-1.5 text-sm font-semibold" key={slug}><Mark slug={slug} />{name}</li>)}</ul>
      </div>
    </section>
  </>;
}

function Services() {
  return <section id="capabilities" className="ob-section ob-dark" aria-labelledby="home-services-title">
    <div className="ob-wrap">
      <Heading id="home-services-title" label="Six core services" intro="Start with a customer or team challenge. We’ll help you choose what to build first.">Everything you need to build an intelligent business.</Heading>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">{services.map((s, i) => <article key={s.to} className={`${sheet} flex flex-col p-4 sm:p-5 ${i % 4 === 0 || i % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5'}`}>
        <div className={`rounded-lg p-2.5 sm:p-3 ${i % 3 === 0 ? 'bg-(--ob-sage)' : i % 3 === 1 ? 'bg-(--ob-warm)' : 'bg-(--ob-sand)'}`}><ServiceVisual kind={s.visual} /></div>
        <p className="mt-4 mb-2 text-sm font-semibold text-(--ob-accent)">{String(i + 1).padStart(2, '0')} / {s.category}</p><h3 className="ob-subheading">{s.title}</h3><p className="mt-2">{s.copy}</p><p className="ob-muted mt-2 text-sm"><strong>Example:</strong> {s.example}</p><p className="mt-3 text-sm font-semibold">{s.tags}</p><Link to={s.to} className={`${jump} mt-auto pt-2`} aria-label={`Learn more about ${s.title}`}>Learn more <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </article>)}</div>
    </div>
  </section>;
}

function Work({ onDemo }: { onDemo: (value: string) => void }) {
  return <section id="home-work" className="ob-section ob-warm" aria-labelledby="home-work-title">
    <div className="ob-wrap">
      <Heading id="home-work-title" label="Featured projects" intro="Portfolio work and documented concepts. The interfaces shown here are illustrative, not actual screenshots or verified live features.">Real products. Real intelligence.</Heading>
      <div className="mt-8 grid gap-4">{projects.map(({ title, field, status, visual, problem, solution, to }, i) => <article key={title} className={`grid min-w-0 items-center gap-5 rounded-xl border border-(--ob-line) p-4 sm:p-7 lg:grid-cols-2 lg:gap-10 ${i % 2 ? 'bg-(--ob-sand)' : 'bg-white'}`}>
        <div className={i % 2 ? 'lg:order-2' : ''}><p className="mb-2 text-sm font-semibold text-(--ob-accent)">{field} · {status}</p><h3 className="ob-story-title">{title}</h3><p className="mt-3 text-sm"><strong>Problem:</strong> {problem}</p><p className="ob-muted mt-2 text-sm"><strong>Direction:</strong> {solution}</p>
          {i === 0 ? <Button type="button" variant="outline" className={`${button} mt-3`} onClick={() => onDemo('estate')}>Try the property concept <ArrowDown aria-hidden="true" /></Button> : i === 1 ? <Link className={`${jump} mt-2`} to="/industries/fashion">Explore fashion applications <ArrowUpRight size={16} aria-hidden="true" /></Link> : <Link className={`${jump} mt-2`} to={to} reloadDocument>View portfolio project <ArrowUpRight size={16} aria-hidden="true" /></Link>}
        </div>
        <ProjectVisual kind={visual} />
      </article>)}</div>
    </div>
  </section>;
}

function Industries() {
  return <section className="ob-section" aria-labelledby="home-industries-title">
    <div className="ob-wrap">
      <Heading id="home-industries-title" label="Industry solutions">Your industry. Your challenges. Your AI solution.</Heading>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">{industries.map(([name, copy, photo, to], i) => <article className={`${sheet} overflow-hidden ${i % 3 === 0 ? 'lg:col-span-5' : i % 3 === 1 ? 'lg:col-span-4' : 'lg:col-span-3'}`} key={name}>
        <Photo path={`homepage/${photo}.webp`} className="aspect-[16/10] lg:h-52" /><div className="p-4 sm:p-5"><h3 className="ob-subheading">{name}</h3><p className="ob-muted mt-2 text-sm">{copy}</p><Link className={`${jump} mt-2`} to={to} aria-label={`Explore ${name} solutions`}>Explore solutions <ArrowUpRight size={16} aria-hidden="true" /></Link></div>
      </article>)}</div>
      <Link className={`${jump} mt-4`} to="/industries">See all industries <ArrowUpRight size={16} aria-hidden="true" /></Link>
    </div>
  </section>;
}

function WorkflowSection() {
  const flow = [
    ['Start with an enquiry', 'Website · WhatsApp · Email', Globe2],
    ['Understand what’s needed', 'AI agents · Approved information', Workflow],
    ['Prepare the next step', 'CRM · Support · Bookings · Analytics', LayoutGrid],
    ['Let a person decide', 'Human review · Approval', ShieldCheck],
  ] as const;
  return <section className="ob-section bg-(--ob-sage)" aria-labelledby="home-flow-title">
    <div className="ob-wrap">
      <Heading id="home-flow-title" label="How AI works" intro="For example, a new enquiry can become a draft follow-up without your team copying information between tools.">One intelligent system. Connected to your business.</Heading>
      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{flow.map(([name, detail, Icon], i) => <li className={`${sheet} p-4 sm:p-5`} key={name}><p className="mb-3 flex items-center justify-between text-(--ob-accent)"><Icon size={22} aria-hidden="true" />{i < flow.length - 1 ? <ArrowRight size={17} aria-hidden="true" /> : <Check size={17} aria-hidden="true" />}</p><h3 className="ob-subheading">{name}</h3><p className="ob-muted mt-2 text-sm">{detail}</p></li>)}</ol>
    </div>
  </section>;
}

function Technology() {
  return <section className="ob-section" aria-labelledby="home-tech-title">
    <div className="ob-wrap">
      <Heading id="home-tech-title" label="Technology" intro="We choose the tools the job requires. The finished experience should be simpler than the process it replaces.">Powerful technology. Simple business experiences.</Heading>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{tech.map(([name, intent, copy, slug, to]) => <article key={name} className={`${sheet} flex flex-col bg-(--ob-warm) p-4 sm:p-5`}><h3 className="ob-subheading flex items-center gap-2">{slug && <Mark slug={slug} />}{name}</h3><p className="mt-3 text-sm font-semibold">{intent}</p><p className="ob-muted mt-2 text-sm">{copy}</p><Link className={`${jump} mt-auto pt-2`} to={to}>Explore {name} <ArrowUpRight size={16} aria-hidden="true" /></Link></article>)}</div>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{groups.map(([purpose, items]) => <div className="min-w-0 rounded-lg bg-(--ob-lighter) p-3" key={purpose}><dt className="text-sm font-semibold">{purpose}</dt><dd className="mt-2 flex flex-wrap gap-x-3 gap-y-2">{items.map(([name, slug]) => <span className="flex items-center gap-1.5 text-sm" key={name}>{slug && <Mark slug={slug} />}{name}</span>)}</dd></div>)}</dl>
    </div>
  </section>;
}

export default function PremiumHomePage() {
  const [selected, setSelected] = useState('sales');
  const openDemo = (value: string) => { setSelected(value); const demo = document.getElementById('home-workspace'); demo?.focus({ preventScroll: true }); demo?.scrollIntoView({ block: 'start', behavior: 'instant' }); };
  return <div className="ob-page [--ob-warm:#f4f3ee] [&_.ob-wrap]:max-w-[80rem]">
    <Hero />
    <Services />
    <Work onDemo={openDemo} />
    <section id="home-workspace" tabIndex={-1} className="ob-section ob-dark" aria-labelledby="home-workspace-title">
      <div className="ob-wrap"><Heading id="home-workspace-title" label="Interactive demonstration" intro="Choose a task, inspect the result and try a review. All data is fictional; the demo does not connect to your tools or make changes.">See what AI can actually do for your business.</Heading><WorkspaceDemo selected={selected} onSelect={setSelected} /></div>
    </section>
    <Industries />
    <WorkflowSection />
    <section className="ob-section ob-warm" aria-labelledby="home-value-title"><div className="ob-wrap"><Heading id="home-value-title" label="Business value" intro="Estimate how much time your team could get back by automating a share of routine work.">What could automation save your business?</Heading><ValueCalculator /></div></section>
    <Technology />
    <section className="ob-section ob-dark" aria-labelledby="home-security-title">
      <div className="ob-wrap grid items-start gap-7 lg:grid-cols-[minmax(0,.9fr)_minmax(0,1.1fr)]">
        <div><Heading id="home-security-title" label="Security and human control" intro="Decide what assistants can access and when they need a person. These controls are configured and tested for each project.">Intelligent automation. You stay in control.</Heading><ul className="mt-5 space-y-3">{['Approve important actions before they happen.', 'Limit access to the business information each role needs.', 'Review activity and decisions in the workflow history.'].map(item => <li className="flex gap-2 text-sm" key={item}><Check className="mt-0.5 size-4 shrink-0 text-(--ob-citrus)" aria-hidden="true" />{item}</li>)}</ul></div>
        <SecurityPreview />
      </div>
    </section>
    <section id="how-we-work" className="ob-section ob-warm" aria-labelledby="home-process-title">
      <div className="ob-wrap"><Heading id="home-process-title" label="Development process">From business idea to intelligent solution.</Heading>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{stages.map(([title, copy, output], i) => <li className={`${sheet} p-4`} key={title}><p className="mb-3 flex justify-between text-sm font-semibold text-(--ob-accent)">0{i + 1}{i < stages.length - 1 && <ArrowRight size={16} aria-hidden="true" />}</p><h3 className="ob-subheading">{title}</h3><p className="ob-muted mt-2 text-sm">{copy}</p><p className="mt-3 rounded-md bg-(--ob-lighter) p-2 text-sm font-semibold">{output}</p></li>)}</ol>
        <Link className={`${jump} mt-4`} to="/process">Explore our process <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
    <section className="ob-section" aria-labelledby="home-assessment-title">
      <div className="ob-wrap grid items-center gap-7 lg:grid-cols-[.85fr_1.15fr]">
        <div><Heading id="home-assessment-title" label="AI business assessment" intro="Tell us how your business works and what’s slowing it down. The assessment helps turn that starting point into a practical next step.">Discover where AI can make a difference.</Heading><div className="mt-5"><Wizard label="Start Your AI Assessment" /></div></div>
        <AssessmentPreview />
      </div>
    </section>
    <section className="ob-section bg-(--ob-sage)" aria-labelledby="home-client-title">
      <div className="ob-wrap grid items-center gap-7 lg:grid-cols-[1.15fr_.85fr]">
        <div className="lg:order-2"><Heading id="home-client-title" label="Client experience" intro="Preview how a client dashboard could bring your project roadmap, milestones, deliverables and billing into one place. This is a planned product preview.">Your project. Complete visibility.</Heading></div>
        <ClientPreview />
      </div>
    </section>
    <section className="ob-section ob-warm" aria-labelledby="home-faq-title">
      <div className="ob-wrap grid gap-6 lg:grid-cols-[.8fr_1.2fr]"><Heading id="home-faq-title" label="FAQ">What to know before you start.</Heading><Accordion type="single" collapsible>{faqs.map(([q, a]) => <AccordionItem key={q} value={q} className="border-(--ob-line)"><AccordionTrigger className="min-h-11 text-base">{q}</AccordionTrigger><AccordionContent className="ob-muted text-sm leading-relaxed">{a}</AccordionContent></AccordionItem>)}</Accordion></div>
    </section>
    <section className="ob-section ob-dark" aria-labelledby="home-final-title">
      <div className="ob-wrap grid items-end gap-6 lg:grid-cols-[1.15fr_.85fr]"><Heading id="home-final-title" label="Start a project">Let’s build your intelligent business.</Heading><div><p className="ob-editorial mb-5 text-(--ob-sage)">Tell us what you want to achieve. We’ll help you identify the right AI solution and create a practical plan to build it.</p><Wizard /></div></div>
    </section>
  </div>;
}
