import type { ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, CircleCheck } from 'lucide-react';
import { Link } from 'react-router';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Button } from '../components/ui/button';
import { AppFrame, ApplicationStudio, OperationsOverview, SecurityPreview, asset, control, surface } from '../components/web-apps/AppPreviews';
import { applicationTypes, capabilities, development, faqs, packages } from '../components/web-apps/appShowcaseContent';
import './openbot.css';

const jump = 'ob-text-link inline-flex min-h-11 w-fit items-center gap-2 text-sm font-semibold';
const stack = [
  ['Application development', [['React', null], ['Next.js', null], ['Vite', null]]],
  ['AI intelligence', [['OpenAI', 'openai'], ['Claude', 'claude'], ['Gemini', 'gemini']]],
  ['Accounts and business records', [['Supabase', 'supabase']]],
  ['Images and videos', [['Cloudinary', 'cloudinary']]],
  ['Payments and subscriptions', [['Stripe', 'stripe']]],
  ['Customer communication', [['WhatsApp', 'whatsapp'], ['Email', null]]],
  ['Application hosting', [['Vercel', 'vercel'], ['Railway', 'railway']]],
] as const;
const projects = [
  { name: 'MDE AI', field: 'Discovery & marketplace', status: 'Concept', problem: 'Finding suitable properties across scattered listings takes time.', solution: 'A conversational discovery concept that brings a sample shortlist and neighborhood context into one view.', preview: applicationTypes[4] },
  { name: 'iPix', field: 'Fashion & creative planning', status: 'Documented concept', problem: 'Creative teams need to keep shoot ideas and campaign material organized.', solution: 'A documented concept for planning photo and video shoots around a brand’s creative direction.', preview: { ...applicationTypes[8], screen: 'Creative planning board', rows: [['Campaign brief', 'In review'], ['Shoot references', 'Organized'], ['Shot list', 'Draft']] } },
  { name: 'StartupAI', field: 'Business planning', status: 'Portfolio project', problem: 'Founders need a way to structure research and business planning.', solution: 'An AMO AI portfolio project focused on market research, planning and launch strategy.', preview: applicationTypes[0] },
] as const;

function Heading({ id, label, children, intro }: { id: string; label: string; children: ReactNode; intro?: string }) {
  return <header className="ob-section-title"><p className="ob-kicker mb-3">{label}</p><h2 id={id} className="ob-heading max-w-4xl text-left">{children}</h2>{intro && <p className="ob-muted mt-4 max-w-2xl leading-relaxed">{intro}</p>}</header>;
}

function ProjectButton({ label = 'Start Your Project' }: { label?: string }) {
  return <Button asChild className={`${control} ob-light px-5 py-3 font-semibold`}><Link to="/wizard">{label}<ArrowUpRight aria-hidden="true" /></Link></Button>;
}

function Logo({ slug }: { slug: string }) {
  return <img src={asset(`solutions-stack/${slug}.svg`)} alt="" className="size-5 shrink-0 object-contain" onError={e => { e.currentTarget.hidden = true; }} />;
}

export default function WebAppsPage() {
  return <div className="ob-page">
    <section className="ob-hero" aria-labelledby="web-apps-title">
      <div className="ob-wrap grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-10 lg:py-20">
        <div className="min-w-0">
          <p className="ob-kicker mb-5">Custom AI Web Applications</p>
          <h1 id="web-apps-title" className="ob-headline text-pretty lg:text-[clamp(3.8rem,6.1vw,6rem)]!">Your business. <em className="block">Your own intelligent software.</em></h1>
          <p className="ob-editorial mt-6 max-w-xl leading-relaxed sm:text-lg">We design and build custom applications that help your team manage customers, automate work, organize information and deliver better digital experiences.</p>
          <div className="mt-7 flex flex-wrap gap-3"><ProjectButton label="Build Your Web App" /><Button asChild variant="outline" className={`${control} ob-outline px-5 py-3`}><Link to="#web-app-work" reloadDocument>Explore Our Work <ArrowDown aria-hidden="true" /></Link></Button></div>
          <p className="mt-5 text-sm text-(--ob-sage)">Custom software · AI assistants · Connected business tools</p>
        </div>
        <div className="grid min-w-0 items-start gap-3 rounded-[2rem] border border-(--ob-accent) bg-(--ob-ink) p-3 sm:p-5 md:grid-cols-[minmax(0,1.35fr)_minmax(0,.85fr)] lg:grid-cols-1 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,.85fr)]">
          <div className="min-w-0"><AppFrame app={applicationTypes[2]} hero /><div className="mt-3 rounded-xl bg-(--ob-citrus) p-3 text-sm font-semibold text-(--ob-deep)"><span className="flex items-center gap-2"><CircleCheck size={16} aria-hidden="true" /> Follow-up drafts ready for review</span></div></div>
          <div className="mx-auto w-full max-w-xs min-w-0 rounded-[1.5rem] bg-(--ob-deep) p-2 md:mt-9 lg:mt-0 xl:mt-9"><AppFrame app={applicationTypes[4]} hero /></div>
        </div>
      </div>
    </section>
    <section className="ob-section ob-warm" aria-labelledby="web-app-definition">
      <div className="ob-wrap grid items-start gap-6 lg:grid-cols-[.88fr_1.12fr]">
        <Heading id="web-app-definition" label="Website or web app?" intro="A website tells people what your business offers. A web app gives customers or employees a place to get something done.">Not just a page to visit. A tool to use.</Heading>
        <div className="grid gap-3 sm:grid-cols-2">{[['Your website', 'See your services, learn about your team and find out how to contact you.'], ['Your web app', 'Book a service, approve a project, request a report or manage customer records.']].map(([title, detail]) => <article className={`${surface} p-4 sm:p-5`} key={title}><h3 className="ob-subheading">{title}</h3><p className="ob-muted mt-2 text-sm">{detail}</p></article>)}</div>
      </div>
    </section>
    <section className="ob-section" aria-labelledby="web-app-catalog">
      <div className="ob-wrap">
        <Heading id="web-app-catalog" label="What we build" intro="Ten practical starting points. Each example is a proposed application, and each interface is an illustrative concept.">Whatever your business needs, let’s build it.</Heading>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {applicationTypes.map((app, i) => <article key={app.id} className={`flex min-w-0 flex-col rounded-2xl p-4 sm:p-6 ${i % 4 === 0 || i % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5'} ${i % 3 === 0 ? 'bg-(--ob-sage)' : i % 3 === 1 ? 'bg-(--ob-warm)' : 'bg-(--ob-sand)'}`}>
            <AppFrame app={app} />
            <p className="mt-5 mb-2 text-sm font-semibold text-(--ob-accent)">{String(i + 1).padStart(2, '0')} / {app.category}</p>
            <h3 className="ob-subheading">{app.title}</h3><p className="mt-2">{app.copy}</p><p className="mt-3 text-sm font-semibold">{app.features}</p><p className="ob-muted mt-2 text-sm"><strong>Example:</strong> {app.example}</p>
            {app.id === 'workspace' && <Link to="/openbot" className={`${jump} mt-2`}>Explore OpenBot Development <ArrowUpRight size={16} aria-hidden="true" /></Link>}
          </article>)}
        </div>
      </div>
    </section>
    <section id="web-app-work" className="ob-section ob-warm" aria-labelledby="web-app-work-title">
      <div className="ob-wrap">
        <Heading id="web-app-work-title" label="Featured projects" intro="Documented product concepts and portfolio work. The interfaces below are illustrative, not product screenshots or evidence of live features.">Three problems software can help solve.</Heading>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {projects.map(({ name, field, status, problem, solution, preview }) => <article key={name} className={`${surface} flex flex-col gap-4 bg-(--ob-sage) p-4`}>
            <div><p className="text-sm font-semibold text-(--ob-accent)">{field} · {status}</p><h3 className="ob-subheading mt-1">{name}</h3></div>
            <AppFrame app={preview} />
            <p className="text-sm"><strong>Problem:</strong> {problem}</p><p className="ob-muted text-sm"><strong>Direction:</strong> {solution}</p>
          </article>)}
        </div>
        <Link to="/projects" className={`${jump} mt-4`}>View AMO AI projects <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
    <section className="ob-section ob-dark" aria-labelledby="web-app-studio">
      <div className="ob-wrap"><Heading id="web-app-studio" label="Interactive Application Studio" intro="Choose an application, select a sample result and try its review step. All information is fictional and no external actions occur.">Imagine what your application could do.</Heading><ApplicationStudio /></div>
    </section>
    <section className="ob-section" aria-labelledby="web-app-features">
      <div className="ob-wrap">
        <Heading id="web-app-features" label="Configurable capabilities" intro="Choose the capabilities the application needs. You can also add AI to existing software where the integration makes sense.">Intelligent tools for everyday business.</Heading>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">{capabilities.map(([name, detail], i) => <article key={name} className={`min-w-0 rounded-xl p-4 sm:p-5 ${i % 3 === 0 ? 'bg-(--ob-sage) lg:col-span-5' : i % 3 === 1 ? 'bg-(--ob-warm) lg:col-span-4' : 'bg-(--ob-sand) lg:col-span-3'}`}><p className="mb-2 text-sm font-semibold text-(--ob-accent)">{String(i + 1).padStart(2, '0')}</p><h3 className="ob-subheading">{name}</h3><p className="ob-muted mt-2 text-sm">{detail}</p></article>)}</div>
      </div>
    </section>
    <section className="ob-section bg-(--ob-sage)" aria-labelledby="web-app-analytics">
      <div className="ob-wrap"><Heading id="web-app-analytics" label="Business analytics" intro="Make it easy to see what’s complete, what’s waiting for a decision and what still needs attention.">See how the work is moving.</Heading><OperationsOverview /></div>
    </section>
    <section className="ob-section" aria-labelledby="web-app-tech">
      <div className="ob-wrap">
        <Heading id="web-app-tech" label="Technology" intro="We use only the tools each application needs. Operating the software should feel simpler than the process it replaces.">Powerful technology. Simple business experiences.</Heading>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">{[['CopilotKit', 'copilotkit', 'The experience people interact with', 'Show useful results inside the application: conversations, cards, charts, forms and approval controls.', 'https://docs.copilotkit.ai/examples'], ['Mastra', 'mastra', 'The intelligence behind the work', 'Connect AI agents to approved information and tools, and use workflows for defined steps.', 'https://mastra.ai/templates']].map(([name, slug, label, body, url]) => <article key={slug} className={`${surface} bg-(--ob-warm) p-5 sm:p-6`}><h3 className="ob-subheading flex items-center gap-2"><Logo slug={slug} />{name}</h3><p className="mt-4 font-semibold">{label}</p><p className="ob-muted mt-2">{body}</p><Link className={`${jump} mt-2`} to={url}>Explore {name} <ArrowUpRight size={16} aria-hidden="true" /></Link></article>)}</div>
        <ol aria-label="How the application connects" className="mt-4 grid gap-2 sm:grid-cols-3">{['Customers and employees use the web app', 'The app asks an agent or workflow to help', 'Approved tools and records provide the result'].map((step, i) => <li className="flex items-center justify-between gap-2 rounded-xl bg-(--ob-ink) p-3 text-sm font-semibold text-white" key={step}>{step}{i < 2 && <ArrowRight className="size-4 shrink-0" aria-hidden="true" />}</li>)}</ol>
        <dl className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{stack.map(([label, names]) => <div className={`${surface} p-3`} key={label}><dt className="mb-2 font-semibold">{label}</dt><dd className="flex flex-wrap gap-2">{names.map(([name, slug]) => <span className="flex items-center gap-1.5 rounded-full bg-(--ob-lighter) px-2.5 py-1 text-sm" key={name}>{slug && <Logo slug={slug} />}{name}</span>)}</dd></div>)}</dl>
      </div>
    </section>
    <section className="ob-section ob-dark" aria-labelledby="web-app-security">
      <div className="ob-wrap grid items-start gap-7 lg:grid-cols-[.9fr_1.1fr]">
        <div><Heading id="web-app-security" label="Security and human control" intro="Decide what each role can see and which actions need a person. We test those rules for your application before launch.">The right access. The right checks.</Heading><ul className="mt-5 space-y-2">{['Limit access to approved company information.', 'Ask a person before important changes take effect.', 'Keep a reviewable history of actions.'].map(line => <li className="flex gap-2 text-sm" key={line}><Check className="mt-0.5 size-4 shrink-0 text-(--ob-citrus)" aria-hidden="true" />{line}</li>)}</ul></div>
        <SecurityPreview />
      </div>
    </section>
    <section className="ob-section ob-warm" aria-labelledby="web-app-process">
      <div className="ob-wrap"><Heading id="web-app-process" label="Development process">Know what you’ll get at every stage.</Heading>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">{development.map(([title, detail], i) => <li className={`${surface} p-4`} key={title}><p className="mb-3 text-sm font-semibold text-(--ob-accent)">0{i + 1}</p><h3 className="ob-subheading">{title}</h3><p className="ob-muted mt-2 text-sm">{detail}</p></li>)}</ol>
      </div>
    </section>
    <section className="ob-section" aria-labelledby="web-app-packages">
      <div className="ob-wrap"><Heading id="web-app-packages" label="Engagement packages" intro="We scope and quote the project around the first release you need.">Choose the right starting point.</Heading>
        <div className="mt-8 grid gap-4 md:grid-cols-3">{packages.map(([title, detail, example], i) => <article className={`${surface} p-5 sm:p-6 ${i === 1 ? 'bg-(--ob-sage)' : 'bg-(--ob-warm)'}`} key={title}><h3 className="ob-subheading">{title}</h3><p className="mt-2">{detail}</p><p className="ob-muted mt-3 text-sm"><strong>Example:</strong> {example}</p><p className="mt-4 text-sm font-semibold">Project-based quote</p><Link className={`${jump} mt-2`} to="/wizard">Discuss this project <ArrowUpRight size={16} aria-hidden="true" /></Link></article>)}</div>
      </div>
    </section>
    <section className="ob-section ob-warm" aria-labelledby="web-app-faq">
      <div className="ob-wrap grid gap-7 lg:grid-cols-[.8fr_1.2fr]"><Heading id="web-app-faq" label="FAQ">What to know before you start.</Heading>
        <Accordion type="single" collapsible>{faqs.map(([q, a]) => <AccordionItem value={q} key={q} className="border-(--ob-line)"><AccordionTrigger className="min-h-11 text-base">{q}</AccordionTrigger><AccordionContent className="ob-muted text-sm leading-relaxed">{a}</AccordionContent></AccordionItem>)}</Accordion>
      </div>
    </section>
    <section className="ob-section ob-dark" aria-labelledby="web-app-final">
      <div className="ob-wrap grid items-end gap-6 lg:grid-cols-[1.2fr_.8fr]"><Heading id="web-app-final" label="Start your project">Let’s build the application your business needs.</Heading><div><p className="ob-editorial mb-5 text-(--ob-sage)">Tell us what your customers or team need to do. We’ll help you find the right first release.</p><ProjectButton /></div></div>
    </section>
  </div>;
}
