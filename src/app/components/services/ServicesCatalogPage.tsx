import { useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ImageOff, Mail, PanelTop, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { Workspace } from '../openbot/Workspace';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Button } from '../ui/button';
import { applications, benefits, challenges, faqs, packages, process, projects, services, technology } from './catalogContent';
import '../../pages/openbot.css';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const surface = 'rounded-2xl border border-(--ob-line) bg-white';
const textLink = 'ob-text-link inline-flex min-h-11 w-fit items-center gap-2 font-semibold';

function Photo({ path, alt, className, eager = false }: { path: string; alt: string; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <div className={`${className} grid place-items-center bg-(--ob-sage) p-4 text-center text-sm text-(--ob-ink)`} role="img" aria-label={`${alt} — image unavailable`}><span><ImageOff className="mx-auto mb-2 size-5" aria-hidden="true" />Image unavailable</span></div>
    : <img src={asset(path)} alt={alt} className={`${className} block w-full object-cover`} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} decoding="async" onError={() => setFailed(true)} />;
}

function Heading({ id, label, children, intro }: { id: string; label: string; children: ReactNode; intro?: string }) {
  return <div className="ob-section-title">
    <p className="ob-kicker mb-3">{label}</p>
    <motion.h2 id={id} className="ob-heading text-left">{children}</motion.h2>
    {intro && <p className="ob-muted mt-4 max-w-2xl leading-relaxed">{intro}</p>}
  </div>;
}

function DiscoveryButton({ label = 'Find Your AI Solution', light = false }: { label?: string; light?: boolean }) {
  return <Button asChild className={`${light ? 'ob-light' : 'ob-primary'} h-auto min-h-11 w-fit px-5 py-3 font-semibold motion-reduce:transition-none`}><Link to="/wizard">{label}<ArrowUpRight aria-hidden="true" /></Link></Button>;
}

function Hero() {
  return (
    <section className="ob-hero" aria-labelledby="services-title">
      <div className="ob-wrap grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:py-24">
        <div className="min-w-0">
          <p className="ob-kicker mb-5"><Sparkles size={17} aria-hidden="true" /> AI services for growing businesses</p>
          <motion.h1 id="services-title" className="ob-headline max-w-3xl text-pretty lg:text-7xl!">Smarter ways to work. <em className="block">More opportunities to grow.</em></motion.h1>
          <p className="ob-editorial mt-6 max-w-xl leading-relaxed sm:text-lg">We build AI assistants, chatbots, automated workflows and custom applications that help businesses save time, serve customers and grow.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <DiscoveryButton light />
            <Button asChild variant="outline" className="ob-outline h-auto min-h-11 w-fit px-5 py-3 motion-reduce:transition-none"><Link to="#core-services" reloadDocument>Explore Our Services <ArrowDown aria-hidden="true" /></Link></Button>
          </div>
          <p className="mt-5 text-sm text-(--ob-sage)">Start with one business challenge. We’ll help you find the right solution.</p>
        </div>
        <figure className="min-w-0">
          <Photo path="services/hero.webp" alt="Two small-business cofounders reviewing a laptop in their studio" className="aspect-[5/4] rounded-2xl sm:aspect-[4/3] lg:aspect-[5/4]" eager />
          <figcaption className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm"><span className="size-2 rounded-full bg-(--ob-citrus)" aria-hidden="true" /> Built around the way your business works</figcaption>
        </figure>
      </div>
    </section>
  );
}

function BusinessChallenges() {
  return (
    <section className="ob-section ob-warm" aria-labelledby="services-challenges">
      <div className="ob-wrap">
        <Heading id="services-challenges" label="01 / Everyday challenges" intro="Start with the work that takes too long or keeps slipping through the cracks.">Where could AI help your business?</Heading>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {challenges.map(({ problem, solution, benefit, service, icon: Icon }) => (
            <li key={problem} className="min-w-0">
              <Link to={`#service-${service}`} reloadDocument className={`${surface} group flex h-full flex-col gap-2 p-4 hover:border-(--ob-accent) hover:bg-(--ob-lighter) sm:p-5`}>
                <span className="ob-icon mb-1"><Icon size={18} aria-hidden="true" /></span>
                <strong>{problem}</strong>
                <span className="ob-muted text-sm">{benefit}</span>
                <span className="mt-auto flex items-center gap-2 pt-2 text-sm font-semibold text-(--ob-accent)">{solution}<ArrowRight className="size-4 shrink-0" aria-hidden="true" /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CoreServices() {
  return (
    <section id="core-services" tabIndex={-1} className="ob-section" aria-labelledby="services-catalog-heading">
      <div className="ob-wrap">
        <Heading id="services-catalog-heading" label="02 / Our services" intro="Six ways we can help, whether you need one assistant or a custom application.">What we can do for your business</Heading>
        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, title, description, example, to, link, alt }) => (
            <article id={`service-${id}`} tabIndex={-1} key={id} className={`${surface} flex min-w-0 scroll-mt-24 flex-col overflow-hidden focus:outline-2 focus:outline-offset-4 focus:outline-(--ob-accent)`}>
              <Photo path={`services/${id}.webp`} alt={alt} className="aspect-[16/9]" />
              <div className="flex flex-1 flex-col p-5 sm:p-6">
                <motion.h3 className="ob-subheading">{title}</motion.h3>
                <p className="ob-editorial ob-muted mt-2 leading-relaxed">{description}</p>
                <p className="my-4 rounded-lg bg-(--ob-warm) p-3 text-sm leading-relaxed"><strong>Example: </strong>{example}</p>
                <Link className={`${textLink} mt-auto`} to={to}>{link}<ArrowUpRight className="size-4 shrink-0" aria-hidden="true" /></Link>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-(--ob-line) pt-4 text-sm">
          <span className="font-semibold">Related services</span>
          <Link className={textLink} to="/mvp-builder">MVP Development <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <Link className={textLink} to="/industries/e-commerce">E-commerce AI <ArrowUpRight size={15} aria-hidden="true" /></Link>
          <Link className={textLink} to="/solutions">Advanced Integrations <ArrowUpRight size={15} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

function FeaturedOpenBot() {
  return (
    <section className="ob-section ob-dark" aria-labelledby="services-openbot">
      <div className="ob-wrap grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <div className="min-w-0">
          <Heading id="services-openbot" label="03 / Featured service · OpenBot">An AI workspace built for your team</Heading>
          <p className="ob-editorial mt-4 max-w-xl leading-relaxed text-(--ob-sage)">Give sales, marketing and operations their own AI coworkers in one workspace. They can work with approved information, prepare drafts and hand important decisions back to your team.</p>
          <ul className="mt-5 grid gap-2 text-sm text-(--ob-warm)">
            {['Coworkers tailored to specific roles', 'Connections to approved tools and company information', 'Review steps before sensitive actions'].map(item => <li key={item} className="flex gap-2"><Check size={17} className="shrink-0 text-(--ob-citrus)" aria-hidden="true" />{item}</li>)}
          </ul>
          <Button asChild className="ob-light mt-6 h-auto min-h-11 px-5 py-3 font-semibold"><Link to="/openbot">Explore OpenBot <ArrowUpRight aria-hidden="true" /></Link></Button>
        </div>
        <div className="min-w-0 [&_figcaption]:text-(--ob-sage)! [&_figcaption_a]:text-(--ob-citrus)! [&>figure>div]:pb-5 [&_.ob-float]:hidden!">
          <Workspace demoTo="/openbot#openbot-demo" />
        </div>
      </div>
    </section>
  );
}

function ApplicationVisual({ example }: { example: typeof applications[number] }) {
  const Icon = example.icon;
  return (
    <figure className="min-w-0 rounded-2xl bg-(--ob-sage) p-3">
      <Photo path={example.photo} alt={example.alt} className="aspect-[16/9] rounded-xl" />
      <figcaption className="mt-2.5 flex items-center gap-2.5 rounded-xl bg-white p-3 text-sm">
        <span className="ob-icon shrink-0"><Icon size={17} aria-hidden="true" /></span><span><strong className="block">{example.label}</strong><span className="ob-muted">{example.sample}</span></span>
      </figcaption>
    </figure>
  );
}

function ApplicationCopy({ example }: { example: typeof applications[number] }) {
  return <div className="min-w-0">
    <p className="ob-kicker mb-2">{example.sector}</p>
    <motion.h3 className="ob-story-title">{example.title}</motion.h3>
    <p className="ob-editorial ob-muted mt-3 leading-relaxed">{example.challenge}</p>
    <p className="mt-4 border-l-2 border-(--ob-accent) pl-3 text-sm leading-relaxed"><strong className="block">What we could build</strong>{example.solution}</p>
  </div>;
}

function Applications() {
  return (
    <section className="ob-section ob-warm" aria-labelledby="services-applications">
      <div className="ob-wrap">
        <Heading id="services-applications" label="04 / Real-world applications" intro="These illustrative scenarios show what a solution could look like in five different businesses. They aren’t client case studies.">See how AI could work in your industry</Heading>
        <div className="mt-9 grid gap-8 lg:gap-12">
          {applications.slice(0, 2).map((example, index) => (
            <article className="grid items-center gap-5 border-t border-(--ob-line) pt-6 lg:grid-cols-2 lg:gap-12 lg:pt-8" key={example.title}>
              <div className={index === 1 ? 'lg:col-start-2 lg:row-start-1' : ''}><ApplicationCopy example={example} /></div>
              <div className={`min-w-0 ${index === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}><ApplicationVisual example={example} /></div>
            </article>
          ))}
        </div>
        <div className="mt-8 grid gap-4 lg:mt-12 lg:grid-cols-[1.15fr_1fr_1fr]">
          {applications.slice(2).map(example => <article className={`${surface} grid min-w-0 gap-5 p-4 sm:p-5`} key={example.title}><ApplicationVisual example={example} /><ApplicationCopy example={example} /></article>)}
        </div>
      </div>
    </section>
  );
}

function OurWork() {
  return <section className="ob-section" aria-labelledby="services-work">
    <div className="ob-wrap">
      <Heading id="services-work" label="05 / Our work & product concepts" intro="Explore three product directions. The interfaces below are illustrations, not live product screenshots or evidence of shipped features.">From an idea to a product</Heading>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map(project => (
          <article key={project.name} className={`${surface} flex min-w-0 flex-col overflow-hidden`}>
            <figure className={`${project.tone} p-4 sm:p-6`}>
              <div className="rounded-xl border border-(--ob-line) bg-white text-sm shadow-md shadow-(--ob-deep)/10">
                <p className="flex items-center gap-2 rounded-t-xl border-b border-(--ob-line) bg-(--ob-warm) px-3 py-3 font-semibold"><PanelTop size={16} className="shrink-0" aria-hidden="true" />{project.label}</p>
                <ul className="divide-y divide-(--ob-line) px-3">
                  {project.rows.map(([name, value]) => <li key={name} className="flex flex-wrap justify-between gap-x-2 gap-y-1 py-2.5"><span>{name}</span><span className="ob-muted">{value}</span></li>)}
                </ul>
              </div>
              <figcaption className="mt-2 text-sm font-medium">Illustrative interface</figcaption>
            </figure>
            <div className="flex flex-1 flex-col p-5">
              <p className="ob-kicker mb-2">{project.field}</p>
              <motion.h3 className="ob-subheading">{project.name}</motion.h3>
              <p className="ob-muted mt-2 text-sm font-semibold">{project.status}</p>
              <p className="ob-editorial mt-2 leading-relaxed">{project.description}</p>
              {'to' in project && <Link className={`${textLink} mt-3`} to={project.to}>View the project <ArrowUpRight size={15} aria-hidden="true" /></Link>}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>;
}

function Process() {
  return <section className="ob-section ob-dark" aria-labelledby="services-process">
    <div className="ob-wrap">
      <Heading id="services-process" label="06 / How we work">From your business challenge to a working solution</Heading>
      <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {process.map(({ name, description, output, icon: Icon }, index) => (
          <li key={name} className="flex min-w-0 flex-col rounded-2xl border border-(--ob-sage)/35 p-5">
            <span className="mb-5 flex items-center justify-between gap-2 font-semibold text-(--ob-citrus)"><span>0{index + 1}</span><Icon size={21} aria-hidden="true" /></span>
            <motion.h3 className="ob-subheading">{name}</motion.h3>
            <p className="mt-2 flex-1 leading-relaxed text-(--ob-sage)">{description}</p>
            <p className="mt-5 border-t border-(--ob-sage)/35 pt-3 text-sm"><strong className="block text-(--ob-citrus)">Deliverable</strong>{output}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>;
}

function Technology() {
  return <section className="ob-section ob-warm" aria-labelledby="services-tech">
    <div className="ob-wrap grid gap-7 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
      <Heading id="services-tech" label="07 / Technology" intro="We choose the tools that fit the job, connect with what you use and make sense for your budget.">Smart technology. Built around your business.</Heading>
      <ul className={`${surface} grid min-w-0 divide-y divide-(--ob-line) px-4 sm:px-6`}>
        {technology.map(({ capability, tools }) => <li key={capability} className="grid gap-2 py-3.5 sm:grid-cols-[0.9fr_1.1fr] sm:items-center">
          <strong className="text-sm">{capability}</strong>
          <ul className="flex flex-wrap gap-1.5">{tools.map(([name, icon]) => <li key={name} className="inline-flex items-center gap-1.5 rounded-full border border-(--ob-line) bg-(--ob-warm) px-2.5 py-1 text-sm">
            {icon ? <img className="size-4 shrink-0" src={asset(`solutions-stack/${icon}.svg`)} alt="" loading="lazy" onError={event => { event.currentTarget.hidden = true; }} /> : <Mail className="size-4" aria-hidden="true" />}{name}
          </li>)}</ul>
        </li>)}
      </ul>
    </div>
  </section>;
}

function Packages() {
  return <section className="ob-section" aria-labelledby="services-packages">
    <div className="ob-wrap">
      <Heading id="services-packages" label="08 / Engagement packages" intro="Choose a starting point. We’ll confirm scope and cost together before any work begins.">Start small. Expand when you’re ready.</Heading>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {packages.map(({ name, audience, description, example, quote }, index) => <article key={name} className={`${index === 1 ? 'rounded-2xl bg-(--ob-sage)' : surface} flex min-w-0 flex-col p-5 sm:p-7`}>
          <p className="ob-kicker mb-2">{audience}</p>
          <motion.h3 className="ob-story-title">{name}</motion.h3>
          <p className="ob-editorial mt-3 leading-relaxed">{description}</p>
          <p className="mb-5 mt-4 flex-1 text-sm leading-relaxed"><strong className="block">Example</strong>{example}</p>
          <div className="border-t border-(--ob-accent)/30 pt-3"><DiscoveryButton label={quote === 'Project quote' ? 'Request a project quote' : 'Discuss a custom proposal'} /></div>
        </article>)}
      </div>
    </div>
  </section>;
}

function WhyAmo() {
  return <section className="ob-section bg-(--ob-sage)" aria-labelledby="services-why">
    <div className="ob-wrap grid gap-7 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
      <Heading id="services-why" label="09 / Why AMO AI">Practical help, with a clear scope</Heading>
      <ul className="grid gap-4 sm:grid-cols-2">
        {benefits.map(({ title, body, icon: Icon }) => <li key={title} className="min-w-0 rounded-xl bg-(--ob-warm) p-5">
          <span className="ob-icon mb-3"><Icon size={19} aria-hidden="true" /></span>
          <motion.h3 className="ob-subheading">{title}</motion.h3>
          <p className="ob-editorial ob-muted mt-2 text-sm leading-relaxed">{body}</p>
        </li>)}
      </ul>
    </div>
  </section>;
}

function Faq() {
  return <section className="ob-section ob-warm" aria-labelledby="services-faq">
    <div className="ob-wrap grid gap-6 lg:grid-cols-[0.75fr_1.25fr] lg:gap-12">
      <Heading id="services-faq" label="10 / FAQ" intro="What to know before getting started.">Frequently asked questions</Heading>
      <Accordion type="single" collapsible defaultValue="faq-0" className={`${surface} min-w-0 px-4 sm:px-6`}>
        {faqs.map(([question, answer], index) => <AccordionItem value={`faq-${index}`} key={question} className="border-(--ob-line)">
          <AccordionTrigger className="min-h-11 items-center py-4 text-base font-semibold text-(--ob-ink) motion-reduce:transition-none motion-reduce:[&_svg]:transition-none">{question}</AccordionTrigger>
          <AccordionContent className="ob-editorial ob-muted pr-4 leading-relaxed">{answer}</AccordionContent>
        </AccordionItem>)}
      </Accordion>
    </div>
  </section>;
}

export function ServicesPage() {
  return <div className="ob-page">
    <Hero />
    <BusinessChallenges />
    <CoreServices />
    <FeaturedOpenBot />
    <Applications />
    <OurWork />
    <Process />
    <Technology />
    <Packages />
    <WhyAmo />
    <Faq />
    <section className="ob-section ob-dark" aria-labelledby="services-start">
      <div className="ob-wrap grid items-end gap-6 lg:grid-cols-[1.3fr_0.7fr] lg:gap-12">
        <Heading id="services-start" label="11 / Get started">Let’s find the right AI solution for your business.</Heading>
        <div>
          <p className="ob-editorial mb-5 max-w-md leading-relaxed text-(--ob-sage)">Tell us what’s taking too much time or where you want to grow. We’ll help you choose a practical first step.</p>
          <DiscoveryButton light />
        </div>
      </div>
    </section>
  </div>;
}
