import { useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, ChartNoAxesColumn, Check, CircleCheck, FileText, ImageOff, Mail, ShieldCheck, Workflow } from 'lucide-react';
import { Link } from 'react-router';
import { demos, faqs, features, industries, process, roles, tools } from './agents/businessContent';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import '../pages/openbot.css';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const panel = 'min-w-0 rounded-2xl border border-(--ob-line) bg-white text-(--ob-ink)';
const control = 'h-auto min-h-11 max-w-full px-4 py-2 text-center text-sm leading-snug whitespace-normal';
const jump = 'ob-text-link inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold';
type Demo = (typeof demos)[number];
type Decision = 'Approved in demo' | 'Changes requested' | 'Escalated in demo';

function Photo({ path, className }: { path: string; className: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className={`${className} grid place-items-center bg-(--ob-sage) p-2 text-sm`}><span><ImageOff className="mx-auto mb-1 size-5" aria-hidden="true" />Image unavailable</span></div> :
    <img src={asset(path)} alt="" className={`${className} block w-full object-cover`} loading="lazy" decoding="async" onError={() => setFailed(true)} />;
}

function Heading({ id, label, children, intro }: { id: string; label: string; children: ReactNode; intro?: string }) {
  return <header className="ob-section-title">
    <p className="ob-kicker mb-3">{label}</p><h2 id={id} className="ob-heading max-w-4xl text-left">{children}</h2>
    {intro && <p className="ob-muted mt-4 max-w-2xl leading-relaxed">{intro}</p>}
  </header>;
}

function BuildButton() {
  return <Button asChild className={`${control} ob-light px-5 py-3 font-semibold`}><Link to="/wizard">Build Your AI Agent <ArrowUpRight aria-hidden="true" /></Link></Button>;
}

function Workspace({ demo, compact = false, decision, onDecision }: { demo: Demo; compact?: boolean; decision?: Decision; onDecision?: (d: Decision | undefined) => void }) {
  const [activity, setActivity] = useState(false);
  const status = useRef<HTMLParagraphElement>(null);
  const max = Math.max(...demo.rows.map(([, value]) => value));
  const decide = (d: Decision | undefined) => { onDecision?.(d); status.current?.focus(); };
  return <div className={`${panel} overflow-hidden`}>
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-(--ob-line) bg-(--ob-warm) px-4 py-3 sm:px-5">
      <p className="flex items-center gap-2 font-semibold"><Workflow size={18} aria-hidden="true" /> AMO AI Agent Workspace</p>
      <span className="rounded-full bg-(--ob-citrus) px-2.5 py-1 text-sm font-semibold">Illustrative demo</span>
    </div>
    <div className="grid gap-3 p-4 sm:p-5">
      <p className="w-fit rounded-xl bg-(--ob-ink) px-3 py-2.5 text-sm text-white">{demo.prompt}</p>
      <div className={`grid gap-3 ${compact ? '' : 'lg:grid-cols-2'}`}>
        <div className="min-w-0 rounded-xl border border-(--ob-line) p-3 sm:p-4">
          <p className="mb-3 font-semibold">{demo.name} Agent — Task progress</p>
          <ol className="space-y-2">{demo.steps.map(step => <li key={step} className="flex items-start gap-2 text-sm"><CircleCheck className="mt-0.5 size-4 shrink-0 text-(--ob-accent)" aria-label="Sample step complete" />{step}</li>)}</ol>
          <dl className="mt-4 grid grid-cols-2 gap-2">{demo.metrics.map(([label, value]) => <div key={label} className="min-w-0 rounded-lg bg-(--ob-lighter) p-2.5 sm:p-3"><dt className="text-sm">{label}</dt><dd className="mt-1 text-2xl font-semibold">{value}</dd></div>)}</dl>
        </div>
        {!compact && <figure className="min-w-0 rounded-xl bg-(--ob-lighter) p-3 sm:p-4">
          <figcaption className="mb-3 flex items-center gap-2 font-semibold"><ChartNoAxesColumn size={18} aria-hidden="true" /> Sample report</figcaption>
          <dl className="grid gap-2.5">{demo.rows.map(([label, value]) => <div key={label}>
            <div className="mb-1 flex items-center justify-between gap-2 text-sm"><dt>{label}</dt><dd className="font-semibold">{value}</dd></div>
            <svg aria-hidden="true" viewBox="0 0 100 8" preserveAspectRatio="none" className="block h-2 w-full overflow-hidden rounded-full"><rect width="100" height="8" fill="var(--ob-sage)" /><rect width={value / max * 100} height="8" fill="var(--ob-accent)" /></svg>
          </div>)}</dl>
          <p className="ob-muted mt-3 text-sm">{demo.report}</p>
        </figure>}
      </div>
      <div className="rounded-xl bg-(--ob-sand) p-3 sm:p-4">
        <p ref={status} tabIndex={-1} role="status" className="flex items-center gap-2 font-semibold focus-visible:outline-2"><ShieldCheck size={18} className="shrink-0" aria-hidden="true" />{decision || 'Ready for human review'}</p>
        <p className="mt-1 text-sm">{compact ? 'Review the email drafts before sending.' : decision === 'Changes requested' ? 'The sample stays in the review queue for edits.' : decision === 'Escalated in demo' ? 'The sample was marked for staff review.' : decision ? 'Your decision is recorded for this demo only.' : 'Review the sample output before approving or asking for changes.'} No external actions have been performed.</p>
        {onDecision && <div className="mt-3 flex flex-wrap gap-2">
          {decision ? <Button type="button" variant="outline" className={control} onClick={() => decide(undefined)}>Reset review</Button> : <>
            <Button type="button" className={`${control} ob-primary`} onClick={() => decide('Approved in demo')}>Approve in demo</Button>
            <Button type="button" variant="outline" className={control} onClick={() => decide('Changes requested')}>Request changes</Button>
            <Button type="button" variant="outline" className={control} onClick={() => decide('Escalated in demo')}>Escalate</Button>
          </>}
        </div>}
      </div>
      {!compact && <>
        <Button type="button" variant="outline" className={`${control} w-fit`} aria-expanded={activity} aria-controls={`agent-activity-${demo.id}`} onClick={() => setActivity(!activity)}><FileText aria-hidden="true" /> {activity ? 'Hide activity history' : 'Show activity history'}</Button>
        <ul id={`agent-activity-${demo.id}`} hidden={!activity} className="rounded-xl bg-(--ob-warm) p-3 text-sm">
          {demo.steps.map((step, i) => <li key={step} className="py-1">0{i + 1} · {step} — fictional record</li>)}<li className="py-1">04 · {decision || 'Awaiting review'}</li>
        </ul>
      </>}
    </div>
  </div>;
}

function TaskDemo() {
  const [decisions, setDecisions] = useState<Partial<Record<Demo['id'], Decision>>>({});
  return <section id="agent-demo" className="ob-section ob-dark" aria-labelledby="agent-demo-title">
    <div className="ob-wrap">
      <Heading id="agent-demo-title" label="Interactive demonstration" intro="Select a department to explore a task with fictional data. Try a review decision or inspect the activity history.">See your AI agents in action.</Heading>
      <Tabs defaultValue="sales" className="mt-7 gap-3">
        <TabsList aria-label="Departments" className="grid h-auto w-full grid-cols-2 gap-1 rounded-xl bg-(--ob-sage) p-2 sm:grid-cols-5">
          {demos.map(({ id, name }) => <TabsTrigger key={id} value={id} className="h-auto min-h-11 min-w-0 rounded-lg px-2 py-2 text-sm whitespace-normal text-(--ob-ink)! motion-reduce:transition-none data-[state=active]:bg-(--ob-ink)! data-[state=active]:text-white!">{name}</TabsTrigger>)}
        </TabsList>
        {demos.map(demo => <TabsContent key={demo.id} value={demo.id} className="min-w-0">
          <Workspace demo={demo} decision={decisions[demo.id]} onDecision={d => setDecisions(old => ({ ...old, [demo.id]: d }))} />
        </TabsContent>)}
      </Tabs>
    </div>
  </section>;
}

function Mark({ slug }: { slug: string | null }) {
  if (!slug) return <Mail className="size-5 shrink-0" aria-hidden="true" />;
  return <img src={asset(`solutions-stack/${slug}.svg`)} alt="" className="size-5 shrink-0 object-contain" onError={e => { e.currentTarget.hidden = true; }} />;
}

const workflow = [
  ['New enquiry', 'A customer asks for two-bedroom homes near transit.'],
  ['Qualify the request', 'A sales assistant records the budget and preferred area.'],
  ['Prepare a shortlist', 'A search assistant finds matching listings and explains why they fit.'],
  ['Review the viewing request', 'A scheduling assistant drafts a request. The property team approves it before anything is sent.'],
];

export default function AgentsPage() {
  return <div className="ob-page">
    <section className="ob-hero" aria-labelledby="agents-title">
      <div className="ob-wrap grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12 lg:py-20">
        <div className="min-w-0">
          <p className="ob-kicker mb-5">AI agents for growing businesses</p>
          <h1 id="agents-title" className="ob-headline text-pretty lg:text-[clamp(3.3rem,5.8vw,5.8rem)]!">Less manual work. <em className="block">More business done.</em></h1>
          <p className="ob-editorial mt-6 max-w-xl leading-relaxed sm:text-lg">Give your business AI agents that research information, manage enquiries, prepare reports and automate everyday tasks.</p>
          <p className="mt-3 max-w-xl text-(--ob-sage)">Start with one task. Connect your existing tools. Expand as your business grows.</p>
          <div className="mt-7 flex flex-wrap gap-3"><BuildButton /><Button asChild variant="outline" className={`${control} ob-outline px-5 py-3`}><Link to="#agent-types" reloadDocument>Explore Use Cases <ArrowDown aria-hidden="true" /></Link></Button></div>
          <p className="mt-4 text-sm text-(--ob-sage)">Connected to your business. Designed around your needs. With people in control.</p>
        </div>
        <div className="min-w-0"><Workspace demo={demos[0]} compact /><Link className={`${jump} mt-2`} to="#agent-demo" reloadDocument>Try the workspace <ArrowDown size={16} aria-hidden="true" /></Link></div>
      </div>
    </section>
    <section className="ob-section ob-warm" aria-labelledby="agent-definition-title">
      <div className="ob-wrap">
        <Heading id="agent-definition-title" label="What is an AI agent?" intro="An AI agent can look up information, make recommendations and carry out permitted tasks using connected tools.">A digital assistant with a specific job.</Heading>
        <ol className="mt-7 grid gap-3 sm:grid-cols-3">
          {[['Give it a task', 'Ask it to prepare a report, research competitors or review enquiries.'], ['Let it work', 'It uses approved information and connected software.'], ['Review the result', 'See what it did and approve important actions when required.']].map(([name, body], i) => <li key={name} className={`${panel} p-5`}><p className="mb-3 text-sm font-semibold text-(--ob-accent)">0{i + 1}</p><h3 className="ob-subheading">{name}</h3><p className="ob-muted mt-2 text-sm">{body}</p></li>)}
        </ol>
      </div>
    </section>
    <section id="agent-types" className="ob-section" aria-labelledby="agent-types-title">
      <div className="ob-wrap">
        <Heading id="agent-types-title" label="Eight practical roles" intro="These are examples of custom agents. We scope the job, tools and review rules with you before building.">AI agents for every part of your business.</Heading>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {roles.map(([id, name, body, example]) => <article key={id} className={`${panel} flex flex-col overflow-hidden`}>
            <Photo path={`agents/${id}.webp`} className="aspect-[16/11]" />
            <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5"><h3 className="ob-subheading">{name}</h3><p className="ob-muted text-sm leading-relaxed">{body}</p><p className="mt-auto rounded-lg bg-(--ob-warm) p-3 text-sm"><strong>Example:</strong> {example}</p></div>
          </article>)}
        </div>
      </div>
    </section>
    <TaskDemo />
    <section className="ob-section ob-warm" aria-labelledby="agent-features-title">
      <div className="ob-wrap">
        <Heading id="agent-features-title" label="Core features" intro="Choose the capabilities the task calls for. Not every agent needs memory, a schedule or access to several tools.">Everything an agent needs to do useful work.</Heading>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
          {features.map(([name, body, example], i) => <article key={name} className={`min-w-0 rounded-xl p-4 sm:p-5 ${i % 3 === 0 ? 'bg-(--ob-sage) lg:col-span-5' : i % 3 === 1 ? 'bg-white lg:col-span-4' : 'bg-(--ob-sand) lg:col-span-3'}`}>
            <p className="mb-2 text-sm font-semibold text-(--ob-accent)">{String(i + 1).padStart(2, '0')}</p><h3 className="ob-subheading">{name}</h3><p className="mt-2 text-sm">{body}</p><p className="ob-muted mt-2 text-sm"><strong>Example:</strong> {example}</p>
          </article>)}
        </div>
      </div>
    </section>
    <section id="system-diagram" className="ob-section bg-(--ob-sage)" aria-labelledby="agent-workflow-title">
      <div className="ob-wrap">
        <Heading id="agent-workflow-title" label="An example from real estate" intro="A property enquiry can become a shortlist and a draft viewing request. For simpler jobs, one agent and a short workflow may be enough.">One business goal. A connected team.</Heading>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{workflow.map(([name, body], i) => <li key={name} className={`${panel} p-4 sm:p-5`}>
          <div className="mb-3 flex justify-between gap-2 text-sm font-semibold text-(--ob-accent)"><span>0{i + 1}</span>{i < workflow.length - 1 ? <ArrowRight size={17} aria-hidden="true" /> : <ShieldCheck size={17} aria-hidden="true" />}</div><h3 className="ob-subheading">{name}</h3><p className="ob-muted mt-2 text-sm">{body}</p>
        </li>)}</ol>
        <p className="ob-muted mt-4 text-sm">Illustrative workflow. The property team retains control of the final request.</p>
      </div>
    </section>
    <section className="ob-section" aria-labelledby="agent-industries-title">
      <div className="ob-wrap">
        <Heading id="agent-industries-title" label="Industry use cases">Start with work your team recognizes.</Heading>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map(([name, body, photo], i) => <article key={name} className={`${panel} overflow-hidden`}>
            {i < 4 && <Photo path={`industries/${photo}.webp`} className="aspect-[16/10]" />}
            <div className="p-4 sm:p-5"><h3 className="ob-subheading">{name}</h3><p className="ob-muted mt-2 text-sm">{body}</p></div>
          </article>)}
        </div>
        <Link className={`${jump} mt-4`} to="/industries">Explore all industries <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
    <section className="ob-section ob-warm" aria-labelledby="agent-integrations-title">
      <div className="ob-wrap">
        <Heading id="agent-integrations-title" label="Connected tools" intro="We connect only the software and data the job calls for, and confirm compatibility and permissions before building.">Work with the tools you already use.</Heading>
        <div className="mt-8 grid items-center gap-4 lg:grid-cols-[.75fr_auto_1.25fr]">
          <div className="rounded-xl bg-(--ob-ink) p-5 text-white"><p className="flex items-center gap-2 font-semibold"><Workflow size={20} aria-hidden="true" /> Your AI agent</p><p className="mt-2 text-sm">One defined job, approved information and clear rules for when to ask a person.</p></div>
          <ArrowRight className="mx-auto rotate-90 lg:rotate-0" aria-hidden="true" />
          <ul className="grid gap-2 sm:grid-cols-2">{tools.map(([name, purpose, slug]) => <li className={`${panel} flex items-start gap-3 p-3`} key={name}><Mark slug={slug} /><span><strong className="block">{name}</strong><span className="ob-muted text-sm">{purpose}</span></span></li>)}</ul>
        </div>
      </div>
    </section>
    <section className="ob-section" aria-labelledby="agent-tech-title">
      <div className="ob-wrap">
        <Heading id="agent-tech-title" label="Technology">Intelligent agents. Connected to your business.</Heading>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[['Mastra', 'mastra', 'The intelligence behind the work', 'Specialized agents use approved sources and tools. Defined workflows handle predictable steps and pause for review when configured.', 'https://mastra.ai/docs/agents/overview'], ['CopilotKit', 'copilotkit', 'The experience your team uses', 'Displays conversations, progress, reports, forms and review controls inside the workspace.', 'https://docs.copilotkit.ai/mastra']].map(([name, slug, subtitle, detail, url]) => <article key={name} className={`${panel} bg-(--ob-warm) p-5 sm:p-7`}>
            <h3 className="ob-subheading flex items-center gap-2"><Mark slug={slug} />{name}</h3><p className="mt-4 font-semibold">{subtitle}</p><p className="ob-muted mt-2">{detail}</p><Link className={`${jump} mt-2`} to={url}>Explore {name} <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </article>)}
        </div>
        <ul aria-label="Supporting technologies" className="mt-4 flex flex-wrap gap-2">{[['OpenAI', 'openai'], ['Claude', 'claude'], ['Gemini', 'gemini'], ['Vercel', 'vercel'], ['Railway', 'railway']].map(([name, slug]) => <li className="flex items-center gap-2 rounded-full border border-(--ob-line) px-3 py-2 text-sm font-semibold" key={slug}><Mark slug={slug} />{name}</li>)}</ul>
      </div>
    </section>
    <section className="ob-section ob-dark" aria-labelledby="agent-control-title">
      <div className="ob-wrap grid items-start gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <div><Heading id="agent-control-title" label="Keep your business in control" intro="Define what agents can access, which tasks they can perform and when they need your approval. These controls are configured and tested for each project.">AI does the work. You make the decisions.</Heading>
          <Button asChild className={`${control} ob-light mt-5`}><Link to="#agent-demo" reloadDocument>Try a sample approval <ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>
        <dl className={`${panel} divide-y divide-(--ob-line) overflow-hidden`}>{[['Permissions', 'Sales agents see only the customer records you authorize.'], ['Human approvals', 'Review an email before it can be sent.'], ['Business rules', 'Set limits for discounts and refunds.'], ['Activity records', 'Check which tasks were performed.'], ['Escalation', 'Send complex requests to a member of staff.']].map(([name, body]) => <div key={name} className="grid gap-1 p-4 sm:grid-cols-[1fr_1.9fr] sm:gap-3"><dt className="flex items-start gap-2 font-semibold"><Check className="mt-1 size-4 shrink-0 text-(--ob-accent)" aria-hidden="true" />{name}</dt><dd className="ob-muted text-sm">{body}</dd></div>)}</dl>
      </div>
    </section>
    <section className="ob-section" aria-labelledby="agent-work-title">
      <div className="ob-wrap">
        <Heading id="agent-work-title" label="Our work" intro="Portfolio work and product concepts. These editorial covers are not product screenshots.">Three ways to apply AI.</Heading>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[['MDE AI', 'Concept', 'Conversational property and destination discovery.', 'estate'], ['iPix', 'Documented concept', 'Creative planning for fashion photo and video shoots.', 'fashion'], ['StartupAI', 'Portfolio project', 'Market research, business planning and launch strategy.', 'startup']].map(([name, label, detail, photo]) => <article key={name} className={`${panel} overflow-hidden`}><Photo path={`industries/${photo}.webp`} className="aspect-[16/9]" /><div className="p-4 sm:p-5"><p className="mb-1 text-sm font-semibold text-(--ob-accent)">{label}</p><h3 className="ob-subheading">{name}</h3><p className="ob-muted mt-2 text-sm">{detail}</p></div></article>)}
        </div>
        <Link className={`${jump} mt-4`} to="/projects">View AMO AI projects <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
    <section className="ob-section ob-warm" aria-labelledby="agent-process-title">
      <div className="ob-wrap">
        <Heading id="agent-process-title" label="Development process">Start with one task. Build from there.</Heading>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{process.map(([name, body], i) => <li key={name} className={`${panel} p-5`}><p className="mb-3 text-sm font-semibold text-(--ob-accent)">0{i + 1}</p><h3 className="ob-subheading">{name}</h3><p className="ob-muted mt-2 text-sm">{body}</p></li>)}</ol>
        <aside className="mt-6 rounded-2xl bg-(--ob-sage) p-4 sm:p-6" aria-label="Related AMO AI services">
          <h3 className="ob-subheading">Choose the right starting point.</h3>
          <ul className="mt-4 grid gap-4 sm:grid-cols-3">
            <li><strong>AI Chatbots help customers.</strong><p className="ob-muted mt-1 text-sm">For example, a website shopping assistant.</p><Link className={jump} to="/services/chatbot">Explore AI Chatbots <ArrowUpRight size={16} aria-hidden="true" /></Link></li>
            <li><strong>AI Agents complete tasks.</strong><p className="ob-muted mt-1 text-sm">For example, a weekly competitor report.</p><Link className={jump} to="#agent-demo" reloadDocument>Try an agent <ArrowDown size={16} aria-hidden="true" /></Link></li>
            <li><strong>OpenBot brings assistants together.</strong><p className="ob-muted mt-1 text-sm">For example, a workspace for sales and operations.</p><Link className={jump} to="/openbot">Explore OpenBot <ArrowUpRight size={16} aria-hidden="true" /></Link></li>
          </ul>
        </aside>
      </div>
    </section>
    <section className="ob-section" aria-labelledby="agents-faq-title">
      <div className="ob-wrap grid gap-6 lg:grid-cols-[.8fr_1.2fr]">
        <Heading id="agents-faq-title" label="FAQ">What to know before you start.</Heading>
        <Accordion type="single" collapsible>{faqs.map(([q, a]) => <AccordionItem key={q} value={q} className="border-(--ob-line)"><AccordionTrigger className="min-h-11 text-base">{q}</AccordionTrigger><AccordionContent className="ob-muted text-sm leading-relaxed">{a}</AccordionContent></AccordionItem>)}</Accordion>
      </div>
    </section>
    <section className="ob-section ob-dark" aria-labelledby="agents-final-title">
      <div className="ob-wrap grid items-end gap-6 lg:grid-cols-[1.2fr_.8fr]">
        <Heading id="agents-final-title" label="Talk to AMO AI">Build an AI agent around your business.</Heading>
        <div><p className="ob-editorial mb-5 text-(--ob-sage)">Tell us what keeps taking your team’s time. We’ll help you decide what to automate, what to review and where to start.</p><BuildButton /></div>
      </div>
    </section>
  </div>;
}
