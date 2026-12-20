import { useState } from 'react';
import { Link } from 'react-router';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Layers3, MessageCircle, ShieldCheck, TrendingUp, Workflow } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import BusinessTechnologyStack from './solutions/BusinessTechnologyStack';
import { catalog, externalStories, faq, industries, process, workflows } from './solutions/editorialData';
import { action, darkFocus, Dashboard, DiscoveryConcept, focus, headline, kicker, panel, Photo, prose, section, SectionHeading, Workforce, wrap } from './solutions/EditorialVisuals';
import HeroPortfolio from './solutions/HeroPortfolio';
import SolutionsBento from './solutions/SolutionsBento';

const outcomes = [
  [TrendingUp, 'Grow revenue', 'Convert more opportunities into customers.', 'bg-amo-sage text-amo-emerald'],
  [Workflow, 'Work smarter', 'Automate repetitive tasks and connect your business.', 'bg-amo-powder text-amo-royal-blue'],
  [MessageCircle, 'Serve better', 'Deliver exceptional customer experiences.', 'bg-amo-lavender text-amo-violet'],
] as const;

const cta = `${action} ${darkFocus} bg-amo-champagne text-amo-charcoal hover:bg-amo-ivory`;
const ghost = `${action} ${darkFocus} border border-[#99b0a3] text-white hover:bg-[#31554a]`;
const textLink = `${focus} inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline decoration-[#859e8d] underline-offset-4 hover:decoration-current`;
const tools = ['OpenAI', 'Claude', 'Gemini', 'Mastra', 'LangGraph', 'CrewAI', 'CopilotKit', 'Supabase', 'pgvector', 'n8n', 'WhatsApp Business', 'Stripe', 'Cloudinary', 'React', 'Next.js', 'Vite', 'Vercel', 'Railway'];

function StartProject() {
  return <Link className={cta} to="/wizard">Start Your AI Project <ArrowUpRight className="size-4" aria-hidden="true" /></Link>;
}

function Hero() {
  return <>
    <section className="relative isolate bg-amo-forest pt-11 pb-6 text-amo-ivory sm:pt-13 sm:pb-8 lg:pt-14" aria-labelledby="solutions-page-title">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_0%,var(--color-amo-emerald),transparent_72%)]" />
      <div className="mx-auto mb-8 max-w-[900px] px-4 text-center sm:mb-10 sm:px-7">
        <p className={`${kicker} mb-4 flex items-center justify-center gap-2.5 tracking-[0.13em] text-[#e5d3b1] sm:mb-5 sm:tracking-[0.17em]`}><span className="hidden h-px w-5 shrink-0 bg-current sm:block" aria-hidden="true" />AI solutions for modern businesses<span className="hidden h-px w-5 shrink-0 bg-current sm:block" aria-hidden="true" /></p>
        <h1 id="solutions-page-title" className="font-['Playfair_Display',Georgia,serif] text-[clamp(2.375rem,5.85vw,5.5rem)] leading-[1.06] tracking-[-0.046em]">Intelligent systems.<br /><span className="text-[#e5d3b1]">Real business results.</span></h1>
        <p className={`${prose} mx-auto mt-4 max-w-[690px] text-base text-[#dce5dd] sm:mt-5 sm:text-lg lg:text-xl`}>AI agents, intelligent applications and connected workflows designed to help your business grow, work smarter and deliver exceptional customer experiences.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5 sm:mt-6 sm:gap-3"><StartProject /><a className={ghost} href="#flagship-solutions">Explore Solutions <ArrowDown className="size-4" aria-hidden="true" /></a></div>
      </div>
      <HeroPortfolio />
    </section>
    <section className="border-b border-[#d6ded5] bg-amo-ivory" aria-label="Business outcomes">
      <ul className={`${wrap} grid divide-y divide-[#c9d6cc] sm:grid-cols-3 sm:divide-x sm:divide-y-0`}>
        {outcomes.map(([Icon, title, text, tone], i) => <li key={title} className={`flex items-start gap-3 py-5 sm:py-6 ${i === 0 ? 'sm:pr-4 lg:pr-8' : 'sm:px-4 lg:px-8'}`}><span className={`grid size-10 shrink-0 place-items-center rounded-md ${tone}`}><Icon className="size-5" aria-hidden="true" /></span><div><h2 className="font-['Playfair_Display',Georgia,serif] text-xl leading-tight">{title}</h2><p className="mt-1 text-sm leading-relaxed text-[#45564c]">{text}</p></div></li>)}
      </ul>
    </section>
  </>;
}

function Flagships() {
  return <section id="flagship-solutions" className="scroll-mt-16 bg-[#f4f3ee] py-14 sm:py-18 lg:py-20" aria-labelledby="flagship-title">
    <div className="mx-auto w-full max-w-[1400px] px-4 sm:px-7 lg:px-8">
      <header className="mb-7 max-w-3xl sm:mb-9">
        <p className={`${kicker} mb-4 flex items-center gap-2 text-[#416154]`}><span className="h-px w-6 bg-current" aria-hidden="true" />01 / What we build</p>
        <h2 id="flagship-title" className={`${headline} max-w-[21ch]`}>Intelligent solutions for every part of your business.</h2>
        <p className={`${prose} mt-4 max-w-[66ch] text-base text-[#45564c] sm:text-lg`}>From intelligent assistants to connected business systems, we build AI solutions that solve real challenges and create lasting value.</p>
      </header>
      <SolutionsBento />
      <p className="mt-3 text-sm text-[#45564c]">Illustrative product concepts. Interfaces and sample data are not live.</p>
      <details className="group mt-6 rounded-lg border border-amo-champagne/55 bg-amo-champagne/12 px-4 sm:px-6">
        <summary className={`${focus} flex min-h-14 cursor-pointer list-none items-center justify-between gap-2 font-semibold [&::-webkit-details-marker]:hidden`}>Browse the complete AI solutions catalog <ChevronDown className="size-5 shrink-0 text-amo-terracotta group-open:rotate-180" aria-hidden="true" /></summary>
        <p className="border-t border-[#dce5dd] pt-4 text-sm text-[#45564c]">Core and advanced reflect how we organize our services, not market rankings.</p>
        <div className="grid gap-6 py-5 lg:grid-cols-2">{Object.entries(catalog).map(([key, list]) => <div key={key}><h3 className={`${kicker} mb-2 text-[#416154]`}>{key}</h3><dl className="divide-y divide-[#dce5dd]">{list.map(([label, value]) => <div key={label} className="py-2 text-sm"><dt className="font-semibold">{label}</dt><dd className="mt-0.5 text-[#45564c]">{value}</dd></div>)}</dl></div>)}</div>
      </details>
    </div>
  </section>;
}

const workflowTones = [
  { surface: 'bg-amo-slate/10', ink: 'text-amo-slate', selected: 'data-[state=active]:bg-amo-slate' },
  { surface: 'bg-amo-powder', ink: 'text-amo-royal-blue', selected: 'data-[state=active]:bg-amo-royal-blue' },
  { surface: 'bg-amo-sage', ink: 'text-amo-emerald', selected: 'data-[state=active]:bg-amo-emerald' },
  { surface: 'bg-amo-lavender', ink: 'text-amo-violet', selected: 'data-[state=active]:bg-amo-violet' },
] as const;

function WorkflowShowcase() {
  const [active, setActive] = useState<string>(workflows[0].name);
  return <section id="workflow-showcase" className={`${section} scroll-mt-16 bg-white`} aria-labelledby="workflow-heading">
    <div className={wrap}>
      <SectionHeading id="workflow-heading" label="02 / Interactive showcase" title="See intelligence in action.">What would you like to automate? Pick a business problem to see the request, the work and where your team steps in.</SectionHeading>
      <Tabs value={active} onValueChange={setActive} className="gap-0">
        <TabsList className="mb-4 grid h-auto w-full grid-cols-2 gap-1 rounded-lg border border-[#d6ded5] bg-[#eff3ed] p-1 sm:w-fit sm:grid-cols-4" aria-label="What would you like to automate?" onKeyDownCapture={(event) => {
          const keys = ['ArrowLeft', 'ArrowRight', 'Home', 'End'];
          if (!keys.includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
          const tabs = [...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
          const current = tabs.findIndex((tab) => tab === event.target);
          if (current < 0) return;
          event.preventDefault();
          event.stopPropagation();
          const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
          setActive(workflows[next].name);
          tabs[next].focus();
        }}>
          {workflows.map(({ name }, i) => <TabsTrigger key={name} value={name} className={`${focus} min-h-11 whitespace-normal rounded-md px-2 ${workflowTones[i].ink} ${workflowTones[i].selected} data-[state=active]:text-white sm:px-4`}>{name}</TabsTrigger>)}
        </TabsList>
        {workflows.map((item, index) => <TabsContent key={item.name} value={item.name} className={`${focus} data-[state=active]:grid data-[state=inactive]:hidden overflow-hidden rounded-lg border border-[#d6ded5] lg:grid-cols-[0.95fr_1.05fr]`}>
          <div className={`${workflowTones[index].surface} p-5 sm:p-8`}>
            <p className={`${kicker} ${workflowTones[index].ink}`}>Business request</p>
            <h3 className="mt-3 font-['Playfair_Display',Georgia,serif] text-3xl leading-tight sm:text-4xl">“{item.request}”</h3>
            <div className="mt-6 border-t border-current/25 pt-5"><p className={`${kicker} ${workflowTones[index].ink}`}>Expected business benefit</p><p className="mt-2 text-xl font-semibold">{item.benefit}</p><p className="mt-2 text-sm">Performance metric: {item.metric}</p></div>
          </div>
          <div className="p-5 sm:p-8">
            <p className={`${kicker} ${workflowTones[index].ink}`}>AI workflow</p>
            <ol className="mt-3 space-y-2">{item.steps.map((step, i) => <li key={step} className="flex items-center gap-3 rounded-md border border-amo-sage p-2 text-sm font-medium"><span className={`grid size-8 shrink-0 place-items-center rounded tabular-nums ${workflowTones[index].surface} ${workflowTones[index].ink}`}>0{i + 1}</span>{step}</li>)}</ol>
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed"><ShieldCheck className="mt-0.5 size-5 shrink-0" aria-hidden="true" />{item.review}</p>
            <p className="mt-3 text-sm text-[#45564c]"><strong>Connected tools:</strong> {item.tools.join(' · ')}</p>
          </div>
        </TabsContent>)}
      </Tabs>
      <p className="mt-3 text-sm text-[#45564c]">Interactive concept demonstration using predefined workflows. No live systems are connected.</p>
    </div>
  </section>;
}

const before = ['Manual customer inquiries', 'Repetitive administrative tasks', 'Scattered company information', 'Missed sales opportunities'];
const after = ['Intelligent customer assistants', 'Automated business workflows', 'Connected knowledge', 'Organized sales pipeline'];

function Transformation() {
  return <section className={`${section} bg-[#edf1e9]`} aria-labelledby="transformation-heading">
    <div className={wrap}>
      <SectionHeading id="transformation-heading" label="03 / Business transformation" title="From disconnected tools to an intelligent business.">Connect the work that already happens across your team instead of adding another tool in isolation.</SectionHeading>
      <div className="grid items-stretch gap-3 lg:grid-cols-[1fr_0.85fr_1fr]">
        {[before, after].map((list, i) => <div key={list[0]} className={`${panel} p-5 sm:p-7 ${i ? 'lg:col-start-3 lg:row-start-1' : ''}`}><p className={`${kicker} text-[#416154]`}>{i ? 'After' : 'Before'}</p><h3 className="mt-2 font-['Playfair_Display',Georgia,serif] text-2xl">{i ? 'Intelligent business' : 'Disconnected business'}</h3><ul className="mt-4 space-y-2.5">{list.map((value) => <li key={value} className="flex items-start gap-2 text-sm">{i ? <Check className="size-4 shrink-0" aria-hidden="true" /> : <span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#7d7053]" aria-hidden="true" />}{value}</li>)}</ul></div>)}
        <div className="order-0 row-start-2 grid place-content-center rounded-lg bg-[#1e3d36] p-5 text-center text-white lg:col-start-2 lg:row-start-1"><Layers3 className="mx-auto mb-3 size-7 text-[#e7d5b5]" aria-hidden="true" /><h3 className="font-semibold">AMO AI · Business intelligence layer</h3><p className="mt-2 text-sm text-[#dce5dd]">People + AI + data + connected workflows</p><ArrowRight className="mx-auto mt-3 size-5 rotate-90 text-[#e7d5b5] lg:rotate-0" aria-hidden="true" /></div>
      </div>
      <ul className="mt-4 grid gap-2 sm:grid-cols-3">{[['Growth', 'More opportunities'], ['Efficiency', 'Less manual work'], ['Experience', 'Better customer service']].map(([label, text]) => <li key={label} className="flex flex-wrap items-center gap-x-2 rounded-md border border-[#c8d6ca] bg-[#dce5dd] px-4 py-3 text-sm"><strong>{label}</strong><span>{text}</span></li>)}</ul>
    </div>
  </section>;
}

function Portfolio() {
  return <section className={`${section} bg-white`} aria-labelledby="portfolio-heading">
    <div className={wrap}>
      <SectionHeading id="portfolio-heading" label="04 / Product portfolio" title="Real products. Real capabilities.">See how conversational discovery and guided assessment can fit into a product experience.</SectionHeading>
      <article className="grid items-center gap-6 lg:grid-cols-2 lg:gap-12">
        <figure className="grid overflow-hidden rounded-lg border border-amo-royal-blue/25 bg-amo-powder">
          <div className="grid gap-2 p-3 sm:grid-cols-[0.85fr_1.15fr] sm:p-5">
            <div className="grid content-start gap-2 rounded-md bg-white p-3 text-sm"><p className="font-semibold text-amo-royal-blue">Property discovery</p><p className="rounded bg-amo-powder p-2">“Show me bright apartments near parks in Medellín.”</p><div className="overflow-hidden rounded border border-[#d6ded5]"><Photo file="solutions-stack/condo.webp" alt="Example sunlit apartment" className="aspect-[2/1]" /><p className="p-2 font-semibold">Example listing · Laureles</p></div></div>
            <svg viewBox="0 0 300 250" className="hidden h-full min-h-48 w-full rounded-md bg-[#d9e4d8] sm:block" role="img" aria-label="Illustrative street map with three example property locations">
              <path d="M190-10 165 65 183 132 153 190 136 260" fill="none" stroke="#aac9ca" strokeWidth="19" />
              <path d="M0 53 300 102 M0 110 300 156 M0 174 300 226 M44-10 73 160 61 260 M100-10 120 85 96 250 M227-5 207 250 M278-10 261 250 M0 205 150 222 260 164 300 176" fill="none" stroke="#faf9ef" strokeWidth="6" />
              <path d="M48 104 78 86 130 106 109 131Z M225 44 255 48 249 78 218 74Z" fill="#b9d0b8" />
              {[['85', '79'], ['130', '145'], ['215', '113']].map(([x,y], i) => <g key={x}><circle cx={x} cy={y} r="12" fill="#245345" stroke="white" strokeWidth="2"/><text x={x} y={y} dy="4" fill="white" textAnchor="middle" fontSize="12">{i + 1}</text></g>)}
            </svg>
          </div>
          <figcaption className="border-t border-[#d6ded5] px-4 py-3 text-sm">Property discovery concept · not an MDE AI screenshot</figcaption>
        </figure>
        <div><p className={`${kicker} text-[#416154]`}>Property discovery</p><h3 className={`${headline} mt-2`}>MDE AI</h3><p className={`${prose} mt-3 max-w-lg text-[#45564c]`}>A property discovery project. The concept illustrates how a conversational interface can help people narrow down options by asking for what they need.</p><a className={`${textLink} mt-2`} href="https://www.mdeai.co/">Visit MDE AI <ArrowUpRight className="size-4" aria-hidden="true" /></a></div>
      </article>
      <article className="mt-8 grid items-center gap-6 border-t border-[#dce5dd] pt-8 lg:mt-12 lg:grid-cols-2 lg:gap-12 lg:pt-12">
        <div className="lg:col-start-2 lg:row-start-1"><DiscoveryConcept /></div>
        <div className="lg:col-start-1 lg:row-start-1"><p className={`${kicker} text-[#416154]`}>Business assessment</p><h3 className={`${headline} mt-2`}>AMO AI Business Discovery</h3><p className={`${prose} mt-3 max-w-lg text-[#45564c]`}>The project wizard gathers business context and guides you through a structured assessment to shape a project brief.</p><Link className={`${textLink} mt-2`} to="/wizard">Try the project wizard <ArrowUpRight className="size-4" aria-hidden="true" /></Link></div>
      </article>
      <aside className="mt-10 rounded-lg border border-[#d6ded5] bg-[#f4f3ee] p-4 sm:p-6" aria-labelledby="external-stories">
        <h3 id="external-stories" className="font-['Playfair_Display',Georgia,serif] text-2xl">What other businesses have reported</h3>
        <p className="mt-2 text-sm text-[#45564c]">Independent examples. These outcomes were reported by the sources below and are not AMO AI client results.</p>
        <ul className="mt-3 divide-y divide-[#cbd7cc]">{externalStories.map(([name, implementation, result, source, url]) => <li key={name} className="grid gap-x-4 py-3 text-sm sm:grid-cols-[0.75fr_1.2fr_2fr_auto] sm:items-center"><strong>{name}</strong><span>{implementation}</span><span>{result}</span><a className={textLink} href={url} aria-label={`${source} case study on ${name}`}>{source} <ArrowUpRight className="size-4" aria-hidden="true" /></a></li>)}</ul>
      </aside>
    </div>
  </section>;
}

const industryAccents = ['border-amo-burgundy', 'border-amo-ocean', 'border-amo-slate', 'border-amo-caramel', 'border-amo-champagne', 'border-amo-terracotta'];

function Industries() {
  return <section className={`${section} bg-amo-forest text-amo-ivory`} aria-labelledby="industry-heading">
    <div className={wrap}><SectionHeading id="industry-heading" label="05 / Industry applications" title="AI solutions by industry." dark>The same capabilities solve different problems depending on your customers and the work your team does.</SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{industries.map(([file, title, text, url, alt], i) => <article key={file} className={`overflow-hidden rounded-lg border-t-4 bg-amo-ivory text-amo-forest ${industryAccents[i]}`}>
        <Photo file={`solutions-editorial/${file}.webp`} alt={alt} className="aspect-[4/3]" />
        <div className="px-4 pt-4 pb-3 sm:px-5"><h3 className="font-['Playfair_Display',Georgia,serif] text-2xl">{title}</h3><p className={`${prose} mt-1 text-[#45564c]`}>{text}</p>{url && <Link className={textLink} to={url} aria-label={`Explore ${title} solutions`}>Explore industry <ArrowUpRight className="size-4" aria-hidden="true" /></Link>}</div>
      </article>)}</div>
    </div>
  </section>;
}

const fields = [
  { name: 'Employees performing repetitive tasks', start: 5, max: 100, step: 1, format: (v: number) => `${v}` },
  { name: 'Weekly manual hours per employee', start: 10, max: 40, step: 1, format: (v: number) => `${v}h` },
  { name: 'Hourly employee cost (USD)', start: 30, max: 200, step: 1, format: (v: number) => `$${v}` },
  { name: 'Assumed automation percentage', start: 50, max: 100, step: 1, format: (v: number) => `${v}%` },
] as const;
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

function Calculator() {
  const [values, setValues] = useState(() => fields.map(({ start }) => Number(start)));
  const hours = values[0] * values[1] * 52 * values[3] / 100;
  return <section className={`${section} bg-amo-powder/55`} aria-labelledby="calculator-heading">
    <div className={wrap}>
      <SectionHeading id="calculator-heading" label="07 / Impact calculator" title="Discover your automation potential.">Estimate the time your team could reclaim by automating part of its repetitive work.</SectionHeading>
      <div className={`${panel} grid gap-6 p-4 sm:p-7 lg:grid-cols-[1.1fr_0.9fr] lg:gap-9`}>
        <div className="grid gap-3">{fields.map(({ name, max, step, format }, i) => <div key={name}>
          <div className="flex flex-wrap items-center justify-between gap-x-2"><label htmlFor={`solutions-calc-${i}`} className="text-sm font-semibold">{name}</label><span aria-hidden="true" className="rounded-md bg-amo-powder px-2.5 py-1 text-sm font-semibold text-amo-royal-blue tabular-nums">{format(values[i])}</span></div>
          <input id={`solutions-calc-${i}`} type="range" min="0" max={max} step={step} value={values[i]} aria-valuetext={format(values[i])} className={`${focus} block min-h-11 w-full cursor-pointer accent-amo-royal-blue`} onChange={(event) => setValues(values.map((old, idx) => idx === i ? Number(event.target.value) : old))} />
        </div>)}</div>
        <output htmlFor={fields.map((_, i) => `solutions-calc-${i}`).join(' ')} className="grid content-center rounded-lg bg-amo-forest p-5 text-white sm:p-8" aria-live="polite">
          <span className="text-sm text-[#dce5dd]">Annual hours freed</span><strong className="mt-1 font-['Playfair_Display',Georgia,serif] text-4xl font-normal text-[#e7d5b5] sm:text-5xl">{number.format(hours)}</strong>
          <span className="mt-5 border-t border-[#789386] pt-4 text-sm text-[#dce5dd]">Annual labor capacity value</span><strong className="mt-1 font-['Playfair_Display',Georgia,serif] text-4xl font-normal text-[#e7d5b5] sm:text-5xl">{usd.format(hours * values[2])}</strong>
        </output>
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[#45564c]">Hypothetical estimate in USD, assuming 52 working weeks. Excludes implementation and software costs. Labor capacity value is not necessarily cash savings.</p>
    </div>
  </section>;
}

export default function SolutionsPage() {
  return <div className="bg-amo-ivory font-sans text-amo-forest">
    <Hero />
    <Flagships />
    <WorkflowShowcase />
    <Workforce />
    <Dashboard />
    <Transformation />
    <Portfolio />
    <Industries />
    <BusinessTechnologyStack />
    <aside className="border-y border-amo-violet/20 bg-amo-lavender/60 py-8" aria-label="Available integrations"><div className={wrap}><h2 className={`${kicker} mb-2 text-amo-violet`}>Available integrations</h2><p className="mb-4 text-sm text-[#45564c]">These are potential development capabilities. We choose tools based on each project’s requirements.</p><ul className="flex flex-wrap gap-2">{tools.map((tool) => <li key={tool} className="rounded-md border border-amo-violet/25 bg-white px-3 py-1.5 text-sm font-medium text-amo-slate">{tool}</li>)}</ul></div></aside>
    <section className={`${section} bg-white`} aria-labelledby="process-heading"><div className={wrap}>
      <SectionHeading id="process-heading" label="06 / Implementation process" title="From business opportunity to intelligent solution.">A clear path from the first conversation to a workflow your team can use and improve.</SectionHeading>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{process.map(([name, text, delivery], i) => <li key={name} className="rounded-b-md border border-amo-sage border-t-2 border-t-amo-champagne bg-amo-ivory p-4 sm:p-5"><span className={`${kicker} text-amo-terracotta`}>0{i + 1}</span><h3 className="mt-2 font-['Playfair_Display',Georgia,serif] text-2xl">{name}</h3><p className={`${prose} mt-2 text-[#45564c]`}>{text}</p><p className="mt-4 border-t border-[#cbd7cc] pt-3 text-sm"><strong>Deliverable:</strong> {delivery}</p></li>)}</ol>
    </div></section>
    <Calculator />
    <section className={`${section} bg-[#f4f3ee]`} aria-labelledby="faq-heading"><div className={wrap}>
      <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <SectionHeading id="faq-heading" label="08 / Answers" title="Frequently asked questions." />
        <div className="divide-y divide-[#cbd7cc] border-y border-[#cbd7cc]">{faq.map(([question, answer]) => <details key={question} className="group">
          <summary className={`${focus} flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold group-open:text-amo-royal-blue [&::-webkit-details-marker]:hidden`}>{question}<ChevronDown className="size-5 shrink-0 text-amo-royal-blue group-open:rotate-180" aria-hidden="true" /></summary>
          <p className={`${prose} max-w-2xl pb-4 text-[#45564c]`}>{answer}</p>
        </details>)}</div>
      </div>
    </div></section>
    <section className={`${section} border-t border-amo-champagne/60 bg-amo-forest text-amo-ivory`} aria-labelledby="closing-heading"><div className={`${wrap} grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end`}>
      <div><p className={`${kicker} mb-4 text-[#e2c999]`}>Start with a business goal</p><h2 className={headline} id="closing-heading">Build your intelligent business.</h2><p className={`${prose} mt-4 max-w-2xl text-[#dce5dd] sm:text-lg`}>Discover where AI can create the most value for your business and build a solution designed around your goals.</p></div>
      <div className="flex flex-wrap gap-3"><StartProject /><Link className={ghost} to="/industries">Explore Industry Solutions <ArrowRight className="size-4" aria-hidden="true" /></Link></div>
    </div></section>
  </div>;
}
