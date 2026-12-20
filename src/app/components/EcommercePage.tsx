import type { ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, ChartNoAxesCombined, Check, Database, Globe2, MessageCircle, PackageCheck, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import { Link } from 'react-router';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Button } from './ui/button';
import { button, Photo, ProjectVisual } from './home/PremiumHomeVisuals';
import { CommerceDashboard, ContentGallery, Discovery, HeroCommerceVisual, image, interfaceFont, RevenueCalculator, Shopper } from './ecommerce/CommerceEditorialDemos';
import { advanced, collections, faq, industries, paths, process, safeguards, services } from './ecommerce/commerceEditorialContent';
import '../pages/openbot.css';
import './ecommerce/commerce-editorial.css';

const wrap='ob-wrap max-w-7xl';
const pillars=[
  [Globe2,'Customer channels','Online store · WhatsApp · Social media · Email'],
  [Sparkles,'Commerce intelligence','Interpret the request, check store data and choose the next step.'],
  [Workflow,'Retail workflows','Shopping · Support · Marketing · Analytics'],
  [Database,'Connected systems','Catalog · CRM · Orders · Inventory'],
] as const;

function Intro({eyebrow,title,id,children}:{eyebrow:string;title:string;id:string;children?:ReactNode}){
  return <div className="mb-7 max-w-3xl sm:mb-10">
    <p className="ob-kicker">{eyebrow}</p><h2 className="ob-heading mt-3 !text-[clamp(2.3rem,3.6vw,3rem)]" id={id}>{title}</h2>
    {children&&<p className="ob-editorial mt-4 max-w-2xl text-base leading-relaxed text-(--ob-muted) sm:text-lg">{children}</p>}
  </div>;
}

function ProjectLink({children}:{children:ReactNode}){
  return <Button asChild className={`${button} !rounded-sm bg-(--ob-warm) px-5 text-(--ob-ink) hover:bg-(--ob-sage)`}><Link to="/wizard">{children}<ArrowUpRight size={16} aria-hidden="true"/></Link></Button>;
}

function ServiceVisual({index}:{index:number}){
  const face=`${interfaceFont} grid min-h-40 content-center gap-2 bg-(--ob-warm) p-3 text-sm text-(--ob-ink) sm:p-4`;
  if(index===0)return <div className={face}><p className="flex items-center gap-2 font-semibold"><Sparkles size={15} aria-hidden="true"/>Shop by occasion</p><p className="w-fit rounded bg-white px-2 py-1.5">A dinner look under $250</p><div className="grid grid-cols-3 gap-1.5">{['dress','original','jewelry'].map(x=><Photo path={`fashion-editorial/${x}.webp`} className="aspect-[5/3] rounded-sm" key={x}/>)}</div></div>;
  if(index===1)return <div className={`${face} grid-cols-[1fr_1fr] items-center`}><Photo path={image('beauty')} className="aspect-square rounded-sm"/><div className="min-w-0"><p className="font-semibold">Complete the routine</p><p className="mt-2 border-t border-(--ob-line) pt-2">Cleanser</p><p className="mt-2 border-t border-(--ob-line) pt-2">Pairs with daily moisturizer</p></div></div>;
  if(index===2)return <div className="grid min-h-40 grid-cols-2 bg-(--ob-warm)"><Photo path="fashion-editorial/original.webp" className="h-full min-h-40" alt="Neutral handbag catalog concept"/><Photo path="fashion-editorial/campaign.webp" className="h-full min-h-40" alt="Campaign concept for the same oxblood handbag"/></div>;
  if(index===3)return <div className={face}><p className="flex items-center gap-2 font-semibold"><MessageCircle size={16} aria-hidden="true"/>Order assistance</p><p className="ml-auto rounded bg-(--ob-sage) px-3 py-2">Where’s my order?</p><p className="w-fit rounded bg-white px-3 py-2">I can check after verifying access.</p></div>;
  if(index===4)return <div className={face}><p className="flex items-center gap-2 font-semibold"><Workflow size={16} aria-hidden="true"/>Cart follow-up</p><ol className="mt-1 grid grid-cols-3 gap-1">{['Cart left','Check opt-in','Draft reminder'].map(x=><li key={x} className="grid min-w-0 place-content-center rounded-sm border border-(--ob-line) bg-white p-1.5 text-center">{x}</li>)}</ol><p className="text-(--ob-muted)">Skip if the shopper has opted out.</p></div>;
  return <div className={face}><p className="flex items-center gap-2 font-semibold"><ChartNoAxesCombined size={16} aria-hidden="true"/>Stock watch · Sample</p><dl className="grid gap-2">{[['Oak side table','Review reorder'],['Linen table lamp','Stock on hand']].map(([item,level],i)=><div key={item}><div className="flex flex-wrap justify-between gap-1"><dt>{item}</dt><dd>{level}</dd></div><div className="mt-1 h-2 rounded bg-(--ob-sage)" aria-hidden="true"><div className={`h-full rounded bg-(--ob-accent) ${i===0?'w-1/4':'w-3/4'}`}/></div></div>)}</dl></div>;
}

export default function EcommercePage(){
  return <div className="ob-page commerce-editorial">
    <section className="ob-hero bg-(--ob-ink)" aria-labelledby="commerce-title"><div className={`${wrap} grid items-center gap-9 py-13 sm:py-18 lg:grid-cols-[.9fr_1.15fr] lg:gap-10 lg:py-20`}>
      <div className="min-w-0">
        <p className="ob-kicker !text-(--ob-sage)"><span className="w-7 border-t border-current" aria-hidden="true"/>AI for E-commerce & Retail</p>
        <h1 className="ob-headline mt-6 !text-[clamp(2.75rem,5.25vw,4.75rem)] !leading-[1.02]" id="commerce-title">Smarter shopping.<br/> <em className="!text-(--ob-sage)">Stronger growth.</em></h1>
        <p className="ob-editorial mt-6 max-w-lg text-base leading-relaxed sm:text-lg">Help customers find the right products, give them a reason to return, and automate the work behind each order.</p>
        <div className="mt-7 flex flex-wrap gap-3"><ProjectLink>Build Your AI Commerce Solution</ProjectLink><Button asChild variant="outline" className={`${button} ob-outline !rounded-sm`}><a href="#commerce-shopper">Experience the AI Shopper <ArrowDown size={16} aria-hidden="true"/></a></Button></div>
      </div>
      <HeroCommerceVisual/>
    </div></section>

    <section className="ob-section bg-(--ob-warm)" aria-labelledby="commerce-opportunities-title"><div className={`${wrap} grid items-start gap-7 lg:grid-cols-[.8fr_1.2fr] lg:gap-12`}>
      <Intro eyebrow="01 / The opportunity" id="commerce-opportunities-title" title="A better shopping experience. A smarter business.">From the first product question to the next order, make each step easier for the shopper and the team behind the store.</Intro>
      <div className="min-w-0 border border-(--ob-line) bg-white"><div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 border-b border-(--ob-line) px-3 py-3 text-sm font-semibold sm:px-5"><p>Traditional commerce</p><span className="w-4" aria-hidden="true"/><p>Intelligent commerce</p></div>
        <ul className="divide-y divide-(--ob-line)">{paths.map(([before,after])=><li key={before} className="grid min-h-11 grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 py-2 text-sm sm:px-5"><span className="text-(--ob-muted)">{before}</span><ArrowRight size={16} className="text-(--ob-accent)" aria-hidden="true"/><strong>{after}</strong></li>)}</ul>
      </div>
    </div></section>

    <section className="ob-section bg-white" aria-labelledby="commerce-services-title"><div className={wrap}>
      <Intro eyebrow="02 / Core services" id="commerce-services-title" title="Intelligence across your entire commerce operation."/>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map(([title,detail,example,to],i)=><article key={title} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-(--ob-line) bg-white">
        <ServiceVisual index={i}/><div className="flex flex-1 flex-col p-5"><p className="ob-kicker">0{i+1}</p><h3 className="ob-subheading mt-2">{title}</h3><p className="ob-editorial mt-2 text-base leading-relaxed">{detail}</p><p className="my-3 text-sm text-(--ob-muted)"><strong>Example:</strong> {example}</p>
        <Button asChild variant="link" className="ob-text-link mt-auto min-h-11 w-fit justify-start p-0 text-sm" aria-label={`Explore ${title}`}>{to.startsWith('#')?<a href={to}>Explore solution <ArrowUpRight size={15} aria-hidden="true"/></a>:<Link to={to}>Explore solution <ArrowUpRight size={15} aria-hidden="true"/></Link>}</Button></div>
      </article>)}</div>
    </div></section>

    <section id="commerce-shopper" tabIndex={-1} className="ob-section bg-(--ob-ink) text-white" aria-labelledby="commerce-shopper-title"><div className={wrap}>
      <p className="ob-kicker !text-(--ob-sage)">03 / Interactive demo</p><h2 className="ob-heading mt-3 !text-[clamp(2.3rem,3.6vw,3rem)]" id="commerce-shopper-title">Experience the future of online shopping.</h2><p className="ob-editorial mt-4 mb-7 max-w-2xl text-base text-(--ob-sage) sm:mb-10 sm:text-lg">Choose a shopper’s request and build a bag from the recommended products. The bag stays with you as you switch departments.</p>
      <Shopper/>
    </div></section>

    <section id="commerce-discovery" tabIndex={-1} className="ob-section bg-(--ob-warm)" aria-labelledby="commerce-discovery-title"><div className={`${wrap} grid min-w-0 gap-5 lg:grid-cols-[.72fr_1.28fr] lg:items-center lg:gap-10`}>
      <div><Intro eyebrow="04 / Product discovery" id="commerce-discovery-title" title="Help every customer find what they’re looking for.">Let shoppers describe what they need rather than guess which category or filter will get them there.</Intro>
      <ul className="grid gap-2 text-sm text-(--ob-muted)">{['Find similar products with a visual reference.','Compare relevant details and see complementary picks.','Offer shopping guidance in the customer’s language.'].map(x=><li key={x} className="flex gap-2"><Check size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-(--ob-accent)"/>{x}</li>)}</ul></div>
      <Discovery/>
    </div></section>

    <section className="ob-section bg-white" aria-labelledby="commerce-flow-title"><div className={wrap}>
      <Intro eyebrow="05 / Connected commerce" id="commerce-flow-title" title="One intelligent ecosystem. Every customer touchpoint.">A shopper’s product question can draw on the same catalog and order information that your support and operations teams use.</Intro>
      <ol className="grid gap-4 lg:grid-cols-4 lg:gap-0">{pillars.map(([Icon,title,detail],i)=><li key={title} className="relative min-w-0 border-l border-(--ob-line) py-2 pl-5 lg:border-t lg:border-l-0 lg:px-5 lg:pt-6">
        <div className="ob-icon"><Icon size={18} aria-hidden="true"/></div><h3 className="ob-subheading mt-3">{title}</h3><p className="mt-2 max-w-64 text-sm leading-relaxed text-(--ob-muted)">{detail}</p>{i<pillars.length-1&&<span className="absolute top-0 left-0 -translate-1/2 bg-white p-0.5 text-(--ob-accent) lg:right-0 lg:left-auto lg:translate-x-1/2" aria-hidden="true"><ArrowDown className="size-4 lg:hidden"/><ArrowRight className="hidden size-4 lg:block"/></span>}
      </li>)}</ol>
    </div></section>

    <section id="commerce-content" tabIndex={-1} className="ob-section bg-(--ob-warm)" aria-labelledby="commerce-content-title"><div className={wrap}>
      <Intro eyebrow="06 / Visual commerce" id="commerce-content-title" title="Create more compelling product experiences.">Start with one product reference, then explore settings for a listing, a seasonal campaign or a social post.</Intro>
      <ContentGallery/>
    </div></section>

    <section className="ob-section bg-white" aria-labelledby="commerce-industries-title"><div className={wrap}>
      <Intro eyebrow="07 / Retail sectors" id="commerce-industries-title" title="Intelligent commerce for every kind of retailer."/>
      <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">{industries.map(([id,title,detail,alt])=><article key={id} className="min-w-0 border-b border-(--ob-line) pb-4">
        <Photo path={image(id)} className="aspect-[16/10] rounded-sm" alt={alt}/><h3 className="ob-subheading mt-3">{title}</h3><p className="mt-2 text-sm leading-relaxed text-(--ob-muted)">{detail}</p>{id==='fashion'&&<Link to="/industries/fashion" className="ob-text-link inline-flex min-h-11 items-center gap-1 text-sm">Explore fashion solutions <ArrowUpRight size={14} aria-hidden="true"/></Link>}
      </article>)}</div>
    </div></section>

    <section id="commerce-analytics" tabIndex={-1} className="ob-section bg-(--ob-warm)" aria-labelledby="commerce-analytics-title"><div className={wrap}>
      <Intro eyebrow="08 / Commerce analytics" id="commerce-analytics-title" title="Turn retail data into better decisions.">See where shoppers drop out, which channels contribute revenue and how often customers come back. Every number below is illustrative.</Intro>
      <CommerceDashboard/>
    </div></section>

    <section className="ob-section bg-white" aria-labelledby="commerce-revenue-title"><div className={wrap}>
      <Intro eyebrow="09 / Revenue opportunity calculator" id="commerce-revenue-title" title="Explore the growth potential of your online store.">Model a relative lift in conversion. A 15% relative lift takes a 3.0% conversion rate to 3.45%, not 18%.</Intro>
      <RevenueCalculator/>
    </div></section>

    <section className="ob-section bg-(--ob-warm)" aria-labelledby="commerce-advanced-title"><div className={wrap}>
      <Intro eyebrow="10 / Advanced capabilities" id="commerce-advanced-title" title="Give your team better ways to make decisions."/>
      <div className="grid min-w-0 items-start gap-5 lg:grid-cols-[1fr_1fr] lg:gap-10">
        <div className={`${interfaceFont} min-w-0 overflow-hidden rounded-lg border border-(--ob-line) bg-white`}>
          <Photo path={image('online')} className="aspect-[5/2]" alt="Retail team preparing orders for shipment" />
          <div className="p-4 sm:p-5"><p className="font-semibold">Store operations · Sample review queue</p><dl className="mt-3 divide-y divide-(--ob-line) text-sm">{[['Replenishment suggestion','Review draft'],['Product copy for spring collection','Needs approval'],['Order exception','Assigned to support']].map(([name,status])=><div className="flex flex-wrap justify-between gap-1.5 py-2.5" key={name}><dt>{name}</dt><dd className="font-semibold text-(--ob-muted)">{status}</dd></div>)}</dl></div>
        </div>
        <Accordion type="single" collapsible className="min-w-0 border-t border-(--ob-line)">{advanced.map(([name,detail],i)=><AccordionItem key={name} value={`advanced-${i}`} className="border-(--ob-line)"><AccordionTrigger className="min-h-11 text-left text-base">{name}</AccordionTrigger><AccordionContent className="ob-editorial text-base leading-relaxed text-(--ob-muted)">{detail}</AccordionContent></AccordionItem>)}</Accordion>
      </div>
    </div></section>

    <section className="ob-section bg-white" aria-labelledby="commerce-integrations-title"><div className={wrap}>
      <Intro eyebrow="11 / Technology & integrations" id="commerce-integrations-title" title="Intelligence that connects with your existing store.">These are potential tools, not installed integrations or official partnerships. What we connect depends on your store, available APIs and permissions.</Intro>
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{collections.map(([title,tools])=><div key={title} className="min-w-0 border-t border-(--ob-accent) bg-(--ob-warm) p-4"><dt className="font-semibold">{title}</dt><dd className="mt-2 text-sm leading-relaxed text-(--ob-muted)">{tools}</dd></div>)}</dl>
    </div></section>

    <section className="ob-section bg-(--ob-warm)" aria-labelledby="commerce-portfolio-title"><div className={wrap}>
      <Intro eyebrow="12 / Portfolio concepts" id="commerce-portfolio-title" title="From AI concepts to real applications.">Two portfolio ideas show how visual workflows and conversational discovery could be adapted to commerce. These are illustrative interfaces, not approved screenshots or deployed retail client solutions.</Intro>
      <div className="grid min-w-0 gap-5 md:grid-cols-2">{[['fashion','iPix','A visual review workflow could help teams compare product treatments and approve campaign assets.'],['estate','MDE AI','A guided property search illustrates how a retail assistant could ask about preferences and suggest matching products.']].map(([kind,title,detail])=><article key={kind} className="min-w-0 rounded-lg border border-(--ob-line) bg-white p-4 sm:p-5"><h3 className="ob-subheading">{title}</h3><p className="mt-2 mb-4 text-sm leading-relaxed text-(--ob-muted)">{detail}</p><ProjectVisual kind={kind}/></article>)}</div>
      <Link to="/projects" className="ob-text-link mt-4 inline-flex min-h-11 items-center gap-2 text-sm">Explore our projects <ArrowUpRight size={15} aria-hidden="true"/></Link>
    </div></section>

    <section className="ob-section bg-white" aria-labelledby="commerce-process-title"><div className={wrap}>
      <Intro eyebrow="13 / Implementation" id="commerce-process-title" title="From commerce challenges to intelligent solutions."/>
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">{process.map(([title,detail],i)=><li key={title} className="min-w-0 border-t border-(--ob-line) pt-4"><p className="ob-kicker">0{i+1}</p><h3 className="ob-subheading mt-2">{title}</h3><p className="mt-2 text-sm leading-relaxed text-(--ob-muted)">{detail}</p></li>)}</ol>
    </div></section>

    <section className="ob-section bg-(--ob-sage)" aria-labelledby="commerce-trust-title"><div className={`${wrap} grid gap-4 lg:grid-cols-[.75fr_1.25fr] lg:gap-9`}>
      <div><ShieldCheck size={27} className="mb-4 text-(--ob-accent)" aria-hidden="true"/><Intro eyebrow="14 / Responsible commerce" id="commerce-trust-title" title="Keep trust at the center of the experience.">Know what information the system can access, when a person reviews it, and how a shopper reaches your team.</Intro></div>
      <dl className="grid gap-4 sm:grid-cols-2">{safeguards.map(([title,detail])=><div key={title} className="border-t border-(--ob-accent) pt-3"><dt className="font-semibold">{title}</dt><dd className="mt-1 text-sm leading-relaxed text-(--ob-muted)">{detail}</dd></div>)}</dl>
    </div></section>

    <section className="ob-section bg-white" aria-labelledby="commerce-faq-title"><div className={`${wrap} grid gap-4 lg:grid-cols-[.75fr_1.25fr] lg:gap-10`}>
      <Intro eyebrow="15 / Frequently asked questions" id="commerce-faq-title" title="Before we build."/>
      <Accordion type="single" collapsible className="min-w-0 border-t border-(--ob-line)">{faq.map(([q,a],i)=><AccordionItem key={q} value={`commerce-faq-${i}`} className="border-(--ob-line)"><AccordionTrigger className="min-h-11 text-left text-base">{q}</AccordionTrigger><AccordionContent className="ob-editorial text-base leading-relaxed text-(--ob-muted)">{a}</AccordionContent></AccordionItem>)}</Accordion>
    </div></section>

    <section className="ob-section ob-dark bg-(--ob-ink) text-white" aria-labelledby="commerce-final-title"><div className={`${wrap} grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end`}>
      <div><p className="ob-kicker !text-(--ob-sage)"><PackageCheck size={17} aria-hidden="true"/>Your next step</p><h2 className="ob-heading mt-3 !text-[clamp(2.3rem,3.6vw,3rem)]" id="commerce-final-title">Build the future of your store.</h2><p className="ob-editorial mt-4 max-w-xl text-base leading-relaxed text-(--ob-sage) sm:text-lg">Create better shopping experiences, stronger customer relationships and more efficient commerce operations with AI built around your business.</p></div>
      <div className="flex flex-wrap gap-3"><ProjectLink>Start Your AI Commerce Project</ProjectLink><Button asChild variant="outline" className={`${button} !rounded-sm border-(--ob-sage) bg-transparent text-white hover:bg-white hover:text-(--ob-ink)`}><Link to="/booking">Discuss Your Store <ArrowUpRight size={16} aria-hidden="true"/></Link></Button></div>
    </div></section>
  </div>;
}
