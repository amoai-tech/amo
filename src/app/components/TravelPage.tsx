import type { ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, ChartNoAxesCombined, Compass, Globe2, HandHeart, MessageCircle, Route, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import { Link } from 'react-router';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { Button } from './ui/button';
import { button, Photo } from './home/PremiumHomeVisuals';
import { BookingCalculator, BookingDemo, Concierge, TravelDashboard, TravelHeroPhoto, TravelPlanner, travelImage } from './travel/TravelEditorialDemos';
import { audiences, baymard, bookingSteps, faq, journey, process, report, reportPdf, services } from './travel/travelEditorialContent';
import '../pages/openbot.css';
import './travel/travel-editorial.css';

const wrap='ob-wrap max-w-7xl';
const cases=[
  ['Booking.com','AI Trip Planner','Conversational destination discovery and accommodation suggestions within the Booking.com experience.','https://news.booking.com/bookingcom-launches-new-ai-trip-planner-to-enhance-travel-planning-experience/','Booking.com announcement','cartagena'],
  ['Expedia','Conversational travel planning','Expedia was an early travel partner in OpenAI’s original ChatGPT plugins rollout.','https://openai.com/index/chatgpt-plugins/','OpenAI announcement','agency'],
  ['Agoda','Personalized recommendations','Its AI Vacation Planner uses traveler preferences to suggest destinations and itineraries.','https://cloud.google.com/customers/agoda','Google Cloud case study','island'],
  ['WeSpeak','Hotel booking automation','A hotel assistant supports guest conversations from the first enquiry through the booking flow.','https://cloud.google.com/customers/wespeak','Google Cloud case study','hotel'],
  ['Vail Resorts','AI destination concierge','My Epic Assistant helps guests find mountain information, pass options and lesson guidance.','https://www.epicpass.com/app.aspx?tc_1=3#MEA','My Epic official overview','kayak'],
] as const;
const ecosystem=[
  [Route,'AI travel planner'],[HandHeart,'AI concierge'],[MessageCircle,'Booking agent'],
  [Sparkles,'Marketing automation'],[ChartNoAxesCombined,'Business intelligence'],[Workflow,'Operations automation'],
] as const;
const integrations=[
  ['Property & inventory','Property management systems, booking engines, channel managers, travel inventory APIs'],
  ['Guest channels','Google Maps, WhatsApp Business, Stripe'],
  ['AI & application workflows','OpenAI, Claude, Gemini, CopilotKit, Supabase, n8n, Cloudinary'],
] as const;

function Heading({eyebrow,title,id,children}:{eyebrow:string;title:string;id:string;children?:ReactNode}){
  return <div className="mb-7 max-w-3xl sm:mb-10"><p className="ob-kicker">{eyebrow}</p><h2 id={id} className="ob-heading mt-3 !text-[clamp(2.3rem,3.65vw,3.25rem)]">{title}</h2>{children&&<p className="ob-editorial mt-4 max-w-2xl text-base leading-relaxed text-(--ob-muted) sm:text-lg">{children}</p>}</div>;
}
function ProjectLink(){
  return <Button asChild className={`${button} !rounded-sm bg-(--ob-warm) px-5 text-(--ob-ink) hover:bg-(--ob-sage)`}><Link to="/wizard">Start Your AI Project <ArrowUpRight size={16} aria-hidden="true"/></Link></Button>;
}

function Insights(){
  const stats=[['89%','of consumers want to use AI for future travel planning.'],['62%','of travelers surveyed have already used AI to plan or book a trip.'],['74%','of Latin American respondents reported using AI for trip planning.']] as const;
  const regions=[['Latin America',74],['Asia Pacific',74],['EMEA',51],['North America',49]] as const;
  return <section className="ob-section bg-(--ob-warm)" aria-labelledby="travel-insights-title"><div className={wrap}>
    <Heading eyebrow="01 / Industry perspective" id="travel-insights-title" title="Travel is entering a new era of intelligence.">Travelers want a simpler way to plan. For hotels and travel brands, that starts with better information, easier discovery and fewer steps to book.</Heading>
    <div className="grid min-w-0 gap-5 lg:grid-cols-[1.25fr_1fr] lg:items-start">
      <dl className="grid gap-4 border-y border-(--ob-line) py-5 sm:grid-cols-3">{stats.map(([value,detail])=><div key={value}><dt className="ob-story-title">{value}</dt><dd className="ob-editorial mt-2 max-w-72 text-base leading-relaxed">{detail}</dd></div>)}</dl>
      <figure className="min-w-0 rounded border border-(--ob-line) bg-white p-4 sm:p-5"><figcaption className="font-semibold">Reported AI use for trip planning by region</figcaption><dl className="mt-4 grid gap-3">{regions.map(([label,value])=><div key={label}><div className="flex justify-between gap-2 text-sm"><dt>{label}</dt><dd className="font-semibold">{value}%</dd></div><div className="mt-1 h-2 bg-(--ob-sage)" aria-hidden="true"><div className="h-full bg-(--ob-accent)" style={{width:`${value}%`}}/></div></div>)}</dl></figure>
    </div>
    <p className="mt-3 text-sm text-(--ob-muted)"><a href={report} className="ob-text-link inline-flex min-h-11 items-center">Booking.com Global AI Sentiment Report</a> · 23 July 2025 · Over 37,000 consumers across 33 markets. <a href={reportPdf} className="ob-text-link inline-flex min-h-11 items-center">Full report (PDF)</a>. Industry research, not AMO AI results.</p>
    <div className="mt-5 grid gap-3 border-t border-(--ob-line) pt-5 sm:grid-cols-3">{[['40%','did not offer popular travel filters.','Make it easier to search by what matters.'],['30%','did not prioritize accommodation booking search on the homepage.','Bring verified booking options closer to the enquiry.'],['57%','did not consistently show tour maps.','Give travelers a clearer sense of place.']].map(([value,detail,idea])=><div key={value} className="border border-(--ob-line) bg-white p-4"><p className="text-sm"><strong>{value}</strong> {detail}</p><p className="mt-2 text-sm text-(--ob-muted)">{idea}</p></div>)}</div>
    <a href={baymard} className="ob-text-link mt-1 inline-flex min-h-11 items-center text-sm">Baymard Travel Site UX research · 1 July 2025</a>
  </div></section>;
}

export default function TravelPage(){
  return <div className="ob-page travel-editorial">
    <section className="ob-hero grid bg-(--ob-ink) lg:grid-cols-[.94fr_1.06fr]" aria-labelledby="travel-title">
      <div className="self-center px-6 py-14 sm:px-12 sm:py-18 lg:py-16 lg:pr-8 lg:pl-[max(3rem,calc((100vw-80rem)/2))]">
        <p className="ob-kicker !text-(--ob-sand)"><span className="w-7 border-t border-(--travel-sand)" aria-hidden="true"/>Industries / Travel & Hospitality</p>
        <h1 id="travel-title" className="ob-headline mt-6 !text-[clamp(2.7rem,5.45vw,5rem)] !leading-[1.01]">Extraordinary journeys. <em className="!text-(--ob-sand)">Intelligent experiences.</em></h1>
        <p className="ob-editorial mt-5 max-w-lg text-base leading-relaxed sm:text-lg">Increase direct bookings, personalize every journey and give your team more time for exceptional hospitality.</p>
        <div className="mt-7 flex flex-wrap gap-3"><ProjectLink/><Button asChild variant="outline" className={`${button} ob-outline !rounded-sm`}><a href="#travel-solutions">Explore AI Solutions <ArrowDown size={16} aria-hidden="true"/></a></Button></div>
      </div>
      <figure className="relative isolate min-h-80 overflow-hidden bg-(--ob-sage) sm:min-h-110 lg:min-h-[39rem]"><TravelHeroPhoto/><figcaption className="absolute right-3 bottom-3 bg-(--ob-deep) px-3 py-2 text-sm !text-white">The coastal edit / Illustrative resort</figcaption></figure>
    </section>
    <Insights/>

    <section id="travel-solutions" tabIndex={-1} className="ob-section bg-white" aria-labelledby="travel-solutions-title"><div className={wrap}>
      <Heading eyebrow="02 / Flagship solutions" id="travel-solutions-title" title="Intelligent solutions for every stage of travel.">Start with a better booking journey, a more useful concierge or clearer insight into how your property is performing.</Heading>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{services.map(([title,detail,example,extra,to,img],i)=><article key={title} className="flex min-w-0 flex-col overflow-hidden rounded-sm border border-(--ob-line) bg-white">
        <div className="relative"><Photo path={travelImage(img)} className="aspect-[16/10]"/><span className="absolute right-2 bottom-2 rounded-sm bg-white px-2.5 py-1.5 text-sm font-semibold">{['Day-by-day planning','Guest assistance','Direct booking','Destination discovery','Repeat stays','Occupancy insights'][i]}</span></div>
        <div className="flex flex-1 flex-col p-4 sm:p-5"><p className="ob-kicker">0{i+1}</p><h3 className="ob-subheading mt-2">{title}</h3><p className="ob-editorial mt-2 text-base leading-relaxed">{detail}</p><p className="mt-2 text-sm text-(--ob-muted)"><strong>Example:</strong> {example}</p>
          <Accordion type="single" collapsible className="mt-2"><AccordionItem value="features" className="border-0"><AccordionTrigger className="min-h-11 text-left text-sm">What’s included</AccordionTrigger><AccordionContent className="text-sm text-(--ob-muted)">{extra}</AccordionContent></AccordionItem></Accordion>
          <Button asChild variant="link" className="ob-text-link mt-auto min-h-11 w-fit justify-start p-0 text-sm" aria-label={`Learn more about ${title}`}>{to.startsWith('#')?<a href={to}>Learn more <ArrowUpRight size={15} aria-hidden="true"/></a>:<Link to={to}>Learn more <ArrowUpRight size={15} aria-hidden="true"/></Link>}</Button>
        </div>
      </article>)}</div>
      <p className="mt-4 text-sm text-(--ob-muted)">Generated editorial scenes illustrate the experience; they are not photographs of bookable properties.</p>
    </div></section>

    <section id="travel-planner" tabIndex={-1} className="ob-section bg-(--ob-ink) text-white" aria-labelledby="travel-planner-title"><div className={wrap}>
      <p className="ob-kicker !text-(--ob-sand)">03 / Interactive trip planner</p><h2 id="travel-planner-title" className="ob-heading mt-3 !text-[clamp(2.3rem,3.65vw,3.25rem)]">From inspiration to extraordinary itineraries.</h2>
      <p className="ob-editorial mt-4 mb-7 max-w-2xl text-base text-(--ob-sage) sm:mb-10 sm:text-lg">Explore Cartagena in three styles. Change the trip length or budget, then select a day to see what’s in the plan.</p><TravelPlanner/>
    </div></section>

    <section id="travel-concierge" tabIndex={-1} className="ob-section bg-(--ob-warm)" aria-labelledby="travel-concierge-title"><div className={`${wrap} grid gap-5 lg:grid-cols-[.85fr_1.15fr] lg:items-center lg:gap-10`}>
      <div><Heading eyebrow="04 / Guest concierge" id="travel-concierge-title" title="Exceptional hospitality. Every hour of the day.">Give guests a place to ask for help in their language. Prepare routine requests, then bring in staff to verify availability or handle exceptions.</Heading>
      <figure className="overflow-hidden rounded-sm"><Photo path={travelImage('hotel')} alt="Illustrative hotel lobby with stone arches and tropical greenery" className="aspect-[16/10]"/><figcaption className="mt-2 text-sm text-(--ob-muted)">Illustrative property concept</figcaption></figure></div>
      <Concierge/>
    </div></section>

    <section id="travel-bookings" tabIndex={-1} className="ob-section bg-white" aria-labelledby="travel-bookings-title"><div className={wrap}>
      <Heading eyebrow="05 / Direct booking automation" id="travel-bookings-title" title="Turn conversations into booking opportunities.">Give guests a clear path from a WhatsApp enquiry to the hotel’s booking engine, with a person available when the request needs judgment.</Heading>
      <ol className="grid gap-2 lg:grid-cols-7 lg:gap-0">{bookingSteps.map(([title,description],i)=><li key={title} className="relative min-w-0 border-l border-(--ob-line) py-2 pl-4 lg:border-t lg:border-l-0 lg:px-3 lg:pt-4">
        <p className="ob-kicker">0{i+1}</p><p className="mt-1 font-semibold">{title}</p><p className="mt-1 text-sm text-(--ob-muted)">{description}</p>
        {i<bookingSteps.length-1&&<span className="absolute top-0 left-0 -translate-1/2 bg-white p-0.5 text-(--ob-accent) lg:right-0 lg:left-auto lg:translate-x-1/2" aria-hidden="true"><ArrowDown className="size-4 lg:hidden"/><ArrowRight className="hidden size-4 lg:block"/></span>}
      </li>)}</ol>
      <div className="mt-5 grid min-w-0 gap-4 lg:grid-cols-[.7fr_1.3fr] lg:items-center">
        <div className="rounded-sm border border-(--ob-line) bg-(--ob-warm) p-4"><p className="flex items-center gap-2 font-semibold"><HandHeart size={18} className="shrink-0" aria-hidden="true"/>Human assistance branch</p><p className="mt-2 text-sm leading-relaxed text-(--ob-muted)">After the conversation or availability check, route group bookings, accessibility questions and policy exceptions to staff with the enquiry attached.</p><Link to="/whatsapp-ai" className="ob-text-link mt-1 inline-flex min-h-11 items-center gap-2 text-sm">Explore WhatsApp AI <ArrowUpRight size={15} aria-hidden="true"/></Link></div>
        <BookingDemo/>
      </div>
    </div></section>

    <section className="ob-section bg-(--ob-warm)" aria-labelledby="travel-journey-title"><div className={wrap}>
      <Heading eyebrow="06 / The traveler journey" id="travel-journey-title" title="A better experience, from first look to return stay."/>
      <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{journey.map(([title,description,img],i)=><li key={title} className="min-w-0 border-b border-(--ob-line) pb-3"><Photo path={travelImage(img)} className="aspect-[4/3] rounded-sm"/><p className="ob-kicker mt-3">0{i+1}</p><h3 className="ob-subheading mt-1">{title}</h3><p className="mt-1.5 text-sm text-(--ob-muted)">{description}</p></li>)}</ol>
    </div></section>

    <section id="travel-intelligence" tabIndex={-1} className="ob-section bg-white" aria-labelledby="travel-intelligence-title"><div className={wrap}>
      <Heading eyebrow="07 / Hospitality intelligence" id="travel-intelligence-title" title="Better decisions behind every exceptional journey.">Compare two fictional properties and see how booking channels, occupancy and guest feedback could inform a hotel team’s next move.</Heading><TravelDashboard/>
    </div></section>

    <section className="ob-section bg-(--ob-warm)" aria-labelledby="travel-examples-title"><div className={wrap}>
      <Heading eyebrow="08 / External examples" id="travel-examples-title" title="How leading travel businesses are using AI.">These are third-party industry examples, not AMO AI clients. Editorial images do not depict the named businesses or their products.</Heading>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{cases.map(([brand,title,description,url,source,img])=><article key={brand} className="min-w-0 overflow-hidden rounded-sm border border-(--ob-line) bg-white">
        {img==='kayak'?<div className="flex aspect-[3/1] items-center bg-(--ob-sage) p-4 text-(--ob-ink)"><Compass size={30} aria-hidden="true"/></div>:<Photo path={travelImage(img)} className="aspect-[3/1]"/>}
        <div className="p-4"><p className="ob-kicker">{brand}</p><h3 className="ob-subheading mt-1">{title}</h3><p className="mt-2 text-sm leading-relaxed text-(--ob-muted)">{description}</p><a href={url} className="ob-text-link mt-1 inline-flex min-h-11 items-center gap-2 text-sm">{source}<ArrowUpRight size={15} className="shrink-0" aria-hidden="true"/></a></div>
      </article>)}</div>
    </div></section>

    <section className="ob-section bg-white" aria-labelledby="travel-audience-title"><div className={wrap}>
      <Heading eyebrow="09 / Who we serve" id="travel-audience-title" title="Built for the people behind the journey."/>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{audiences.map(([img,title,description,alt])=><article key={title} className="min-w-0 border-b border-(--ob-line) pb-4"><Photo path={travelImage(img)} alt={alt} className="aspect-[16/10] rounded-sm"/><h3 className="ob-subheading mt-3">{title}</h3><p className="mt-2 text-sm text-(--ob-muted)">{description}</p></article>)}</div>
    </div></section>

    <section className="ob-section bg-(--ob-sage)" aria-labelledby="travel-ecosystem-title"><div className={wrap}>
      <Heading eyebrow="10 / Connected travel ecosystem" id="travel-ecosystem-title" title="One system supporting the whole travel business.">Connect customer-facing tools and back-office workflows without forcing every team onto a new platform.</Heading>
      <div className="grid min-w-0 gap-3 md:grid-cols-[1fr_.85fr_1fr]">
        <div className="grid content-center gap-2">{ecosystem.slice(0,3).map(([Icon,title])=><p className="relative flex min-w-0 items-center gap-2 border border-(--ob-line) bg-white p-3 text-sm font-semibold after:absolute after:top-1/2 after:-right-3 after:hidden after:w-3 after:border-t after:border-(--ob-accent) md:after:block" key={title}><Icon size={17} className="shrink-0 text-(--ob-accent)" aria-hidden="true"/>{title}</p>)}</div>
        <div className="grid place-items-center bg-(--ob-ink) p-5 text-center text-white"><div><Globe2 size={24} className="mx-auto mb-2" aria-hidden="true"/><span className="ob-subheading block">AMO AI</span><p className="mt-1 text-sm text-(--ob-sage)">Travel intelligence</p></div></div>
        <div className="grid content-center gap-2">{ecosystem.slice(3).map(([Icon,title])=><p className="relative flex min-w-0 items-center gap-2 border border-(--ob-line) bg-white p-3 text-sm font-semibold before:absolute before:top-1/2 before:-left-3 before:hidden before:w-3 before:border-t before:border-(--ob-accent) md:before:block" key={title}><Icon size={17} className="shrink-0 text-(--ob-accent)" aria-hidden="true"/>{title}</p>)}</div>
      </div>
      <h3 className="ob-subheading mt-7">Potential integrations</h3><dl className="mt-3 grid gap-3 sm:grid-cols-3">{integrations.map(([title,detail])=><div key={title} className="border-t border-(--ob-accent) pt-3"><dt className="font-semibold">{title}</dt><dd className="mt-1 text-sm leading-relaxed text-(--ob-muted)">{detail}</dd></div>)}</dl><p className="mt-4 text-sm text-(--ob-muted)">Connections depend on project scope, provider access and permissions. No existing integration or partnership is implied.</p>
    </div></section>

    <section className="ob-section bg-white" aria-labelledby="travel-process-title"><div className={wrap}>
      <Heading eyebrow="11 / Implementation" id="travel-process-title" title="From AI opportunity to extraordinary experiences."/>
      <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{process.map(([title,detail],i)=><li key={title} className="border-t border-(--ob-line) pt-4"><p className="ob-kicker">0{i+1}</p><h3 className="ob-subheading mt-2">{title}</h3><p className="mt-2 text-sm text-(--ob-muted)">{detail}</p></li>)}</ol>
    </div></section>

    <section className="ob-section bg-(--ob-warm)" aria-labelledby="travel-calc-title"><div className={wrap}>
      <Heading eyebrow="12 / Booking impact calculator" id="travel-calc-title" title="Discover your booking opportunity.">Estimate what a hypothetical lift in enquiry-to-booking conversion could mean for direct booking revenue.</Heading><BookingCalculator/>
    </div></section>

    <section className="ob-section bg-white" aria-labelledby="travel-faq-title"><div className={`${wrap} grid gap-4 lg:grid-cols-[.75fr_1.25fr] lg:gap-10`}>
      <Heading eyebrow="13 / Frequently asked questions" id="travel-faq-title" title="Before we begin."/>
      <Accordion type="single" collapsible className="min-w-0 border-t border-(--ob-line)">{faq.map(([q,a],i)=><AccordionItem key={q} value={`travel-faq-${i}`} className="border-(--ob-line)"><AccordionTrigger className="min-h-11 text-left text-base">{q}</AccordionTrigger><AccordionContent className="ob-editorial text-base leading-relaxed text-(--ob-muted)">{a}</AccordionContent></AccordionItem>)}</Accordion>
    </div></section>

    <section className="ob-section ob-dark bg-(--ob-ink) text-white" aria-labelledby="travel-final-title"><div className={`${wrap} grid items-center gap-6 lg:grid-cols-[1.1fr_.9fr]`}>
      <div><p className="ob-kicker !text-(--ob-sand)"><ShieldCheck size={16} aria-hidden="true"/>Your next chapter</p><h2 id="travel-final-title" className="ob-heading mt-3 !text-[clamp(2.3rem,3.65vw,3.25rem)]">The next generation of travel starts here.</h2><p className="ob-editorial mt-4 max-w-xl text-base text-(--ob-sage) sm:text-lg">Build experiences that inspire travelers, create more booking opportunities and give your team more time for guests.</p><div className="mt-6 flex flex-wrap gap-3"><ProjectLink/><Button asChild variant="outline" className={`${button} !rounded-sm border-(--ob-sage) bg-transparent text-white hover:bg-white hover:text-(--ob-ink)`}><Link to="/services">Explore Our Services <ArrowRight size={16} aria-hidden="true"/></Link></Button></div></div>
      <figure><Photo path={travelImage('island')} alt="Illustrative aerial view of a tropical island surrounded by turquoise water" className="aspect-[2/1] rounded-sm"/><figcaption className="mt-2 text-sm text-(--ob-sage)">Illustrative Caribbean scene</figcaption></figure>
    </div></section>
  </div>;
}
