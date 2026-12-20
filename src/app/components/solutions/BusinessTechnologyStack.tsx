import { useState, type ReactNode } from 'react';
import {
  ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Check, CircleCheck,
  CreditCard, FileText, Globe2, ImageOff, Mail, MapPin, MessageCircle,
  Shirt, Users,
} from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import '../../pages/openbot.css';

const asset = (name: string) => `${import.meta.env.BASE_URL}solutions-stack/${name}`;
const panel = 'min-w-0 rounded-xl border border-(--ob-line) bg-white shadow-lg shadow-(--ob-deep)/10';
const demoButton = 'ob-outline h-auto min-h-11 whitespace-normal rounded-full border-(--ob-accent) px-4 text-(--ob-ink) focus-visible:ring-(--ob-accent) motion-reduce:transition-none';

const stories = [
  {
    sector: 'Real estate',
    title: 'Your Own AI Assistants',
    description: 'Give customers and employees an assistant that answers questions and helps them take the next step.',
    example: 'A real estate company helps buyers find properties and request viewings without waiting for an agent to reply.',
    tools: [['CopilotKit', 'copilotkit'], ['Mastra', 'mastra']],
  }, {
    sector: 'Marketing',
    title: 'Intelligence That Helps You Work Smarter',
    description: 'Research information, analyze documents and turn what you learn into business content your team can review.',
    example: 'A marketing agency compares competitors and uses the findings to prepare a campaign plan.',
    tools: [['OpenAI', 'openai'], ['Claude', 'claude'], ['Gemini', 'gemini']],
  }, {
    sector: 'Fashion',
    title: 'Keep Your Business Information Organized',
    description: 'Keep customer records, documents, images and videos easy to find and ready to use.',
    example: 'A fashion company brings its product catalog, campaign assets and customer records into one workspace.',
    tools: [['Supabase', 'supabase'], ['Cloudinary', 'cloudinary']],
  }, {
    sector: 'Beauty & wellness',
    title: 'Connect With Customers and Get Paid',
    description: 'Handle messages, book appointments, collect payments and follow up without switching between tools.',
    example: 'A salon books a cut over WhatsApp, collects a deposit and sends the client a confirmation.',
    tools: [['Stripe', 'stripe'], ['WhatsApp Business', 'whatsapp'], ['Email', null]],
  }, {
    sector: 'Tourism',
    title: 'Reliable Applications That Grow With You',
    description: 'Launch websites, AI assistants and business apps that work across devices and can grow with demand.',
    example: 'A tourism company launches an online travel concierge so visitors can plan trips from a laptop or phone.',
    tools: [['Vercel', 'vercel'], ['Railway', 'railway']],
  },
] as const;

const properties = [
  { type: 'Condo', name: 'West End Condo', detail: 'West End · 2 beds · $849,000', photo: 'condo.webp', alt: 'Sunlit condo with a beige sofa and wide windows' },
  { type: 'Townhome', name: 'Kitsilano Townhome', detail: 'Kitsilano · 2 beds · $899,000', photo: 'townhome.webp', alt: 'Wood-clad townhome framed by courtyard greenery' },
] as const;

function Photo({ file, alt, className }: { file: string; alt: string; className: string }) {
  const [failed, setFailed] = useState(false);
  return failed
    ? <div className={`${className} grid place-items-center bg-(--ob-sage) p-3 text-center text-sm`} role="img" aria-label={`${alt} — image unavailable`}><span><ImageOff className="mx-auto mb-1 size-5" aria-hidden="true" />Image unavailable</span></div>
    : <img className={`${className} block w-full object-cover`} src={asset(file)} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} />;
}

function ToolMark({ name, mark }: { name: string; mark: string | null }) {
  const [failed, setFailed] = useState(false);
  return (
    <li className="flex items-center gap-2 rounded-full border border-(--ob-line) bg-white px-3 py-1.5 text-sm font-medium">
      {mark === null ? <Mail className="size-4" aria-hidden="true" />
        : !failed && <img className="size-4 shrink-0" src={asset(`${mark}.svg`)} alt="" loading="lazy" onError={() => setFailed(true)} />}
      {name}
    </li>
  );
}

function StoryCopy({ index }: { index: number }) {
  const { sector, title, description, example, tools } = stories[index];
  return (
    <div className="min-w-0">
      <p className="ob-kicker mb-3">0{index + 1} / {sector}</p>
      <motion.h3 id={`solutions-story-${index}`} className="ob-story-title text-pretty">{title}</motion.h3>
      <p className="ob-editorial ob-muted mt-4 leading-relaxed">{description}</p>
      <div className="mt-6 border-l-2 border-(--ob-accent) pl-4">
        <p className="text-sm font-semibold">Illustrative example</p>
        <p className="ob-editorial mt-1 text-sm leading-relaxed">{example}</p>
      </div>
      <div className="mt-6">
        <p className="ob-muted mb-2 text-sm font-medium">Powered by</p>
        <ul className="flex flex-wrap gap-2" aria-label={`${sector} technologies`}>
          {tools.map(([name, mark]) => <ToolMark key={name} name={name} mark={mark} />)}
        </ul>
      </div>
    </div>
  );
}

function Stage({ tone, label, children }: { tone: string; label: string; children: ReactNode }) {
  return (
    <figure className={`min-w-0 rounded-2xl p-3.5 sm:p-6 lg:p-8 ${tone}`}>
      <figcaption className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-current/20 pb-3 text-sm">
        <span className="font-semibold">{label}</span><span>Illustrative preview</span>
      </figcaption>
      {children}
    </figure>
  );
}

function WindowBar({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return <div className="flex items-center gap-2 rounded-t-xl border-b border-(--ob-line) bg-(--ob-lighter) px-3.5 py-2.5 text-sm font-semibold">{icon}{children}</div>;
}

function PropertyConcierge() {
  const [selected, setSelected] = useState(0);
  const [requested, setRequested] = useState(false);
  const listing = properties[selected];
  return (
    <Stage tone="bg-(--ob-sage)" label="Harbour Homes · Property concierge">
      <div className={panel}>
        <WindowBar icon={<MessageCircle className="size-4" aria-hidden="true" />}>Find a home in Vancouver</WindowBar>
        <div className="grid items-start gap-3 p-3 sm:grid-cols-2 sm:gap-4 sm:p-4">
          <div className="min-w-0 space-y-3 text-sm">
            <p className="rounded-xl rounded-tr-none bg-(--ob-sage) p-3">“Can you show me two-bedroom homes under $900,000?”</p>
            <p className="leading-relaxed">I found two matches. Compare the listings or try requesting a viewing.</p>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Example properties">
              {properties.map(({ type }, index) => (
                <Button
                  key={type}
                  type="button"
                  variant="outline"
                  className={`${demoButton} aria-pressed:bg-(--ob-ink)! aria-pressed:text-white!`}
                  aria-pressed={selected === index}
                  onClick={() => { if (index !== selected) { setSelected(index); setRequested(false); } }}
                >{type}</Button>
              ))}
            </div>
          </div>
          <div className="min-w-0 overflow-hidden rounded-xl border border-(--ob-line)">
            <Photo key={listing.photo} file={listing.photo} alt={listing.alt} className="aspect-video" />
            <div className="p-3 text-sm">
              <p className="font-semibold">{listing.name}</p>
              <p className="ob-muted mt-1 leading-snug">{listing.detail}</p>
              <Button type="button" variant="outline" className={`${demoButton} mt-3 w-full aria-disabled:bg-(--ob-sage)!`} aria-disabled={requested} onClick={() => { if (!requested) setRequested(true); }}>
                {requested ? <Check aria-hidden="true" /> : <CalendarDays aria-hidden="true" />}
                {requested ? 'Viewing request ready' : 'Try a viewing request'}
              </Button>
            </div>
          </div>
        </div>
        <p className="border-t border-(--ob-line) px-4 py-2.5 text-sm" role="status">
          {requested ? `Demo request prepared for ${listing.name}. Nothing was sent.` : 'Sample listings · No real requests are sent.'}
        </p>
      </div>
    </Stage>
  );
}

const comparisons = [
  ['Northline', 'Paid social', 'Show product demos'],
  ['Fieldwork', 'Email', 'Add customer stories'],
  ['Daymark', 'Search', 'Answer buying questions'],
] as const;

function ResearchPreview() {
  return (
    <Stage tone="bg-(--ob-sand)" label="Fieldnote Studio · Campaign research">
      <div className="grid min-w-0 gap-3">
        <div className={`${panel} p-3.5 text-sm`}>
          <p className="font-semibold">Campaign planning conversation</p>
          <p className="mt-2 rounded-xl rounded-tr-none bg-(--ob-warm) p-3">“Compare these three competitors and find a way for our launch to stand out.”</p>
          <p className="mt-2 leading-relaxed"><strong>Research assistant:</strong> All three focus on features. Let’s show the product in use, then follow up with a customer story.</p>
        </div>
        <div className={panel}>
          <WindowBar icon={<FileText className="size-4" aria-hidden="true" />}>Competitor comparison</WindowBar>
          <table className="w-full table-fixed text-left text-sm leading-snug">
            <caption className="sr-only">Sample competitors, their main marketing channels and opportunities for Fieldnote Studio</caption>
            <thead><tr><th scope="col" className="px-2 py-2 sm:px-3.5">Competitor</th><th scope="col" className="px-2 py-2 sm:px-3.5">Main channel</th><th scope="col" className="px-2 py-2 sm:px-3.5">Opportunity</th></tr></thead>
            <tbody>{comparisons.map(([name, channel, opportunity]) => <tr key={name} className="border-t border-(--ob-line) align-top"><th scope="row" className="px-2 py-2 font-medium wrap-anywhere sm:px-3.5">{name}</th><td className="px-2 py-2 sm:px-3.5">{channel}</td><td className="px-2 py-2 sm:px-3.5">{opportunity}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </Stage>
  );
}

function FashionPreview() {
  return (
    <Stage tone="bg-(--ob-citrus)" label="Thread & Form · Brand workspace">
      <div className="grid items-start gap-3 min-[420px]:grid-cols-2">
        <div className={`${panel} overflow-hidden`}>
          <Photo file="blazer.webp" alt="Oatmeal linen blazer laid flat on a warm neutral background" className="aspect-[4/3]" />
          <div className="p-3 text-sm"><p className="flex items-center gap-1.5 font-semibold"><Shirt className="size-4 shrink-0" aria-hidden="true" /> Linen blazer</p><p className="ob-muted mt-1">Spring catalog · 6 photos</p></div>
        </div>
        <div className={panel}>
          <WindowBar icon={<Users className="size-4 shrink-0" aria-hidden="true" />}>Customer dashboard</WindowBar>
          <ul className="divide-y divide-(--ob-line) px-3.5 text-sm">
            <li className="py-2.5"><strong className="block font-medium">Maya K.</strong><span className="ob-muted">Returning customer</span></li>
            <li className="py-2.5"><strong className="block font-medium">Jordan L.</strong><span className="ob-muted">Spring waitlist</span></li>
          </ul>
          <p className="flex gap-2 border-t border-(--ob-line) p-3.5 text-sm"><FileText className="size-4 shrink-0" aria-hidden="true" /> Spring lookbook saved</p>
        </div>
      </div>
    </Stage>
  );
}

function SalonPreview() {
  return (
    <Stage tone="bg-(--ob-sage)" label="Juniper Salon · Booking & payments">
      <div className="grid gap-3 min-[420px]:grid-cols-2">
        <div className={panel}>
          <WindowBar icon={<MessageCircle className="size-4 shrink-0" aria-hidden="true" />}>WhatsApp</WindowBar>
          <div className="space-y-2 p-3 text-sm">
            <p className="rounded-xl rounded-tr-none bg-(--ob-sage) p-2.5">“Any openings for a cut on Saturday?”</p>
            <p className="rounded-xl rounded-tl-none bg-(--ob-warm) p-2.5">“Yes, 11 a.m. with Jamie. A $25 deposit saves your spot.”</p>
          </div>
        </div>
        <div className="grid gap-3">
          <div className={`${panel} p-3 text-sm`}><p className="flex items-center gap-2 font-semibold"><CreditCard className="size-4 shrink-0" aria-hidden="true" /> $25 deposit</p><p className="ob-muted mt-1">Paid via Stripe</p></div>
          <div className={`${panel} p-3 text-sm`}><p className="flex items-center gap-2 font-semibold"><CircleCheck className="size-4 shrink-0" aria-hidden="true" /> Booking confirmed</p><p className="ob-muted mt-1">Saturday, 11 a.m. with Jamie</p><p className="mt-2 flex items-center gap-2"><Mail className="size-4 shrink-0" aria-hidden="true" /> Confirmation sent</p></div>
        </div>
      </div>
    </Stage>
  );
}

function TravelPreview() {
  return (
    <Stage tone="bg-(--ob-ink) text-(--ob-warm)" label="Explore Rockies · Travel concierge">
      <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)] items-end gap-2 sm:gap-4">
        <div className={`${panel} overflow-hidden text-(--ob-ink)`}>
          <WindowBar icon={<Globe2 className="size-4 shrink-0" aria-hidden="true" />}>Explore Rockies</WindowBar>
          <Photo file="rockies.webp" alt="Turquoise lake surrounded by spruce trees and Rocky Mountain peaks" className="aspect-[5/4] sm:aspect-video" />
          <div className="p-2.5 sm:p-4">
            <p className="ob-subheading">A weekend in Banff</p>
            <p className="ob-muted mt-1 text-sm leading-snug">Scenic lakes, easy trails and time to explore.</p>
          </div>
        </div>
        <div className="min-w-0 rounded-2xl border-2 border-(--ob-sage) bg-(--ob-deep) p-1 shadow-lg">
          <div className="overflow-hidden rounded-xl bg-(--ob-warm) text-(--ob-ink)">
            <p className="p-2 text-sm font-semibold sm:px-3">Explore Rockies</p>
            <Photo file="rockies.webp" alt="" className="aspect-square sm:aspect-[5/4]" />
            <div className="p-2 text-sm leading-snug sm:p-3">
              <p className="flex items-start gap-1 font-semibold"><MapPin className="size-4 shrink-0" aria-hidden="true" /> A weekend in Banff</p>
              <p className="ob-muted mt-1">Scenic lakes and easy trails.</p>
            </div>
          </div>
        </div>
      </div>
    </Stage>
  );
}

const flow = [
  { icon: MessageCircle, title: 'Customer asks', copy: '“Can I book a cut on Saturday?”' },
  { icon: CalendarDays, title: 'Assistant checks', copy: 'Finds an opening and offers 11 a.m.' },
  { icon: CreditCard, title: 'Customer pays', copy: 'Pays a $25 deposit to hold the slot.' },
  { icon: CircleCheck, title: 'Booking confirmed', copy: 'Adds it to the calendar and emails the details.' },
] as const;

function EnquiryFlow() {
  const [active, setActive] = useState(0);
  const step = flow[active];
  return (
    <div className="ob-dark mt-12 rounded-2xl p-5 sm:mt-16 sm:p-8 lg:p-10">
      <p className="ob-kicker mb-3 text-(--ob-citrus)!">Illustrative workflow · Juniper Salon</p>
      <motion.h3 className="ob-story-title">From customer enquiry to confirmed booking</motion.h3>
      <ol className="mt-5 grid grid-cols-2 gap-2 md:grid-cols-4" aria-label="Steps from enquiry to booking confirmation">
        {flow.map(({ icon: Icon, title }, index) => <li key={title} className="min-w-0">
          <button type="button" aria-current={active === index ? 'step' : undefined} aria-controls="solutions-booking-step" onClick={() => setActive(index)} className={`flex min-h-12 w-full items-center gap-2 rounded-md border p-2.5 text-left text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ob-citrus) ${active === index ? 'border-(--ob-citrus) bg-(--ob-citrus) text-(--ob-deep)' : 'border-[#8ea398] text-white hover:bg-white/10'}`}><Icon className="size-4 shrink-0" aria-hidden="true" />{title}</button>
        </li>)}
      </ol>
      <div className="mt-3 rounded-md border border-[#8ea398] px-4 py-3" id="solutions-booking-step" aria-live="polite">
        <p className="text-sm font-semibold text-(--ob-citrus)">Step {active + 1} of {flow.length} · {step.title}</p>
        <p className="mt-1 text-sm text-white">{step.copy}</p>
      </div>
      <p className="mt-3 text-sm text-(--ob-sage)">Concept demo. No booking or payment is made.</p>
    </div>
  );
}

export default function BusinessTechnologyStack() {
  return (
    <section className="ob-page ob-warm ob-section border-t border-(--ob-line)" aria-labelledby="solutions-tech-heading">
      <div className="ob-wrap">
        <header className="mb-9 border-b border-(--ob-line) pb-8 sm:mb-12 lg:pb-12">
          <p className="ob-kicker mb-4"><ArrowUpRight className="size-4" aria-hidden="true" /> Technology Stack</p>
          <div className="grid items-end gap-5 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
            <motion.h2 id="solutions-tech-heading" className="ob-headline text-pretty">Smart technology. <em className="block text-(--ob-accent)!">Real business results.</em></motion.h2>
            <p className="ob-editorial ob-muted max-w-lg leading-relaxed sm:text-lg">From answering customer questions to processing payments and automating everyday tasks, we combine the right technologies to solve your business challenges.</p>
          </div>
        </header>

        <div className="grid gap-10 lg:gap-16">
          <article className="grid items-center gap-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12" aria-labelledby="solutions-story-0">
            <StoryCopy index={0} /><PropertyConcierge />
          </article>
          <article className="grid items-center gap-6 border-t border-(--ob-line) pt-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-12 lg:pt-16" aria-labelledby="solutions-story-1">
            <div className="lg:col-start-2 lg:row-start-1"><StoryCopy index={1} /></div>
            <div className="min-w-0 lg:col-start-1 lg:row-start-1"><ResearchPreview /></div>
          </article>
          <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr] lg:gap-6">
            {([FashionPreview, SalonPreview] as const).map((Preview, index) => (
              <article key={stories[index + 2].sector} className="grid min-w-0 grid-rows-[1fr_auto] gap-6 rounded-2xl border border-(--ob-line) bg-white p-4 sm:p-6 lg:p-8" aria-labelledby={`solutions-story-${index + 2}`}>
                <StoryCopy index={index + 2} /><Preview />
              </article>
            ))}
          </div>
          <article className="grid items-center gap-6 border-t border-(--ob-line) pt-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12 lg:pt-16" aria-labelledby="solutions-story-4">
            <StoryCopy index={4} /><TravelPreview />
          </article>
        </div>

        <EnquiryFlow />
      </div>
    </section>
  );
}
