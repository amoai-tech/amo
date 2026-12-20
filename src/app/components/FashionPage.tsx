import type { ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, ChartNoAxesCombined, MessageCircle, Sparkles } from 'lucide-react';
import { Link } from 'react-router';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Button } from './ui/button';
import { button, Photo } from './home/PremiumHomeVisuals';
import { HeroPhoto, CommerceFlow, CreativeStudio, fashionImg, FashionDashboard, ImpactCalculator, Stylist } from './fashion/FashionEditorialDemos';
import { audiences, faq, services, stages } from './fashion/fashionEditorialContent';
import '../pages/openbot.css';
import './fashion/fashion-editorial.css';

const sizing = 'https://baymard.com/research-articles/apparel-size-information';
const luxury = 'https://www.bcg.com/publications/2025/why-luxury-experience-needs-an-ai-moment';
const cases = [
  ['Mango Stylist', 'A virtual stylist', 'Mango introduced a conversational assistant for outfit and product recommendations.', 'https://mangofashiongroup.com/en/w/mango-launches-mango-stylist-its-own-virtual-fashion-assistant', 'boutique', 'Mango Fashion Group'],
  ['Mango', 'Generative campaign imagery', 'Mango explored generative imagery for the Sunset Dream campaign from its teen line.', 'https://mangofashiongroup.com/en/w/mango-creates-the-first-campaign-generated-with-artificial-intelligence-for-its-teen-line', 'atelier', 'Mango Fashion Group'],
  ['Zalando', 'Conversational discovery', 'Zalando announced a fashion assistant that interprets shopping requests in everyday language.', 'https://corporate.zalando.com/en/technology/zalando-launch-fashion-assistant-powered-chatgpt', 'retail', 'Zalando announcement'],
  ['Breuninger', 'Virtual try-on', 'Breuninger explored helping customers visualize fashion on themselves before they purchase.', 'https://cloud.google.com/customers/breuninger', 'agency', 'Google Cloud customer profile'],
] as const;
const ecosystem = [
  ['Storefronts & checkout', 'Shopify · WooCommerce · Stripe'],
  ['Customer conversations', 'Instagram · WhatsApp Business'],
  ['AI & experience', 'OpenAI · Claude · Gemini · CopilotKit'],
  ['Data, media & workflows', 'Supabase · Cloudinary · n8n'],
] as const;
const wrap = 'ob-wrap max-w-7xl';

function Intro({index, label, title, children, id}:{index:string;label:string;title:string;children?:ReactNode;id?:string}){
  return <div className="mb-7 max-w-3xl sm:mb-10">
    <p className="ob-kicker"><span className="border-r border-current pr-2.5">{index}</span>{label}</p>
    <h2 id={id} className="ob-heading mt-3 text-pretty">{title}</h2>
    {children && <p className="ob-editorial ob-muted mt-4 max-w-2xl text-base leading-relaxed sm:text-lg">{children}</p>}
  </div>;
}

function ProjectLink(){return <Button asChild className={`${button} !rounded-none bg-(--ob-warm) px-5 text-(--ob-ink) hover:bg-(--ob-sage)`}><Link to="/wizard">Start Your AI Project <ArrowUpRight size={16} aria-hidden="true"/></Link></Button>;}

function InsightSection(){
  const stats = [
    ['83%','of desktop apparel sites in Baymard’s benchmark lacked sufficient sizing information.',sizing,'Baymard · Desktop'],
    ['87%','of mobile apparel sites in the same benchmark lacked sufficient sizing information.',sizing,'Baymard · Mobile'],
    ['56%','of luxury clients surveyed said they were dissatisfied with their luxury shopping experience.',luxury,'BCG · Luxury AI Global Survey'],
  ] as const;
  const chart = [['Shop more online now',38],['Shifted habits between online and stores',22]] as const;
  return <section className="ob-section bg-(--ob-warm)" aria-labelledby="fashion-insights-title">
    <div className={wrap}>
      <Intro index="01" label="Industry perspective" id="fashion-insights-title" title="A new era of fashion intelligence.">Better product discovery, more useful fit guidance and consistent service across channels are practical places to start.</Intro>
      <dl className="grid gap-5 border-y border-(--ob-line) py-6 sm:grid-cols-3 sm:gap-8">{stats.map(([value,detail,url,source])=><div key={value}>
        <dt className="ob-story-title">{value}</dt><dd className="ob-editorial mt-2 max-w-xs text-base leading-relaxed">{detail}</dd>
        <dd><a className="ob-text-link inline-flex min-h-11 items-center text-sm" href={url}>{source}</a></dd>
      </div>)}</dl>
      <div className="mt-7 grid gap-5 border border-(--ob-line) bg-white p-5 sm:p-7 lg:grid-cols-[1fr_1.3fr] lg:items-center">
        <div><p className="ob-kicker">Shopping behavior</p><h3 className="ob-subheading mt-2">Luxury shopping habits are shifting.</h3><p className="mt-2 text-sm text-(--ob-muted)">Compared with three to five years earlier, according to BCG’s 2025 research.</p></div>
        <dl aria-label="Selected survey responses, shown on a scale from zero to 100 percent" className="grid gap-3">{chart.map(([name,value])=><div key={name}><div className="flex justify-between gap-2 text-sm"><dt>{name}</dt><dd className="font-semibold">{value}%</dd></div><div className="mt-1.5 h-2 bg-(--ob-sage)" aria-hidden="true"><div className="h-full bg-(--ob-accent)" style={{width:`${value}%`}}/></div></div>)}</dl>
      </div>
      <p className="mt-4 text-sm text-(--ob-muted)">Published industry research, not AMO AI client results.</p>
    </div>
  </section>;
}

function ServiceVisual({id}:{id:string}){
  const ui = {
    dress: [Sparkles,'The evening edit','Under $300 · 3 sample pieces'],
    social: [MessageCircle,'Can I see the oxblood bag?','Catalog match · Reply draft'],
    blazer: [CheckSize,'Sizing assistant','Compare with verified measurements'],
    agency: [Sparkles,'Private collection preview','Segment · Returning clients'],
    retail: [ChartNoAxesCombined,'Inventory watch','Outerwear · Review replenishment'],
  } as const;
  const detail = ui[id as keyof typeof ui];
  const Icon = detail?.[0];
  return <div className="relative isolate aspect-[16/10] bg-(--ob-sage)">
    <Photo className="aspect-[16/10]" path={fashionImg(id)}/>
    {detail && Icon && <div className="absolute inset-x-3 bottom-3 flex items-center gap-2 border border-(--ob-line) bg-white p-2.5 text-sm text-(--ob-ink) shadow-sm"><Icon size={17} className="shrink-0 text-(--ob-accent)" aria-hidden="true"/><p><strong className="block">{detail[1]}</strong><span className="text-(--ob-muted)">{detail[2]}</span></p></div>}
  </div>;
}

function CheckSize(){return <span className="shrink-0 text-(--ob-accent)" aria-hidden="true">↔</span>;}

export default function FashionPage() {
  return <div className="ob-page fashion-editorial">
    <section className="ob-hero grid bg-(--ob-ink) lg:grid-cols-[.95fr_1.05fr]" aria-labelledby="fashion-title">
      <div className="self-center px-6 py-14 sm:px-12 sm:py-20 lg:py-14 lg:pr-9 lg:pl-[max(3rem,calc((100vw-80rem)/2))]">
        <p className="ob-kicker !text-(--ob-sand)"><span className="inline-block w-7 border-t border-(--fashion-champagne)" aria-hidden="true"/>Industries / Fashion & Luxury</p>
        <h1 id="fashion-title" className="ob-headline mt-6 !text-[clamp(2.75rem,5.4vw,5rem)] !leading-[1.02]">Fashion moves fast.<br/><em className="!text-(--ob-sand)">Your AI should move faster.</em></h1>
        <p className="ob-editorial mt-6 max-w-lg text-base leading-relaxed sm:text-lg">Create extraordinary campaigns, personalize every shopping experience and automate the business behind your brand.</p>
        <div className="mt-8 flex flex-wrap gap-3"><ProjectLink/><Button asChild variant="outline" className={`${button} ob-outline !rounded-none`}><a href="#fashion-solutions">Explore AI Solutions <ArrowDown size={16} aria-hidden="true"/></a></Button></div>
      </div>
      <figure className="relative isolate min-h-80 overflow-hidden bg-(--ob-sage) sm:min-h-112 lg:min-h-[38rem]">
        <HeroPhoto/>
        <figcaption className="absolute right-3 bottom-3 bg-(--ob-deep) px-3 py-2 text-sm !text-white">01 / The fashion intelligence edit</figcaption>
      </figure>
    </section>
    <InsightSection/>

    <section id="fashion-solutions" className="ob-section bg-white" tabIndex={-1} aria-labelledby="fashion-solutions-title">
      <div className={wrap}>
        <Intro index="02" label="Flagship solutions" id="fashion-solutions-title" title="Intelligent solutions for every stage of fashion.">Start with the part of your business where a better workflow would matter most.</Intro>
        <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">{services.map(([title,description,example,to,img],i)=><article key={title} className="flex min-w-0 flex-col border border-(--ob-line) bg-white">
          <ServiceVisual id={img}/>
          <div className="flex flex-1 flex-col p-5"><p className="ob-kicker">0{i+1}</p><h3 className="ob-subheading mt-2">{title}</h3><p className="ob-editorial mt-2 text-base leading-relaxed">{description}</p><p className="my-3 text-sm leading-relaxed text-(--ob-muted)"><strong>Example:</strong> {example}</p><Button asChild variant="link" className="ob-text-link mt-auto min-h-11 w-fit justify-start p-0 text-sm" aria-label={`Learn more about ${title}`}>{to.startsWith('#') ? <a href={to}>Learn more <ArrowUpRight size={15} aria-hidden="true"/></a> : <Link to={to}>Learn more <ArrowUpRight size={15} aria-hidden="true"/></Link>}</Button></div>
        </article>)}</div>
      </div>
    </section>

    <section id="fashion-studio" tabIndex={-1} className="ob-section bg-(--ob-warm)" aria-labelledby="fashion-studio-title"><div className={wrap}>
      <Intro index="03" label="The creative studio" id="fashion-studio-title" title="One product. Endless creative possibilities.">See how a single product reference can guide an editorial campaign, a social edit and a clean e-commerce image.</Intro>
      <CreativeStudio/>
    </div></section>

    <section id="fashion-stylist" tabIndex={-1} className="ob-section bg-(--ob-ink) text-white" aria-labelledby="fashion-stylist-title"><div className={wrap}>
      <p className="ob-kicker !text-(--ob-sand)">04 / The personal shopper</p><h2 id="fashion-stylist-title" className="ob-heading mt-3">Shopping becomes a conversation.</h2>
      <p className="ob-editorial mt-4 mb-7 max-w-2xl text-base leading-relaxed text-(--ob-sage) sm:mb-10 sm:text-lg">Try a fictional styling appointment. Change the occasion, style or budget to see how the edit changes.</p>
      <Stylist/>
    </div></section>

    <section id="fashion-commerce" tabIndex={-1} className="ob-section bg-white" aria-labelledby="fashion-commerce-title"><div className={wrap}>
      <Intro index="05" label="Conversational commerce" id="fashion-commerce-title" title="From inspiration to purchase.">Connect discovery, product questions and checkout without asking shoppers to repeat themselves.</Intro>
      <CommerceFlow/>
      <Link to="/whatsapp-ai" className="ob-text-link mt-6 inline-flex min-h-11 items-center gap-2 text-sm">Explore WhatsApp AI <ArrowUpRight size={16} aria-hidden="true"/></Link>
    </div></section>

    <section id="fashion-intelligence" tabIndex={-1} className="ob-section bg-(--ob-warm)" aria-labelledby="fashion-intelligence-title"><div className={wrap}>
      <Intro index="06" label="Fashion intelligence" id="fashion-intelligence-title" title="Make smarter decisions behind the scenes.">See what’s selling, what’s coming back and what needs a closer look, all in one collection workspace.</Intro>
      <FashionDashboard/>
    </div></section>

    <section className="ob-section bg-white" aria-labelledby="fashion-examples-title"><div className={wrap}>
      <Intro index="07" label="Industry examples" id="fashion-examples-title" title="How leading fashion brands are using AI.">External examples, not AMO AI client projects. Photography is illustrative and does not depict these brands or their campaigns.</Intro>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{cases.map(([brand,title,detail,url,img,source])=><article key={brand+title} className="min-w-0 border-t border-(--ob-line) pt-3">
        <Photo path={fashionImg(img)} className="aspect-[4/3]"/>
        <p className="ob-kicker mt-4">{brand}</p><h3 className="ob-subheading mt-1">{title}</h3><p className="mt-2 text-sm leading-relaxed text-(--ob-muted)">{detail}</p>
        <a href={url} className="ob-text-link inline-flex min-h-11 items-center gap-2 text-sm">{source}<ArrowUpRight className="shrink-0" size={15} aria-hidden="true"/></a>
      </article>)}</div>
    </div></section>

    <section className="ob-section bg-(--ob-warm)" aria-labelledby="fashion-who-title"><div className={wrap}>
      <Intro index="08" label="Who we serve" id="fashion-who-title" title="Built for the business behind the brand."/>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{audiences.map(([id,title,detail,alt])=><article key={id} className="min-w-0 bg-white">
        <Photo path={fashionImg(id)} className="aspect-[4/3]" alt={alt}/><div className="p-5"><h3 className="ob-subheading">{title}</h3><p className="mt-2 text-sm leading-relaxed text-(--ob-muted)">{detail}</p></div>
      </article>)}</div>
    </div></section>

    <section className="ob-section bg-white" aria-labelledby="fashion-process-title"><div className={wrap}>
      <Intro index="09" label="How we work" id="fashion-process-title" title="From AI opportunity to business impact."/>
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{stages.map(([title,detail,deliverable],i)=><li key={title} className="border-t border-(--ob-line) pt-4">
        <p className="ob-kicker">0{i+1}</p><h3 className="ob-subheading mt-2">{title}</h3><p className="mt-2 text-sm leading-relaxed text-(--ob-muted)">{detail}</p><p className="mt-3 text-sm font-semibold">{deliverable}</p>
      </li>)}</ol>
    </div></section>

    <section className="ob-section bg-(--ob-sage)" aria-labelledby="fashion-integrations-title"><div className={wrap}>
      <Intro index="10" label="Technology ecosystem" id="fashion-integrations-title" title="Built around the tools you already use.">These are potential integrations, not installed connections or partnerships. Availability depends on your APIs, data and permissions.</Intro>
      <div className="grid items-stretch gap-3 md:grid-cols-[1fr_auto_1fr] md:gap-0">
        {ecosystem.slice(0,2).map(([category,tools],i)=><div key={category} className={`min-w-0 border border-(--ob-line) bg-white p-5 md:col-start-1 md:mr-6 ${i===0?'md:row-start-1':'md:row-start-2'}`}><strong>{category}</strong><p className="mt-1 text-sm text-(--ob-muted)">{tools}</p></div>)}
        <div className="grid items-center bg-(--ob-ink) px-7 py-5 text-center text-white md:col-start-2 md:row-span-2 md:row-start-1"><p><strong className="ob-subheading block">AMO AI</strong><span className="mt-1 inline-block text-sm text-(--ob-sage)">Your fashion workflows</span></p></div>
        {ecosystem.slice(2).map(([category,tools],i)=><div key={category} className={`min-w-0 border border-(--ob-line) bg-white p-5 md:col-start-3 md:ml-6 ${i===0?'md:row-start-1':'md:row-start-2'}`}><strong>{category}</strong><p className="mt-1 text-sm text-(--ob-muted)">{tools}</p></div>)}
      </div>
    </div></section>

    <section className="ob-section bg-(--ob-warm)" aria-labelledby="fashion-impact-title"><div className={wrap}>
      <Intro index="11" label="Business impact calculator" id="fashion-impact-title" title="Discover your automation opportunity.">Estimate the time you might recover from repetitive reporting, catalog work or customer enquiries.</Intro>
      <ImpactCalculator/>
    </div></section>

    <section className="ob-section bg-white" aria-labelledby="fashion-faq-title"><div className={`${wrap} grid items-start gap-4 lg:grid-cols-[.8fr_1.2fr] lg:gap-12`}>
      <Intro index="12" label="Questions & answers" id="fashion-faq-title" title="Before we begin."/>
      <Accordion type="single" collapsible className="min-w-0 border-t border-(--ob-line)">{faq.map(([q,a],i)=><AccordionItem value={`fashion-faq-${i}`} key={q} className="border-(--ob-line)"><AccordionTrigger className="min-h-11 py-4 text-left text-base leading-snug">{q}</AccordionTrigger><AccordionContent className="ob-editorial pb-5 text-base leading-relaxed text-(--ob-muted)">{a}</AccordionContent></AccordionItem>)}</Accordion>
    </div></section>

    <section className="ob-section bg-(--ob-ink) text-white" aria-labelledby="fashion-final-title"><div className={`${wrap} grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-end`}>
      <div><p className="ob-kicker !text-(--ob-sand)">Your next collection</p><h2 id="fashion-final-title" className="ob-heading mt-3">The next chapter of fashion is intelligent.</h2><p className="ob-editorial mt-4 max-w-xl text-base leading-relaxed text-(--ob-sage) sm:text-lg">Build AI experiences that elevate your brand, delight your customers and simplify your operations.</p></div>
      <div className="flex flex-wrap items-center gap-3 lg:justify-end"><ProjectLink/><Button asChild className={`${button} !rounded-none border border-(--ob-sage) bg-transparent px-5 text-white hover:bg-white hover:text-(--ob-ink)`}><Link to="/services">Explore Our Services <ArrowRight size={16} aria-hidden="true"/></Link></Button></div>
    </div></section>
  </div>;
}
