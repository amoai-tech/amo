import { useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, Check, CircleSlash, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router';
import { button, Photo, ProjectVisual, sheet } from '../components/home/PremiumHomeVisuals';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Button } from '../components/ui/button';
import { advanced, faqs, industries, process, services, stack } from '../components/sales-crm/salesContent';
import { Flow, HeroDashboard, inset, Pipeline, ServiceArt, Window } from '../components/sales-crm/SalesProductVisuals';
import { SalesAnalytics, SalesCalculator, SalesDemo } from '../components/sales-crm/SalesInteractive';
import './sales-crm.css';
import './openbot.css';

const wrap = 'ob-wrap max-w-7xl';
const section = 'ob-section py-16! md:py-24! xl:py-28!';
const cream = 'bg-[#F4F3EE]';

function Heading({id,label,children,intro}:{id:string;label:string;children:ReactNode;intro?:string}) {
  return <header className="ob-section-title"><p className="ob-kicker mb-3">{label}</p><h2 className="ob-heading max-w-4xl lg:text-5xl!" id={id}>{children}</h2>{intro&&<p className="ob-muted mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">{intro}</p>}</header>;
}
function Intake({children,outline=false,dark=false}:{children:ReactNode;outline?:boolean;dark?:boolean}) {
  return <Button asChild variant={outline?'outline':'default'} className={`${button} ${outline?'ob-outline':dark?'ob-light':'ob-primary'} px-5`}><Link to="/wizard">{children}<ArrowUpRight aria-hidden="true"/></Link></Button>;
}
function Hero() {
  return <>
    <section className="ob-hero bg-(--ob-ink)!" aria-labelledby="sales-title">
      <div className={`${wrap} grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-12 lg:gap-8 xl:gap-14 xl:py-24`}>
        <div className="min-w-0 lg:col-span-5">
          <p className="ob-kicker mb-5">AI SALES &amp; CRM</p>
          <h1 id="sales-title" className="ob-headline max-w-xl text-pretty lg:text-[clamp(4rem,5.15vw,4.75rem)]!">Turn conversations into <em>customers.</em></h1>
          <p className="ob-editorial mt-6 max-w-lg text-base leading-relaxed sm:text-lg">Capture more leads, automate follow-ups and manage every customer relationship with intelligent AI-powered sales systems built around your business.</p>
          <div className="mt-7 flex flex-wrap gap-3"><Intake dark>Build Your Sales System</Intake><Button asChild variant="outline" className={`${button} ob-outline px-5`}><Link to="#sales-demo" reloadDocument>Explore the AI Demo <ArrowDown aria-hidden="true"/></Link></Button></div>
        </div>
        <div className="min-w-0 lg:col-span-7"><HeroDashboard/></div>
      </div>
    </section>
    <nav aria-label="On this page" className={`${cream} border-y border-(--ob-line)`}><div className={`${wrap} flex flex-wrap gap-x-5 gap-y-0 py-1 sm:gap-x-8`}><span className="mr-auto flex min-h-11 items-center text-sm font-semibold">Connected sales systems</span>{[['Services','services'],['Live demo','demo'],['Analytics','analytics'],['ROI calculator','roi']].map(([label,id])=><Link key={id} to={`#sales-${id}`} reloadDocument className="ob-text-link inline-flex min-h-11 items-center text-sm font-semibold">{label}</Link>)}</div></nav>
  </>;
}

const comparison = [
  ['Before','Disconnected sales work',['Missed customer inquiries','Slow response times','Manual follow-ups','Disconnected customer data','Repetitive administrative work'],CircleSlash],
  ['After','A connected sales system',['Connected customer conversations','AI-assisted lead qualification','Automated follow-ups','Centralized customer profiles','Clear sales priorities'],Check],
] as const;

function Challenges() {
  return <section className={`${section} ${cream}`} aria-labelledby="sales-challenges-title"><div className={`${wrap} grid gap-7 lg:grid-cols-12 lg:gap-10`}>
    <div className="lg:col-span-4"><Heading id="sales-challenges-title" label="The sales challenge" intro="When enquiries live across inboxes and spreadsheets, the team spends time chasing context instead of helping customers.">Your sales team should spend more time selling.</Heading></div>
    <div className="grid gap-3 sm:grid-cols-2 lg:col-span-8">{comparison.map(([label,title,items,Icon],i)=><article className={`${sheet} p-5 sm:p-6 ${i===1?'bg-(--ob-sage)!':''}`} key={label}><p className="ob-kicker mb-2">{label}</p><h3 className="ob-subheading">{title}</h3><ul className="mt-4 divide-y divide-(--ob-line)">{items.map(item=><li key={item} className="flex gap-2 py-2.5 text-sm"><Icon size={16} className="mt-0.5 shrink-0 text-(--ob-accent)" aria-hidden="true"/>{item}</li>)}</ul></article>)}</div>
  </div></section>;
}
function Services() {
  return <section id="sales-services" className={section} aria-labelledby="sales-services-title"><div className={wrap}>
    <Heading id="sales-services-title" label="Six core services" intro="Start with one bottleneck or build a connected system. We design the tools around the way your team sells.">Everything your sales operation needs to work smarter.</Heading>
    <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{services.map(([title,description,example],i)=><article className={`${sheet} p-3 sm:p-4`} key={title}>
      <ServiceArt index={i}/><div className="px-1 pt-4 pb-2"><p className="ob-kicker mb-2">Service 0{i+1}</p><h3 className="ob-subheading">{title}</h3><p className="ob-editorial mt-2 text-base">{description}</p><p className="ob-muted mt-3 border-t border-(--ob-line) pt-3 text-sm"><strong>Example:</strong> {example}</p></div>
    </article>)}</div>
  </div></section>;
}
function Workflow() {
  const reduced=useReducedMotion();
  return <section className={`${section} ${cream}`} aria-labelledby="sales-flow-title"><div className={wrap}>
    <Heading id="sales-flow-title" label="How it works" intro="A customer can start in one channel and pick up in another. Your sales team sees the conversation, the opportunity and what needs attention.">One intelligent system. Every customer touchpoint.</Heading>
    <motion.div className="mt-7" initial={false} whileInView={reduced===false?'arrived':undefined} viewport={{once:true,amount:0.3}} variants={{arrived:{y:[7,0],transition:{duration:0.35,ease:'easeOut'}}}}><Flow/></motion.div>
  </div></section>;
}
function Advanced() {
  const [active,setActive]=useState('0');
  const selected=advanced[Number(active||0)];
  return <section className={section} aria-labelledby="sales-advanced-title"><div className={wrap}>
    <Heading id="sales-advanced-title" label="Advanced capabilities" intro="Automation can prepare the work. Your team decides which actions need a person’s sign-off.">Give every opportunity a clear next step.</Heading>
    <div className="mt-7 grid items-start gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] xl:gap-8">
      <div className="grid gap-3 rounded-xl bg-(--ob-sage) p-3 sm:p-5">
        <Pipeline/>
        <Window title="AI recommendations"><div className="p-3 sm:p-4" aria-live="polite"><div className={`${inset} p-3`}><p className="flex items-center gap-2 font-semibold"><Sparkles size={17} aria-hidden="true"/>{selected[2]}</p><p className="mt-2">{selected[3]}</p></div></div></Window>
      </div>
      <Accordion type="single" value={active} onValueChange={setActive} className="border-t border-(--ob-line)">{advanced.map(([title,copy],i)=><AccordionItem value={String(i)} key={title} className="border-(--ob-line)"><AccordionTrigger className="min-h-11 text-left text-base">{title}</AccordionTrigger><AccordionContent className="ob-muted ob-editorial text-base">{copy}</AccordionContent></AccordionItem>)}</Accordion>
    </div>
  </div></section>;
}
function Industries() {
  return <section className={section} aria-labelledby="sales-industry-title"><div className={wrap}>
    <Heading id="sales-industry-title" label="Industry applications" intro="Illustrative use cases, not client case studies.">Intelligent sales systems built for your industry.</Heading>
    <div className="mt-7 grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
      {industries.map(([title,description,photo,alt])=><article key={photo} className="min-w-0 border-b border-(--ob-line) pb-4"><Photo path={`sales-crm/${photo}.webp`} alt={alt} className="aspect-[4/3] rounded-lg"/><h3 className="ob-subheading mt-4">{title}</h3><p className="ob-editorial mt-2 text-base">{description}</p></article>)}
    </div>
  </div></section>;
}
function Proof() {
  const concepts=[['MDE AI','estate','Conversational property discovery','A concept for helping customers narrow a property search.'],['iPix','fashion','AI-powered visual workflows','A concept for organizing visual assets and creative reviews.'],['StartupAI','startup','AI-assisted startup planning','A concept for organizing market research and launch milestones.']];
  return <section className={`${section} ${cream}`} aria-labelledby="sales-proof-title"><div className={wrap}>
    <Heading id="sales-proof-title" label="Portfolio concepts" intro="These are illustrative interface concepts, not approved product screenshots or verified live features. Sales CRM integrations shown elsewhere on this page are proposed capabilities.">See what intelligent customer experiences can look like.</Heading>
    <div className="mt-7 grid gap-4 lg:grid-cols-3">{concepts.map(([title,kind,subtitle,copy])=><article className={`${sheet} p-4`} key={title}><div className="rounded-lg bg-(--ob-sage) p-2"><ProjectVisual kind={kind}/></div><h3 className="ob-subheading mt-4">{title}</h3><p className="mt-2 text-sm font-semibold">{subtitle}</p><p className="ob-muted mt-1 text-sm">{copy}</p></article>)}</div>
  </div></section>;
}
function StackAndProcess() {
  return <>
    <section className={section} aria-labelledby="sales-tech-title"><div className={`${wrap} grid gap-7 lg:grid-cols-12 lg:gap-10`}>
      <div className="lg:col-span-5"><Heading id="sales-tech-title" label="Technology & integrations" intro="The right integrations depend on your requirements, available APIs and permissions. These are technologies we can evaluate, not official partnerships.">Built around the tools your business already uses.</Heading></div>
      <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">{stack.map(([title,tools,copy])=><article className={`${inset} p-4`} key={title}><h3 className="ob-subheading">{title}</h3><p className="mt-2 text-sm font-semibold">{tools}</p><p className="ob-muted mt-2 text-sm">{copy}</p></article>)}</div>
    </div></section>
    <section className={`${section} ${cream}`} aria-labelledby="sales-process-title"><div className={wrap}>
      <Heading id="sales-process-title" label="Implementation process">From sales challenges to intelligent solutions.</Heading>
      <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:border-t lg:border-(--ob-accent)">{process.map(([title,copy,deliverable],i)=><li className="relative border-l border-(--ob-accent) pl-4 lg:border-l-0 lg:pt-6 lg:pr-5 lg:pl-0" key={title}><span aria-hidden="true" className="absolute -top-1.5 hidden size-3 rounded-full bg-(--ob-accent) lg:block"/><p className="ob-kicker mb-2">0{i+1}</p><h3 className="ob-subheading">{title}</h3><p className="ob-editorial mt-2 text-base">{copy}</p><p className="mt-3 text-sm font-semibold">Deliverable: {deliverable}</p></li>)}</ol>
    </div></section>
  </>;
}
export default function SalesCRMPage() {
  return <div className="ob-page sales-crm-page">
    <Hero/><Challenges/><Services/>
    <section id="sales-demo" className={`${section} ob-dark`} aria-labelledby="sales-demo-title"><div className={wrap}>
      <Heading id="sales-demo-title" label="Try the AI Sales Workspace" intro="Choose a scenario and follow the conversation through to a sales task. The demo uses fictional data. No live AI, CRM or messaging service is connected.">See how AI turns an inquiry into an opportunity.</Heading>
      <div className="mt-7"><SalesDemo/></div>
    </div></section>
    <Workflow/><Advanced/>
    <section id="sales-analytics" className={`${section} ${cream}`} aria-labelledby="sales-analytics-title"><div className={wrap}>
      <Heading id="sales-analytics-title" label="Analytics & forecasting" intro="See where leads come from, how they move through the pipeline and where your team spends time. These are sample figures, not client results.">Make better decisions with better sales intelligence.</Heading>
      <div className="mt-7"><SalesAnalytics/></div>
    </div></section>
    <section id="sales-roi" className={`${section} bg-(--ob-sage)`} aria-labelledby="sales-roi-title"><div className={wrap}>
      <Heading id="sales-roi-title" label="Sales automation ROI calculator" intro="Adjust the assumptions to estimate the value of time your team might spend on customers instead of manual work.">Discover how much time your sales team could recover.</Heading>
      <div className="mt-7"><SalesCalculator/></div>
      <div className="mt-5"><Intake>Scope Your Sales Automation</Intake></div>
    </div></section>
    <Industries/><Proof/><StackAndProcess/>
    <section className={section} aria-labelledby="sales-faq-title"><div className={`${wrap} grid gap-6 lg:grid-cols-12 lg:gap-10`}>
      <div className="lg:col-span-4"><Heading id="sales-faq-title" label="FAQ">What to know before you start.</Heading></div>
      <Accordion type="single" collapsible className="border-t border-(--ob-line) lg:col-span-8">{faqs.map(([question,answer],i)=><AccordionItem key={question} value={String(i)} className="border-(--ob-line)"><AccordionTrigger className="min-h-11 text-left text-base">{question}</AccordionTrigger><AccordionContent className="ob-muted ob-editorial text-base">{answer}</AccordionContent></AccordionItem>)}</Accordion>
    </div></section>
    <section className={`${section} ob-hero bg-(--ob-ink)!`} aria-labelledby="sales-cta-title"><div className={`${wrap} grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_auto]`}>
      <div><p className="ob-kicker mb-3">Start with your sales workflow</p><h2 id="sales-cta-title" className="ob-heading">Build a smarter sales operation.</h2><p className="ob-editorial mt-4 max-w-xl text-base leading-relaxed sm:text-lg">Connect your customer conversations, sales processes and business data with intelligent AI systems designed around your goals.</p></div>
      <div className="flex flex-wrap gap-3"><Intake dark>Start Your Project</Intake><Intake dark outline>Discuss Your Sales Workflow</Intake></div>
    </div></section>
  </div>;
}
