import { useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Check, ChevronLeft, CircleCheck, ImageOff, Inbox, MessageCircle, ShieldCheck, UserRound } from 'lucide-react';
import { Link } from 'react-router';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { conversations, faqs, features, samples, tools, type Conversation } from './whatsappContent';
import './openbot.css';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const panel = 'min-w-0 rounded-2xl border border-(--ob-line) bg-white text-(--ob-ink)';
const control = 'h-auto min-h-11 max-w-full px-3 py-2 text-center text-sm leading-snug whitespace-normal motion-reduce:transition-none';
const pressed = 'aria-pressed:bg-(--ob-ink)! aria-pressed:text-white!';
const jump = 'ob-text-link inline-flex min-h-11 items-center gap-2 text-sm font-semibold';
const weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function Photo({ path, className, eager }: { path: string; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className={`${className} grid place-items-center bg-(--ob-sage) p-2 text-sm text-(--ob-ink)`}><span><ImageOff className="mx-auto mb-1 size-5" aria-hidden="true" />Image unavailable</span></div> :
    <img src={asset(path)} alt="" className={`${className} block w-full object-cover`} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />;
}

function Heading({ id, label, children, intro }: { id: string; label: string; children: ReactNode; intro?: string }) {
  return <header className="ob-section-title"><p className="ob-kicker mb-3">{label}</p><h2 id={id} className="ob-heading max-w-4xl text-left">{children}</h2>{intro && <p className="ob-muted mt-4 max-w-2xl leading-relaxed">{intro}</p>}</header>;
}

function BuildButton() {
  return <Button asChild className={`${control} ob-light px-5 py-3 font-semibold`}><Link to="/wizard?s=whatsapp">Build Your WhatsApp Assistant <ArrowUpRight aria-hidden="true" /></Link></Button>;
}

function Bubble({ children, outgoing = false }: { children: ReactNode; outgoing?: boolean }) {
  return <div className={`w-fit max-w-[94%] rounded-xl px-3 py-2 text-sm leading-relaxed ${outgoing ? 'ml-auto rounded-br-sm bg-(--ob-sage)' : 'rounded-bl-sm bg-white'}`}>{children}</div>;
}

function Phone({ story, hero = false, onDraft }: { story: Conversation; hero?: boolean; onDraft?: (draft: string) => void }) {
  const [details, setDetails] = useState(false);
  const [asking, setAsking] = useState(false);
  const [choice, setChoice] = useState('');
  const [drafted, setDrafted] = useState(false);
  const reset = () => { setAsking(false); setChoice(''); setDrafted(false); setDetails(false); onDraft?.(''); };
  return <figure className="mx-auto w-full max-w-md min-w-0">
    <div className="overflow-hidden rounded-[2rem] border-4 border-(--ob-ink) bg-(--ob-warm) p-1 text-(--ob-deep) shadow-xl">
      <div className="overflow-hidden rounded-[1.55rem]">
        <div className="flex items-center gap-2 bg-(--ob-deep) p-3 text-white sm:gap-3">
          <ChevronLeft size={17} className="shrink-0" aria-hidden="true" />
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-(--ob-citrus) text-(--ob-ink)"><MessageCircle size={18} aria-hidden="true" /></span>
          <span className="min-w-0"><strong className="block text-sm">{story.name}</strong><span className="block text-sm text-(--ob-sage)">Business assistant · Demo</span></span>
        </div>
        <div className="grid gap-2 bg-(--ob-lighter) p-2.5 sm:p-3">
          <Bubble outgoing>{story.question}<span className="ob-muted mt-1 flex items-center justify-end gap-1 text-xs">10:24 <Check className="size-3" aria-hidden="true" /></span></Bubble>
          <Bubble>{story.reply}</Bubble>
          <div className="overflow-hidden rounded-xl border border-(--ob-line) bg-white">
            <Photo path={story.photo} className={hero ? 'aspect-[2.5/1]' : 'aspect-[2.6/1]'} eager={hero} />
            <div className="p-2.5 sm:p-3">
              <strong className="block text-sm">{story.title}</strong><p className="ob-muted mt-1 text-sm">{story.detail}</p>
              <div className="mt-2 grid gap-1.5 sm:grid-cols-2">
                <Button type="button" variant="outline" aria-expanded={details} className={`${control} w-full`} onClick={() => setDetails(!details)}>{details ? 'Hide details' : story.id === 'estate' ? 'View property details' : 'View details'}</Button>
                <Button type="button" aria-expanded={asking} className={`${control} ob-primary w-full`} onClick={() => { if (asking) reset(); else setAsking(true); }}>{asking ? 'Close options' : story.action}</Button>
              </div>
              {details && <p className="ob-muted mt-2 text-sm">{story.note}</p>}
            </div>
          </div>
          {(hero || asking) && <><Bubble outgoing>{story.followup}</Bubble><Bubble>{hero && !asking ? 'Sure! Let’s check the available viewing times.' : story.next}</Bubble></>}
          {asking && <div className="grid gap-2 rounded-xl bg-white p-2.5 text-sm">
            <div aria-label="Sample options" role="group" className="flex flex-wrap gap-2">
              {story.choices.map(option => <Button key={option} type="button" variant="outline" className={`${control} ${pressed}`} aria-pressed={option === choice} onClick={() => { setChoice(option); setDrafted(false); onDraft?.(''); }}>{option}</Button>)}
            </div>
            <Button type="button" className={`${control} ob-primary w-fit`} aria-disabled={!choice} onClick={() => { if (choice) { setDrafted(true); onDraft?.(choice); } }}>Prepare sample request <ArrowRight aria-hidden="true" /></Button>
            <div role="status">{drafted && <p className="rounded-lg bg-(--ob-sage) p-2.5"><strong>{story.outcome}:</strong> {choice}. Nothing was sent, booked or paid.</p>}</div>
          </div>}
        </div>
        <div className="flex items-center justify-between gap-2 border-t border-(--ob-line) bg-white p-3 text-sm"><span className="ob-muted">Guided demo · No live messages</span><MessageCircle size={17} aria-hidden="true" /></div>
      </div>
    </div>
    {hero && <figcaption className="mt-3 text-sm">Illustrative conversation and fictional property listing. No live booking.</figcaption>}
  </figure>;
}

function RecordCard({ story, draft }: { story: Conversation; draft: string }) {
  return <div className={`${panel} p-4 sm:p-5`}>
    <p className="flex items-center gap-2 text-sm font-semibold"><UserRound size={17} aria-hidden="true" /> Sample customer record</p>
    <dl className="mt-3 grid gap-3 text-sm">
      <div><dt className="ob-muted">Channel</dt><dd className="font-semibold">WhatsApp enquiry</dd></div>
      <div><dt className="ob-muted">Subject</dt><dd className="font-semibold">{story.title}</dd></div>
      <div><dt className="ob-muted">Status</dt><dd className="font-semibold">{draft ? story.outcome : 'Options shared in demo'}</dd></div>
      {draft && <div><dt className="ob-muted">Choice to review</dt><dd className="font-semibold">{draft}</dd></div>}
    </dl>
    <p className="mt-4 flex items-center gap-2 rounded-lg bg-(--ob-warm) p-2.5 text-sm"><ShieldCheck size={17} className="shrink-0" aria-hidden="true" /> No customer record was created.</p>
  </div>;
}

function Hero() {
  const [draft, setDraft] = useState('');
  return <section className="ob-hero" aria-labelledby="whatsapp-title">
    <div className="ob-wrap grid items-center gap-9 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-10 lg:py-20">
      <div className="min-w-0">
        <p className="ob-kicker mb-5">WhatsApp AI Automation</p>
        <h1 id="whatsapp-title" className="ob-headline text-pretty lg:text-[clamp(4rem,6.4vw,6rem)]!">Turn conversations <em className="block">into customers.</em></h1>
        <p className="ob-editorial mt-6 max-w-xl leading-relaxed sm:text-lg">Respond to enquiries, recommend products, schedule appointments and support customers through the messaging app they already use.</p>
        <div className="mt-7 flex flex-wrap gap-3"><BuildButton /><Button asChild variant="outline" className={`${control} ob-outline px-5 py-3`}><Link to="#whatsapp-industries" reloadDocument>Explore Use Cases <ArrowDown aria-hidden="true" /></Link></Button></div>
      </div>
      <div className="grid min-w-0 items-center gap-3 rounded-[2rem] border border-(--ob-accent) bg-(--ob-ink) p-3 sm:p-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,.55fr)]">
        <Phone story={conversations[0]} hero onDraft={setDraft} />
        <div className="hidden min-w-0 gap-3 xl:grid">
          <RecordCard story={conversations[0]} draft={draft} />
          <div className="rounded-xl bg-(--ob-citrus) p-3 text-sm text-(--ob-deep)"><p className="flex items-center gap-2 font-semibold"><CalendarDays size={17} className="shrink-0" aria-hidden="true" /> Viewing workflow</p><p className="mt-1">{draft ? 'Draft ready for staff review' : 'Waiting for a sample time'}</p></div>
        </div>
      </div>
    </div>
  </section>;
}

function Simulator() {
  const [drafts, setDrafts] = useState<Partial<Record<Conversation['id'], string>>>({});
  return <section id="whatsapp-demo" className="ob-section ob-dark" aria-labelledby="whatsapp-demo-title">
    <div className="ob-wrap">
      <Heading id="whatsapp-demo-title" label="Interactive simulation" intro="Pick an industry, explore the conversation and prepare a fictional request. This simulator doesn’t connect to WhatsApp or external services.">See how WhatsApp AI could work for your business.</Heading>
      <Tabs defaultValue="estate" className="mt-7 gap-4">
        <TabsList aria-label="Demo industries" className="grid h-auto w-full grid-cols-2 gap-1 rounded-xl bg-(--ob-sage) p-2 sm:grid-cols-5">
          {conversations.map(({ id, tab }) => <TabsTrigger key={id} value={id} className="h-auto min-h-11 min-w-0 rounded-lg px-2 py-2 text-center text-sm whitespace-normal text-(--ob-ink)! motion-reduce:transition-none data-[state=active]:bg-(--ob-ink)! data-[state=active]:text-white!">{tab}</TabsTrigger>)}
        </TabsList>
        {conversations.map(story => <TabsContent forceMount key={story.id} value={story.id} className="min-w-0 data-[state=inactive]:hidden">
          <div className="mx-auto grid max-w-5xl items-start gap-4 rounded-2xl bg-(--ob-ink) p-3 sm:p-6 lg:grid-cols-[1fr_.85fr] lg:gap-7">
            <Phone story={story} onDraft={draft => setDrafts(old => ({ ...old, [story.id]: draft }))} />
            <div className="grid min-w-0 gap-4">
              <RecordCard story={story} draft={drafts[story.id] ?? ''} />
              <div className="rounded-xl border border-(--ob-accent) p-4 sm:p-5"><h3 className="ob-subheading">What your team could see</h3><p className="mt-2 text-sm text-(--ob-sage)">{story.use} The sample record updates when you prepare the request.</p></div>
            </div>
          </div>
        </TabsContent>)}
      </Tabs>
    </div>
  </section>;
}

function Dashboard() {
  const [period, setPeriod] = useState<(typeof samples)[number]>(samples[0]);
  const [metric, setMetric] = useState<'enquiries' | 'response'>('enquiries');
  const total = period.enquiries.reduce<number>((sum, day) => sum + day, 0);
  const rows = [['Customer enquiries', total], ['Qualified leads', period.qualified], ['Booking requests', period.requests], ['Confirmed bookings', period.confirmed]] as const;
  const values = period[metric];
  const maximum = metric === 'enquiries' ? 60 : 12;
  return <section className="ob-section bg-(--ob-sage)" aria-labelledby="whatsapp-analytics-title">
    <div className="ob-wrap">
      <Heading id="whatsapp-analytics-title" label="Business analytics" intro="Track what matters to your business: response times, enquiries, qualified leads and the bookings those conversations lead to.">Know how your customer conversations perform.</Heading>
      <div className={`${panel} mt-8 p-4 sm:p-6`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div><h3 className="ob-subheading">WhatsApp Business Overview</h3><p className="ob-muted mt-1 text-sm">Illustrative dashboard · fictional data, not customer results</p></div>
          <div role="group" aria-label="Sample reporting period" className="flex flex-wrap gap-2">{samples.map(sample => <Button type="button" variant="outline" className={`${control} ${pressed}`} key={sample.id} aria-pressed={period.id === sample.id} onClick={() => setPeriod(sample)}>{sample.title}</Button>)}</div>
        </div>
        <dl className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-4">{rows.map(([label, value]) => <div className="min-w-0 rounded-xl bg-(--ob-warm) p-3 sm:p-4" key={label}><dt className="text-sm">{label}</dt><dd className="mt-1 text-2xl font-semibold sm:text-3xl">{value}</dd></div>)}</dl>
        <div className="mt-4 grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
          <figure className="min-w-0 rounded-xl border border-(--ob-line) p-3 sm:p-5">
            <figcaption className="font-semibold">{metric === 'enquiries' ? 'Customer enquiry activity' : 'Typical response time (minutes)'}</figcaption>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Chart metric">{([['enquiries', 'Enquiries'], ['response', 'Response time']] as const).map(([key, label]) => <Button key={key} variant="outline" type="button" className={`${control} ${pressed}`} aria-pressed={metric === key} onClick={() => setMetric(key)}>{label}</Button>)}</div>
            <dl className="mt-4 grid grid-cols-7 gap-1 sm:gap-2">{values.map((value, i) => <div key={weekdays[i]} className="flex min-w-0 flex-col-reverse items-center gap-1"><dt className="text-xs">{weekdays[i]}</dt><dd className="flex h-32 w-full max-w-14 flex-col items-center justify-end gap-1 text-xs font-semibold"><span>{value}</span><svg aria-hidden="true" className="block h-24 w-full" viewBox="0 0 12 60" preserveAspectRatio="none"><rect x="0" y={60 - value / maximum * 60} width="12" height={value / maximum * 60} rx="1" fill="var(--ob-accent)" /></svg></dd></div>)}</dl>
          </figure>
          <figure className="min-w-0 rounded-xl bg-(--ob-warm) p-3 sm:p-5">
            <figcaption className="font-semibold">From conversation to booking</figcaption>
            <dl className="mt-4 grid gap-3">{rows.map(([label, value]) => <div key={label}><div className="mb-1 flex justify-between gap-2 text-sm"><dt>{label}</dt><dd className="font-semibold">{value}</dd></div><svg aria-hidden="true" className="block h-2.5 w-full rounded-full" viewBox="0 0 100 6" preserveAspectRatio="none"><rect width="100" height="6" fill="var(--ob-sage)" /><rect width={value / total * 100} height="6" fill="var(--ob-accent)" /></svg></div>)}</dl>
          </figure>
        </div>
      </div>
    </div>
  </section>;
}

function Review() {
  const [decision, setDecision] = useState('');
  return <div className={`${panel} p-4 sm:p-5`}>
    <p className="flex items-center gap-2 font-semibold"><Inbox size={19} aria-hidden="true" /> Shared customer inbox · Demo</p>
    <div className="my-4 rounded-xl bg-(--ob-warm) p-3"><p className="text-sm font-semibold">Order #2048 · Refund enquiry</p><p className="mt-1 text-sm">Customer reports a damaged item. The assistant prepared a summary, paused the reply and flagged it for staff.</p></div>
    <div className="flex flex-wrap gap-2">
      <Button type="button" className={`${control} ob-primary ${pressed}`} aria-pressed={decision === 'Assigned to staff'} onClick={() => setDecision('Assigned to staff')}>Assign to staff in demo</Button>
      <Button type="button" variant="outline" className={`${control} ${pressed}`} aria-pressed={decision === 'Draft approved for review'} onClick={() => setDecision('Draft approved for review')}>Approve draft in demo</Button>
    </div>
    <p role="status" className="mt-3 text-sm"><strong>{decision || 'Awaiting human review'}</strong> · No message was sent and no refund was issued.</p>
  </div>;
}

export default function WhatsAppShowcasePage() {
  return <div className="ob-page">
    <Hero />
    <section className="ob-section ob-warm" aria-labelledby="whatsapp-benefits-title">
      <div className="ob-wrap">
        <Heading id="whatsapp-benefits-title" label="Business benefits">Make the next step easier.</Heading>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">{[
          ['Respond faster', 'Give customers an answer while their question is still fresh.', 'whatsapp/hotel.webp'],
          ['Capture more opportunities', 'Collect useful information before an enquiry goes cold.', 'whatsapp/apartment.webp'],
          ['Reduce repetitive work', 'Let your team focus on the requests that need a person.', 'whatsapp/salon.webp'],
        ].map(([title, detail, photo]) => <article className={`${panel} overflow-hidden`} key={title}><Photo path={photo} className="aspect-[16/9]" /><div className="p-4 sm:p-5"><h3 className="ob-subheading">{title}</h3><p className="ob-muted mt-2 text-sm">{detail}</p></div></article>)}</div>
      </div>
    </section>
    <section className="ob-section" aria-labelledby="whatsapp-features-title">
      <div className="ob-wrap">
        <Heading id="whatsapp-features-title" label="Core features" intro="Choose the conversations you want to improve first. We build the experience around what your team and customers need.">Sell, support and connect on WhatsApp.</Heading>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {features.map(([title, detail, question, result, photo], i) => <article className={`min-w-0 overflow-hidden rounded-2xl ${i % 4 === 0 || i % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5'} ${i % 2 ? 'bg-(--ob-warm)' : 'bg-(--ob-sage)'}`} key={title}>
            <div className="relative"><Photo path={photo} className="aspect-[16/10] lg:h-60" /><div className="absolute right-2 bottom-2 left-2 grid gap-1 sm:right-3 sm:bottom-3 sm:left-3"><Bubble outgoing>{question}</Bubble><Bubble>{result}</Bubble></div></div>
            <div className="p-4 sm:p-6"><h3 className="ob-subheading">{title}</h3><p className="ob-muted mt-2 text-sm">{detail}</p></div>
          </article>)}
        </div>
      </div>
    </section>
    <Simulator />
    <section id="whatsapp-industries" className="ob-section ob-warm" aria-labelledby="whatsapp-industries-title">
      <div className="ob-wrap">
        <Heading id="whatsapp-industries-title" label="Industry solutions">The same channel. Different jobs.</Heading>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-12">
          {conversations.map(({ id, industry, photo, use, question }, i) => <article key={id} className={`${panel} overflow-hidden ${i < 2 ? 'xl:col-span-6' : 'xl:col-span-4'}`}>
            <div className="relative"><Photo path={photo} className="aspect-[16/9] xl:h-56" /><div className="absolute right-2 bottom-2 left-2"><Bubble outgoing>{question}</Bubble></div></div>
            <div className="p-4 sm:p-5"><h3 className="ob-subheading">{industry}</h3><p className="ob-muted mt-2 text-sm">{use}</p></div>
          </article>)}
        </div>
        <Link to="#whatsapp-demo" reloadDocument className={`${jump} mt-4`}>Try the industry simulator <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
    </section>
    <section className="ob-section" aria-labelledby="whatsapp-journey-title">
      <div className="ob-wrap">
        <Heading id="whatsapp-journey-title" label="Customer journey" intro="For example, a property agency can turn a WhatsApp enquiry into a viewing request for its team to review.">From “I’m interested” to a next step.</Heading>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[['Enquiry arrives', 'A customer messages your business.'], ['Clarify the need', 'Collect details like budget, location or preferred date.'], ['Show options', 'Send supported cards, links or time choices.'], ['Review or confirm', 'Hand off the request or confirm only after the connected system verifies it.']].map(([title, body], i) => <li key={title} className={`${panel} bg-(--ob-warm) p-4 sm:p-5`}><p className="mb-3 flex justify-between gap-2 text-sm font-semibold text-(--ob-accent)">0{i + 1}{i === 3 ? <CircleCheck size={17} aria-hidden="true" /> : <ArrowRight size={17} aria-hidden="true" />}</p><h3 className="ob-subheading">{title}</h3><p className="ob-muted mt-2 text-sm">{body}</p></li>)}</ol>
      </div>
    </section>
    <Dashboard />
    <section className="ob-section" aria-labelledby="whatsapp-tech-title">
      <div className="ob-wrap">
        <Heading id="whatsapp-tech-title" label="Connected technology" intro="WhatsApp uses its own supported messages, buttons, lists and forms. Mastra can coordinate shared agent logic; CopilotKit powers custom web dashboards and staff interfaces, not native WhatsApp components.">One conversation, connected to your business.</Heading>
        <ol aria-label="Connected system" className="mt-7 grid gap-3 sm:grid-cols-3">{[['Customer channel', 'WhatsApp Business API'], ['Shared workflow logic', 'Mastra and connected business tools'], ['Staff review', 'Custom web dashboard with CopilotKit']].map(([label, value]) => <li className="rounded-xl bg-(--ob-ink) p-4 text-white" key={label}><p className="text-sm text-(--ob-sage)">{label}</p><strong className="mt-1 block">{value}</strong></li>)}</ol>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{tools.map(([name, label, slug]) => <li className={`${panel} flex items-start gap-3 p-3`} key={slug}><img src={asset(`solutions-stack/${slug}.svg`)} alt="" className="mt-1 size-5 shrink-0 object-contain" onError={e => { e.currentTarget.hidden = true; }} /><div><strong>{name}</strong><p className="ob-muted text-sm">{label}</p></div></li>)}</ul>
      </div>
    </section>
    <section className="ob-section ob-dark" aria-labelledby="whatsapp-control-title">
      <div className="ob-wrap grid items-start gap-8 lg:grid-cols-[.95fr_1.05fr]">
        <div><Heading id="whatsapp-control-title" label="Human control" intro="Give employees a shared view of customer conversations and a clear point to take over.">Your team owns the conversation.</Heading>
          <ul className="mt-4 space-y-2">{['Record opt-ins for the messages you plan to send and honor opt-outs.', 'Use approved templates when required, especially outside the customer service window.', 'Set permissions and route sensitive requests to a person for review.'].map(line => <li key={line} className="flex gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-(--ob-citrus)" aria-hidden="true" />{line}</li>)}</ul>
        </div><Review />
      </div>
    </section>
    <section className="ob-section ob-warm" aria-labelledby="whatsapp-process-title">
      <div className="ob-wrap"><Heading id="whatsapp-process-title" label="How we work">Start with the conversations that matter most.</Heading>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{[['Connect', 'Review your WhatsApp Business setup, software and access.'], ['Customize', 'Define the conversations, approved information and handoff rules.'], ['Test', 'Try sample enquiries, templates and edge cases with your team.'], ['Launch', 'Train staff and agree on monitoring and support.']].map(([title, detail], i) => <li key={title} className={`${panel} p-4 sm:p-5`}><p className="mb-3 text-sm font-semibold text-(--ob-accent)">0{i + 1}</p><h3 className="ob-subheading">{title}</h3><p className="ob-muted mt-2 text-sm">{detail}</p></li>)}</ol>
      </div>
    </section>
    <section className="ob-section" aria-labelledby="whatsapp-faq-title">
      <div className="ob-wrap grid gap-6 lg:grid-cols-[.8fr_1.2fr]"><Heading id="whatsapp-faq-title" label="FAQ">What to know before you start.</Heading>
        <Accordion type="single" collapsible>{faqs.map(([q, a]) => <AccordionItem value={q} key={q} className="border-(--ob-line)"><AccordionTrigger className="min-h-11 text-base">{q}</AccordionTrigger><AccordionContent className="ob-muted text-sm leading-relaxed">{a}</AccordionContent></AccordionItem>)}</Accordion>
      </div>
    </section>
    <section className="ob-section ob-dark" aria-labelledby="whatsapp-final-title">
      <div className="ob-wrap grid items-end gap-6 lg:grid-cols-[1.2fr_.8fr]">
        <Heading id="whatsapp-final-title" label="Start with one customer journey">Turn your WhatsApp into a smarter business channel.</Heading>
        <div><p className="ob-editorial mb-5 text-(--ob-sage)">Tell us what customers message you about today. We’ll help you decide what to automate and where a person should step in.</p><BuildButton /></div>
      </div>
    </section>
  </div>;
}
