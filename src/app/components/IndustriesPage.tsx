import { useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, Bot, Check, ImageOff, MessageSquare, Workflow } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { industries, industryFaqs, portfolio } from './industryOverviewContent';
import { Workspace } from './openbot/Workspace';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import '../pages/openbot.css';

const cover = [industries[1], industries[0], industries[2], industries[3]];
const action = 'h-auto min-h-11 gap-2 px-5 py-3 text-sm font-semibold';
const textAction = 'ob-text-link inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold';
type IndustryId = (typeof industries)[number]['id'];
const steps = [
  ['Discover', 'Understand your business and pick a task worth improving.'],
  ['Plan', 'Agree on what to build, what it will cost and how we’ll test it.'],
  ['Build & Test', 'Connect your tools and try the solution on realistic tasks with your team.'],
  ['Launch', 'Get your team started and agree on handoff and ongoing support.'],
];

function Photo({ id, alt, className, eager }: { id: string; alt: string; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <div className={`${className} grid w-full place-items-center bg-(--ob-sage) p-3 text-center text-sm text-(--ob-ink)`} role={alt ? 'img' : undefined} aria-label={alt ? `${alt} — image unavailable` : undefined}>
      <span><ImageOff size={20} className="mx-auto mb-1" aria-hidden="true" />Image unavailable</span>
    </div>
  ) : <img src={`${import.meta.env.BASE_URL}industries/${id}.webp`} alt={alt} className={`${className} block w-full object-cover`} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />;
}

function Heading({ id, label, children, intro }: { id: string; label: string; children: ReactNode; intro?: string }) {
  return <div className="ob-section-title">
    <p className="ob-kicker mb-3">{label}</p>
    <motion.h2 id={id} className="ob-heading max-w-3xl text-left">{children}</motion.h2>
    {intro && <p className="ob-muted mt-4 max-w-2xl leading-relaxed">{intro}</p>}
  </div>;
}

function Hero() {
  return <section className="ob-hero" aria-labelledby="industries-title">
    <div className="ob-wrap grid items-center gap-9 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12 lg:py-20">
      <div className="min-w-0">
        <p className="ob-kicker mb-5">AI solutions by industry</p>
        <motion.h1 id="industries-title" className="ob-headline text-pretty lg:text-[clamp(3.4rem,5.5vw,5.7rem)]!">Different businesses. <em className="block">Smarter possibilities.</em></motion.h1>
        <p className="ob-editorial mt-6 max-w-xl leading-relaxed sm:text-lg">We build AI assistants, automated workflows and custom applications around the way your business operates.</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button asChild className={`ob-light ${action}`}><Link to="#featured-industries" reloadDocument>Explore Your Industry <ArrowDown aria-hidden="true" /></Link></Button>
          <Button asChild variant="outline" className={`ob-outline ${action}`}><Link to="/wizard">Discuss Your Project <ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>
      </div>
      <div className="grid min-w-0 grid-cols-[1fr_1.15fr] gap-2 sm:gap-3">
        {[cover.slice(0, 2), cover.slice(2)].map((column, i) => <div key={i} className={`grid min-w-0 gap-2 sm:gap-3 ${i ? 'pt-5 sm:pt-10' : 'pb-5 sm:pb-10'}`}>
          {column.map(({ id, alt, tab }, j) => <figure key={id} className="relative isolate min-w-0 overflow-hidden rounded-xl">
            <Photo id={id} alt={alt} className={i === j ? 'aspect-[7/6]' : 'aspect-[4/3]'} eager />
            <figcaption className="absolute bottom-2 left-2 rounded-full bg-(--ob-deep) px-3 py-1 text-sm font-semibold text-(--ob-warm)! sm:bottom-3 sm:left-3">{tab}</figcaption>
          </figure>)}
        </div>)}
      </div>
    </div>
  </section>;
}

function FeaturedIndustries({ onShowExample }: { onShowExample: (industry: IndustryId) => void }) {
  return <section id="featured-industries" tabIndex={-1} className="ob-section ob-warm" aria-labelledby="featured-industries-title">
    <div className="ob-wrap">
      <Heading id="featured-industries-title" label="Industries we serve" intro="From independent shops to property agencies, see what AI could do for your customers and your team.">Built around the way you do business.</Heading>
      <div className="mt-9 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-12">
        {industries.map(({ id, name, alt, summary, tools, example, to, action: label }, i) => <article key={id} className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border border-(--ob-line) bg-white ${i % 4 === 0 || i % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5'}`}>
          <div className="relative">
            <Photo id={id} alt={alt} className="aspect-[16/10] lg:h-[clamp(14rem,22vw,21rem)]" />
            <span className="absolute top-3 left-3 rounded-full bg-(--ob-warm) px-3 py-1 text-sm font-semibold">{String(i + 1).padStart(2, '0')}</span>
          </div>
          <div className="flex flex-1 flex-col items-start gap-3 p-5 sm:p-6 lg:p-7">
            <motion.h3 className="ob-story-title">{name}</motion.h3>
            <p className="ob-editorial ob-muted leading-relaxed">{summary}</p>
            <p className="text-sm font-semibold leading-relaxed text-(--ob-accent)">{tools}</p>
            <p className="w-full rounded-lg bg-(--ob-lighter) p-3 text-sm leading-relaxed"><strong>Example:</strong> {example}</p>
            <div className="mt-auto flex flex-wrap items-center gap-x-4">
              <Link to={to} className={textAction}>{label}<ArrowUpRight size={16} className="shrink-0" aria-hidden="true" /></Link>
              <Button type="button" variant="ghost" onClick={() => onShowExample(id)} className="h-auto min-h-11 px-2 py-2 text-sm font-semibold text-(--ob-ink)" aria-label={`See a sample workflow for ${name}`}>See sample workflow <ArrowDown aria-hidden="true" /></Button>
            </div>
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

function Applications({ selected, onSelect }: { selected: IndustryId; onSelect: (industry: IndustryId) => void }) {
  return <section id="industry-applications" tabIndex={-1} className="ob-section bg-(--ob-sage)" aria-labelledby="industry-applications-title">
    <div className="ob-wrap">
      <Heading id="industry-applications-title" label="Business applications" intro="Choose an industry to see what a customer assistant, an AI coworker and a simple automation could do together.">One technology foundation. Different business applications.</Heading>
      <Tabs value={selected} onValueChange={(id) => { const industry = industries.find((item) => item.id === id); if (industry) onSelect(industry.id); }} className="mt-8 gap-4">
        <TabsList aria-label="Choose an industry" className="grid h-auto w-full grid-cols-2 gap-1 rounded-xl bg-(--ob-warm) p-2 sm:grid-cols-4 xl:grid-cols-8">
          {industries.map(({ id, tab }) => <TabsTrigger key={id} value={id} className="h-auto min-h-11 min-w-0 rounded-lg px-2 py-2 text-center text-sm leading-snug whitespace-normal text-(--ob-ink)! data-[state=active]:bg-(--ob-ink)! data-[state=active]:text-white!">{tab}</TabsTrigger>)}
        </TabsList>
        {industries.map(({ id, name, customer, reply, coworker, workflow }) => <TabsContent key={id} value={id} className="min-w-0 rounded-2xl bg-white p-4 sm:p-6 lg:p-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <motion.h3 className="ob-subheading">{name}</motion.h3>
            <span className="rounded-full bg-(--ob-lighter) px-3 py-1 text-sm font-semibold">Illustrative scenario · sample data</span>
          </div>
          <div className="grid gap-3 lg:grid-cols-[1.25fr_1fr]">
            <div className="rounded-xl border border-(--ob-line) p-4">
              <p className="mb-3 flex items-center gap-2 text-sm font-semibold"><MessageSquare size={18} aria-hidden="true" /> Customer-facing assistant</p>
              <p className="ml-auto w-fit max-w-[92%] rounded-xl bg-(--ob-ink) px-4 py-3 text-sm leading-relaxed text-white"><strong className="block">Customer</strong>{customer}</p>
              <p className="mt-2 w-fit max-w-[92%] rounded-xl bg-(--ob-lighter) px-4 py-3 text-sm leading-relaxed"><strong className="block">Assistant</strong>{reply}</p>
            </div>
            <div className="grid gap-3">
              {([{ label: 'Internal AI coworker', value: coworker, Icon: Bot }, { label: 'Automated workflow', value: workflow, Icon: Workflow }]).map(({ label, value: [title, detail], Icon }) => <div key={label} className="rounded-xl bg-(--ob-warm) p-4">
                <p className="mb-2 flex items-center gap-2 text-sm font-semibold text-(--ob-accent)"><Icon size={18} aria-hidden="true" /> {label}</p>
                <strong>{title}</strong><p className="ob-muted mt-1 text-sm leading-relaxed">{detail}</p>
              </div>)}
            </div>
          </div>
        </TabsContent>)}
      </Tabs>
    </div>
  </section>;
}

function OpenBotFeature() {
  return <section className="ob-section ob-dark" aria-labelledby="industry-openbot-title">
    <div className="ob-wrap grid items-center gap-8 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
      <div>
        <Heading id="industry-openbot-title" label="Custom AI workspaces">Your industry. Your own AI team.</Heading>
        <p className="ob-editorial mt-4 leading-relaxed text-(--ob-sage)">Build a custom OpenBot workspace with assistants that use your company’s information and fit the work your team does every day.</p>
        <ul className="my-6 space-y-2">
          {['Specialized assistants', 'Connected business tools', 'Human approval before important actions'].map((item) => <li key={item} className="flex items-start gap-2"><Check className="mt-1 size-4 shrink-0 text-(--ob-citrus)" aria-hidden="true" />{item}</li>)}
        </ul>
        <Button asChild className={`ob-light ${action}`}><Link to="/openbot">Explore Custom AI Workspaces <ArrowUpRight aria-hidden="true" /></Link></Button>
      </div>
      <div className="min-w-0 rounded-2xl bg-(--ob-warm) p-3 text-(--ob-ink) sm:p-5"><Workspace demoTo="/openbot#openbot-demo" /></div>
    </div>
  </section>;
}

function Work() {
  return <section className="ob-section" aria-labelledby="industry-work-title">
    <div className="ob-wrap">
      <Heading id="industry-work-title" label="Our work" intro="Product concepts and portfolio work across property discovery, creative planning and business research.">Three ways to put AI to work.</Heading>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {portfolio.map(({ name, field, image, description, status }, i) => <article key={name} className={`min-w-0 overflow-hidden rounded-2xl border border-(--ob-line) ${i === 1 ? 'bg-(--ob-sand)' : i === 2 ? 'bg-(--ob-sage)' : 'bg-(--ob-warm)'}`}>
          <figure className="relative">
            <Photo id={image} alt="" className="aspect-[16/9]" />
            <figcaption className="absolute right-2 bottom-2 rounded-full bg-(--ob-deep) px-3 py-1 text-sm text-(--ob-warm)">Editorial image</figcaption>
          </figure>
          <div className="p-5 sm:p-6">
            <p className="mb-1 text-sm font-semibold">{field} · {status}</p>
            <motion.h3 className="ob-subheading">{name}</motion.h3>
            <p className="ob-muted mt-3 text-sm leading-relaxed">{description}</p>
            {name === 'StartupAI' && <Link to="/projects" className={`${textAction} mt-2`}>View AMO AI projects <ArrowUpRight size={16} aria-hidden="true" /></Link>}
          </div>
        </article>)}
      </div>
    </div>
  </section>;
}

function ProcessAndQuestions() {
  return <>
    <section className="ob-section ob-warm" aria-labelledby="industry-process-title">
      <div className="ob-wrap">
        <Heading id="industry-process-title" label="How we work">From a business challenge to a working solution.</Heading>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, detail], i) => <li key={title} className="rounded-xl border border-(--ob-line) bg-white p-5">
            <p className="mb-3 text-sm font-semibold text-(--ob-accent)">{String(i + 1).padStart(2, '0')}</p>
            <motion.h3 className="ob-subheading">{title}</motion.h3><p className="ob-muted mt-2 text-sm leading-relaxed">{detail}</p>
          </li>)}
        </ol>
      </div>
    </section>
    <section className="border-b border-(--ob-line) bg-(--ob-lighter) py-10 sm:py-14" aria-labelledby="other-industries-title">
      <div className="ob-wrap grid gap-5 lg:grid-cols-[.85fr_1.15fr] lg:items-center">
        <Heading id="other-industries-title" label="Other industries">Don’t see your industry?</Heading>
        <Accordion type="single" collapsible className="rounded-xl border border-(--ob-line) bg-white px-4 sm:px-5">
          <AccordionItem value="other">
            <AccordionTrigger className="min-h-11 text-sm">Other industries we can discuss</AccordionTrigger>
            <AccordionContent className="text-sm leading-relaxed">Tell us what you need in healthcare, education, manufacturing or logistics. We’ll review the workflow and any privacy, safety or regulatory requirements before recommending a project.<br /><Link to="/wizard" className={`${textAction} mt-2`}>Discuss your project <ArrowUpRight size={16} aria-hidden="true" /></Link></AccordionContent>
          </AccordionItem>
        </Accordion>
      </div>
    </section>
    <section className="ob-section" aria-labelledby="industry-faq-title">
      <div className="ob-wrap grid gap-7 lg:grid-cols-[.85fr_1.15fr]">
        <Heading id="industry-faq-title" label="FAQ">Good questions to ask before you start.</Heading>
        <Accordion type="single" collapsible className="min-w-0">
          {industryFaqs.map(([q, a]) => <AccordionItem key={q} value={q} className="border-(--ob-line)">
            <AccordionTrigger className="min-h-11 px-1 text-base font-semibold">{q}</AccordionTrigger>
            <AccordionContent className="ob-muted px-1 text-sm leading-relaxed">{a}</AccordionContent>
          </AccordionItem>)}
        </Accordion>
      </div>
    </section>
  </>;
}

export default function IndustriesPage() {
  const [selected, setSelected] = useState<IndustryId>('retail');
  const showExample = (industry: IndustryId) => {
    setSelected(industry);
    const section = document.getElementById('industry-applications');
    section?.focus({ preventScroll: true });
    section?.scrollIntoView({ block: 'start', behavior: 'instant' });
  };
  return <div className="ob-page">
    <Hero />
    <FeaturedIndustries onShowExample={showExample} />
    <Applications selected={selected} onSelect={setSelected} />
    <OpenBotFeature />
    <Work />
    <ProcessAndQuestions />
    <section className="ob-section ob-dark" aria-labelledby="industry-cta-title">
      <div className="ob-wrap grid gap-6 lg:grid-cols-[1.2fr_.8fr] lg:items-end">
        <Heading id="industry-cta-title" label="Start a conversation">Let’s build something for your industry.</Heading>
        <div>
          <p className="ob-editorial mb-5 max-w-xl leading-relaxed text-(--ob-sage)">Tell us about your business and the challenges you want to solve. We’ll help you explore a practical AI solution.</p>
          <Button asChild className={`ob-light ${action}`}><Link to="/wizard">Find Your AI Solution <ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>
      </div>
    </section>
  </div>;
}
