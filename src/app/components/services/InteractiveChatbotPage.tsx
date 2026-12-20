import { useId, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, CalendarDays, Check, CircleCheck, CreditCard, FileText, ImageOff, Mail, MapPin, MessageCircle, MessagesSquare, ShieldCheck, UserRound, Workflow } from 'lucide-react';
import { Link } from 'react-router';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { scenarios, type Result, type Scenario } from './chatbotScenarios';
import '../../pages/openbot.css';

const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const frame = 'min-w-0 rounded-2xl border border-(--ob-line) bg-white text-(--ob-ink)';
const control = 'h-auto min-h-11 max-w-full px-3 py-2 text-center text-sm leading-snug whitespace-normal';
const selectedStyle = 'aria-pressed:bg-(--ob-ink)! aria-pressed:text-white!';
const cta = 'h-auto min-h-11 px-5 py-3 font-semibold';

function Photo({ path, className, eager }: { path: string; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className={`${className} grid place-items-center bg-(--ob-sage) p-2 text-center text-sm`}><span><ImageOff size={18} className="mx-auto" aria-hidden="true" />Image unavailable</span></div> :
    <img src={asset(path)} alt="" className={`${className} block w-full object-cover`} onError={() => setFailed(true)} loading={eager ? 'eager' : 'lazy'} decoding="async" />;
}

function Heading({ id, label, children, intro }: { id: string; label: string; children: ReactNode; intro?: string }) {
  return <header className="ob-section-title">
    <p className="ob-kicker mb-3">{label}</p>
    <h2 id={id} className="ob-heading max-w-4xl text-left">{children}</h2>
    {intro && <p className="ob-muted mt-4 max-w-2xl leading-relaxed">{intro}</p>}
  </header>;
}

function BuildButton() {
  return <Button asChild className={`ob-light ${cta}`}><Link to="/wizard">Build Your AI Assistant <ArrowUpRight aria-hidden="true" /></Link></Button>;
}

function OptionCard({ item, label, pressed, onSelect, eager }: { item: Result; label: string; pressed: boolean; onSelect: () => void; eager?: boolean }) {
  return <div className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-(--ob-line) bg-white">
    {item.photo && <Photo path={item.photo} className="aspect-[16/10]" eager={eager} />}
    <div className="flex flex-1 flex-col p-3">
      <strong className="text-sm">{item.name}</strong>
      {item.price && <p className="mt-1 text-lg font-semibold">{item.price}</p>}
      <p className="ob-muted mb-3 text-sm">{item.detail}</p>
      <Button type="button" variant="outline" className={`${control} ${selectedStyle} mt-auto w-full`} aria-label={`${label}: ${item.name}`} aria-pressed={pressed} onClick={onSelect}>{label}</Button>
    </div>
  </div>;
}

function MapPreview({ names, selected, onSelect }: { names: string[]; selected: number | null; onSelect: (i: number) => void }) {
  return <div className="relative isolate min-h-40 overflow-hidden rounded-xl bg-(--ob-sage)" aria-label="Illustrative neighborhood map">
    <svg viewBox="0 0 360 160" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 h-full w-full">
      <path d="M0 0H85L74 64 0 81ZM256 97L360 66V160H282Z" fill="var(--ob-citrus)" />
      <path d="M0 115C69 107 113 86 161 39S249 1 360 54M186 160Q220 112 360 98M126 0L170 160M0 42L115 65M68 160L89 91M265 0L237 119" stroke="white" strokeWidth="8" fill="none" />
      <path d="M0 137Q60 127 103 111" stroke="var(--ob-blue)" strokeWidth="21" fill="none" />
    </svg>
    {names.map((name, i) => <Button key={name} type="button" variant="outline" className={`${selectedStyle} absolute size-11 rounded-full p-0 ${i === 0 ? 'top-[28%] left-[24%]' : 'top-[47%] right-[24%]'}`} aria-label={`Map pin: ${name}`} aria-pressed={selected === i} onClick={() => onSelect(i)}><MapPin aria-hidden="true" />{i + 1}</Button>)}
    <span className="absolute right-2 bottom-2 rounded-md bg-white px-2 py-1 text-sm">Sample map</span>
  </div>;
}

function Conversation({ scenario, compact = false }: { scenario: Scenario; compact?: boolean }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [choice, setChoice] = useState('');
  const [reviewed, setReviewed] = useState(false);
  const [map, setMap] = useState(false);
  const [compare, setCompare] = useState(false);
  const group = useId();
  const picked = selected === null ? null : scenario.results[selected];
  const select = (i: number) => { setSelected(i); setChoice(''); setReviewed(false); };
  return <div className={`${frame} overflow-hidden shadow-sm`}>
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-(--ob-line) bg-(--ob-warm) px-4 py-3">
      <span className="flex items-center gap-2 font-semibold"><MessageCircle className="size-5 shrink-0 text-(--ob-accent)" aria-hidden="true" />{scenario.title}</span>
      <span className="rounded-full bg-(--ob-citrus) px-2.5 py-1 text-sm font-semibold">Interactive demo</span>
    </div>
    <div className="grid gap-3 p-3 sm:p-5">
      <p className="ml-auto w-fit max-w-[95%] rounded-xl bg-(--ob-ink) px-3 py-2.5 text-sm text-white">{scenario.question}</p>
      <p className="w-fit rounded-xl bg-(--ob-lighter) px-3 py-2.5 text-sm">{scenario.answer}</p>
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {scenario.results.map((item, i) => <OptionCard key={item.name} item={item} eager={compact} label={scenario.id === 'estate' && compact ? (i === 0 ? 'View Property' : 'Request Viewing') : 'Select option'} pressed={selected === i} onSelect={() => select(i)} />)}
      </div>
      {!compact && <div className="flex flex-wrap gap-2">
        {scenario.id === 'estate' && <Button type="button" variant="outline" className={`${control} ${selectedStyle}`} aria-pressed={map} onClick={() => setMap(!map)}><MapPin aria-hidden="true" />{map ? 'Hide map' : 'Show map'}</Button>}
        <Button type="button" variant="outline" className={`${control} ${selectedStyle}`} aria-pressed={compare} onClick={() => setCompare(!compare)}>{compare ? 'Hide comparison' : 'Compare options'}</Button>
      </div>}
      {map && <MapPreview names={scenario.results.map(({ name }) => name)} selected={selected} onSelect={select} />}
      {compare && <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-(--ob-line) bg-(--ob-line) text-sm">
        {scenario.results.map(({ name, price, detail }) => <div key={name} className="min-w-0 bg-(--ob-warm) p-3"><dt className="font-semibold">{name}</dt><dd className="mt-1">{price && `${price} · `}{detail}</dd></div>)}
      </dl>}
      {picked && <form className="grid gap-3 rounded-xl border border-(--ob-line) bg-(--ob-warm) p-3" onSubmit={(e) => { e.preventDefault(); if (choice) setReviewed(true); }}>
        <div><p className="text-sm font-semibold">{scenario.action}</p><p className="ob-muted mt-1 text-sm">{picked.name} · {picked.detail}</p></div>
        <fieldset className="min-w-0">
          <legend className="mb-1 text-sm font-semibold">Choose a sample option</legend>
          <div className="flex flex-wrap gap-2">
            {scenario.choices.map((text) => <label key={text} className="flex min-h-11 items-center gap-2 rounded-lg border border-(--ob-line) bg-white px-3 py-2 text-sm has-[:checked]:border-(--ob-accent) has-[:focus-visible]:outline-2">
              <input type="radio" name={group} value={text} checked={choice === text} required onChange={() => { setChoice(text); setReviewed(false); }} className="accent-(--ob-ink)" />{text}
            </label>)}
          </div>
        </fieldset>
        <Button type="submit" className={`${control} ob-primary w-fit`}>Review sample action <ArrowRight aria-hidden="true" /></Button>
        <div role="status" className="text-sm">{reviewed && <p className="rounded-lg bg-(--ob-sage) p-3"><strong>Ready for review:</strong> {picked.name} · {choice}. Nothing was sent, booked or purchased.</p>}</div>
      </form>}
      <p className="ob-muted text-sm">{scenario.id === 'estate' ? 'Illustrative interface and fictional property listings.' : 'Illustrative interface and sample results.'}</p>
    </div>
  </div>;
}

const features = [
  ['Interactive product recommendations', 'Help customers discover and compare products in the conversation.', 'Find a black dress under $150.'],
  ['Interactive maps', 'Show nearby properties, hotels or experiences without leaving the chat.', 'Find apartments near the city center.'],
  ['Smart bookings', 'Let customers choose a time and prepare a reservation request.', 'Book a consultation for Thursday afternoon.'],
  ['Business knowledge', 'Answer using approved policies, documents and product information.', 'What is your return policy?'],
  ['Smart comparisons', 'Put prices, features and trade-offs side by side.', 'Compare these three hotel packages.'],
  ['Human approvals', 'Bring a person in before an important action proceeds.', 'Review a booking change or refund.'],
] as const;

function FeatureArt({ index }: { index: number }) {
  const [pin, setPin] = useState<number | null>(null);
  if (index === 0) return <div className="grid grid-cols-[.72fr_1fr] overflow-hidden rounded-xl bg-white"><Photo path="chatbot/dress.webp" className="aspect-square" /><div className="self-center p-3 text-sm"><strong>Black Midi Dress</strong><p className="mt-1">$128 · Under budget</p></div></div>;
  if (index === 1) return <><MapPreview names={scenarios[0].results.map(({ name }) => name)} selected={pin} onSelect={setPin} /><p role="status" className="mt-2 text-sm">{pin === null ? 'Select a map pin to see the listing.' : scenarios[0].results[pin].name}</p></>;
  const rows = [
    [['Thursday afternoon', 'Sample times'], ['1:00 PM', 'Available'], ['3:30 PM', 'Available']],
    [['Returns policy', 'Approved source'], ['Unworn items', 'Within 30 days'], ['Exceptions', 'Final sale']],
    [['Hotel package', 'Nightly rate'], ['City Stay', '$159'], ['Breakfast Plus', '$179'], ['Weekend Flex', '$199']],
    [['Refund request', 'Awaiting review'], ['Order amount', '$48'], ['Next step', 'Staff decision']],
  ][index - 2];
  return <dl className="divide-y divide-(--ob-line) overflow-hidden rounded-xl bg-white text-sm">{rows.map(([k, v]) => <div key={k} className="flex flex-wrap justify-between gap-x-3 gap-y-1 px-3 py-2.5"><dt className="font-semibold">{k}</dt><dd>{v}</dd></div>)}</dl>;
}

const comparison = [
  ['Sends text answers', 'Shows interactive results'], ['Follows scripts', 'Understands requests in everyday language'],
  ['Sends product links', 'Displays relevant product cards'], ['Redirects to forms', 'Collects details inside the chat'],
  ['Gives general recommendations', 'Searches approved business information'], ['Sends booking instructions', 'Helps customers select a time'],
  ['Handles each exchange in isolation', 'Can retain relevant context where configured'], ['Answers questions', 'Helps complete permitted tasks'],
];
const useCases = [
  ['Real estate', 'Property concierge', 'Find apartments, compare listings and request viewings.', 'estate'],
  ['E-commerce', 'Shopping assistant', 'Recommend products and help customers check order status.', 'retail'],
  ['Fashion', 'Personal stylist', 'Suggest outfits and matching accessories.', 'fashion'],
  ['Travel', 'Travel concierge', 'Plan itineraries and discover local experiences.', 'travel'],
  ['Restaurants', 'Customer assistant', 'Explore menus and request a reservation.'],
  ['Hotels', 'Guest concierge', 'Answer guest questions and recommend activities.'],
  ['Professional services', 'Booking assistant', 'Explain services and prepare a consultation request.'],
  ['SaaS', 'Product assistant', 'Guide users through software and onboarding.'],
] as const;
const integrations = [
  ['WhatsApp', 'Supported message formats', MessagesSquare], ['Email', 'Follow-ups and summaries', Mail],
  ['Stripe', 'Payment links or status', CreditCard], ['Calendars', 'Availability and requests', CalendarDays],
  ['Customer records', 'Relevant customer details', UserRound], ['Company information', 'Approved policies and catalogs', FileText],
] as const;
const process = [['Discover', 'Pick a customer task worth improving.'], ['Plan', 'Agree on the interface, integrations and approval rules.'], ['Build & Test', 'Test realistic requests, exceptions and handoffs.'], ['Launch', 'Train your team and agree on ongoing support.']];
const faq = [
  ['Can you customize what the assistant shows?', 'Yes. We design the conversation and components around the task and channel you choose. A site chat can show rich interfaces; WhatsApp and email use their own supported formats.'],
  ['How much does it cost?', 'We quote after discovery, based on what the assistant needs to do, what must be connected and how it will be supported.'],
  ['Can you integrate with our current software?', 'We check available interfaces, permissions and data quality first. Integrations are scoped and tested individually.'],
  ['Can it give a wrong answer?', 'Yes. Approved sources help, but don’t guarantee accuracy. We design for uncertainty, fallback answers and human review where appropriate.'],
  ['What happens after launch?', 'We agree on training and handoff before launch. Monitoring, maintenance and improvements can be included in a separate support scope.'],
];

function ReviewExample() {
  const [decision, setDecision] = useState('');
  const status = useRef<HTMLParagraphElement>(null);
  const decide = (value: string) => { setDecision(value); status.current?.focus(); };
  return <div className={`${frame} p-4 sm:p-6`}>
    <p className="flex items-center gap-2 text-sm font-semibold"><ShieldCheck size={19} aria-hidden="true" /> Illustrative approval queue</p>
    <div className="my-4 rounded-xl bg-(--ob-warm) p-4"><strong>Review a refund request</strong><p className="ob-muted mt-1 text-sm">Order #1048 · $48 · Customer reports a damaged item.</p></div>
    <div className="flex flex-wrap gap-2">
      <Button type="button" className={`${control} ob-primary`} onClick={() => decide('Marked approved in this demo. No refund was issued.')}>Approve in demo</Button>
      <Button type="button" variant="outline" className={control} onClick={() => decide('Marked for handoff in this demo. No staff member was contacted.')}>Escalate in demo</Button>
    </div>
    <p ref={status} tabIndex={-1} role="status" className="mt-3 text-sm">{decision || 'Awaiting human review. No external action will occur.'}</p>
  </div>;
}

function Demo() {
  return <section id="assistant-demo" className="ob-section ob-dark" aria-labelledby="demo-title">
    <div className="ob-wrap">
      <Heading id="demo-title" label="Try it yourself" intro="Choose an industry and try a sample customer journey. No live searches, bookings, payments or messages take place.">See what your AI assistant can do.</Heading>
      <Tabs defaultValue="estate" className="mt-8 gap-4">
        <TabsList aria-label="Demo industry" className="grid h-auto w-full grid-cols-2 gap-1 rounded-xl bg-(--ob-sage) p-2 sm:grid-cols-5">
          {scenarios.map(({ id, label }) => <TabsTrigger value={id} key={id} className="h-auto min-h-11 min-w-0 rounded-lg px-2 py-2 text-center text-sm leading-snug whitespace-normal text-(--ob-ink)! data-[state=active]:bg-(--ob-ink)! data-[state=active]:text-white!">{label}</TabsTrigger>)}
        </TabsList>
        {scenarios.map((scenario) => <TabsContent key={scenario.id} value={scenario.id} className="min-w-0">
          <div className="grid gap-4 lg:grid-cols-[minmax(0,.65fr)_minmax(0,1.35fr)]">
            <div className="self-start rounded-2xl bg-(--ob-ink) p-5 sm:p-7">
              <h3 className="ob-subheading">How the assistant helps</h3>
              <ol className="mt-5 space-y-4">{scenario.steps.map((step, i) => <li className="flex items-start gap-3" key={step}><span className="rounded-full bg-(--ob-citrus) px-2 py-1 text-sm font-semibold text-(--ob-ink)">0{i + 1}</span><span className="pt-1">{step}</span></li>)}</ol>
            </div>
            <Conversation scenario={scenario} />
          </div>
        </TabsContent>)}
      </Tabs>
    </div>
  </section>;
}

export default function ChatbotServicePage() {
  return <div className="ob-page">
    <section className="ob-hero" aria-labelledby="chatbot-title">
      <div className="ob-wrap grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 lg:py-20">
        <div className="min-w-0">
          <p className="ob-kicker mb-5">Intelligent AI chatbots</p>
          <h1 id="chatbot-title" className="ob-headline text-pretty lg:text-[clamp(3rem,5.2vw,5.4rem)]!">More than a chatbot. <em className="block">Your customer’s personal assistant.</em></h1>
          <p className="ob-editorial mt-6 max-w-xl leading-relaxed sm:text-lg">Help customers find products, compare options, book appointments and get answers — all through one conversation.</p>
          <p className="mt-3 max-w-xl text-(--ob-sage)">We build custom AI assistants that connect to your business and help customers take the next step.</p>
          <div className="mt-7 flex flex-wrap gap-3"><BuildButton /><Button asChild variant="outline" className={`ob-outline ${cta}`}><Link to="#use-cases" reloadDocument>Explore Use Cases <ArrowDown aria-hidden="true" /></Link></Button></div>
        </div>
        <Conversation scenario={scenarios[0]} compact />
      </div>
    </section>
    <section className="ob-section ob-warm" aria-labelledby="comparison-title">
      <div className="ob-wrap grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
        <Heading id="comparison-title" label="More than a chatbot" intro="The difference isn’t a longer answer. It’s giving your customer a useful next step without asking them to start over somewhere else.">From answering to helping.</Heading>
        <table className="w-full table-fixed border-collapse text-left text-sm">
          <thead><tr><th scope="col" className="rounded-tl-xl bg-(--ob-sage) p-3 sm:p-4">Traditional chatbot</th><th scope="col" className="rounded-tr-xl bg-(--ob-ink) p-3 text-white sm:p-4">AMO AI assistant</th></tr></thead>
          <tbody>{comparison.map(([before, after]) => <tr key={before} className="border-b border-(--ob-line)"><td className="p-3 sm:px-4">{before}</td><td className="bg-white p-3 font-semibold sm:px-4">{after}</td></tr>)}</tbody>
        </table>
      </div>
    </section>
    <section className="ob-section" aria-labelledby="feature-title">
      <div className="ob-wrap">
        <Heading id="feature-title" label="What we can build" intro="These are custom interfaces, not features every assistant has by default. We build and test the ones your customers need.">A conversation that helps customers get things done.</Heading>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          {features.map(([title, desc, example], i) => <article key={title} className={`flex min-w-0 flex-col rounded-2xl p-4 sm:p-6 ${i % 4 === 0 || i % 4 === 3 ? 'lg:col-span-7' : 'lg:col-span-5'} ${i % 3 === 0 ? 'bg-(--ob-sage)' : i % 3 === 1 ? 'bg-(--ob-warm)' : 'bg-(--ob-sand)'}`}>
            <h3 className="ob-subheading">{title}</h3><p className="mt-2">{desc}</p><p className="ob-muted mt-2 mb-4 text-sm">“{example}”</p><div className="mt-auto"><FeatureArt index={i} /></div>
          </article>)}
        </div>
      </div>
    </section>
    <Demo />
    <section id="use-cases" className="ob-section ob-warm" aria-labelledby="chat-use-title">
      <div className="ob-wrap">
        <Heading id="chat-use-title" label="Industry use cases" intro="Start with the customer task that matters most, then build the experience around it.">What it could do for your business.</Heading>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {useCases.map(([industry, title, detail, img]) => <article key={industry} className={`${frame} overflow-hidden`}>
            {img && <Photo path={`industries/${img}.webp`} className="aspect-[16/10]" />}
            <div className="p-4"><p className="mb-1 text-sm font-semibold text-(--ob-accent)">{industry}</p><h3 className="ob-subheading">{title}</h3><p className="ob-muted mt-2 text-sm">{detail}</p></div>
          </article>)}
        </div>
        <Button asChild variant="outline" className={`ob-outline ${cta} mt-6`}><Link to="#assistant-demo" reloadDocument>Try an industry demo <ArrowUpRight aria-hidden="true" /></Link></Button>
      </div>
    </section>
    <section className="ob-section bg-(--ob-sage)" aria-labelledby="integration-title">
      <div className="ob-wrap">
        <Heading id="integration-title" label="Connected business tools" intro="We confirm compatibility and permissions before connecting a tool. Website chat can show rich components; WhatsApp and email use separate integrations and their own message formats.">Give the assistant the right information.</Heading>
        <div className="mt-8 grid items-center gap-4 lg:grid-cols-[.7fr_auto_1.3fr]">
          <div className="rounded-xl bg-(--ob-ink) p-5 text-white"><p className="flex items-center gap-2 font-semibold"><Workflow size={20} aria-hidden="true" /> Your AI assistant</p><p className="mt-2 text-sm">Uses only the sources and actions you configure.</p></div>
          <ArrowRight className="mx-auto rotate-90 lg:rotate-0" aria-hidden="true" />
          <ul className="grid gap-2 sm:grid-cols-2">{integrations.map(([name, detail, Icon]) => <li key={name} className="flex gap-3 rounded-xl bg-white p-3"><Icon size={19} className="mt-1 shrink-0" aria-hidden="true" /><span><strong className="block">{name}</strong><span className="ob-muted text-sm">{detail}</span></span></li>)}</ul>
        </div>
      </div>
    </section>
    <section className="ob-section" aria-labelledby="chat-tech-title">
      <div className="ob-wrap">
        <Heading id="chat-tech-title" label="CopilotKit + Mastra">Powerful technology. Simple customer experiences.</Heading>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {[['CopilotKit', 'copilotkit', 'What customers see', 'The interactive conversation: cards, maps, forms, calendars and review screens.', 'https://docs.copilotkit.ai/mastra'], ['Mastra', 'mastra', 'What happens behind the scenes', 'Uses AI models and approved sources to interpret requests, find information and coordinate permitted tasks.', 'https://mastra.ai/docs/agents/overview']].map(([name, slug, label, body, url]) => <article key={name} className={`${frame} p-5 sm:p-7`}>
            <h3 className="ob-subheading flex items-center gap-3"><img src={asset(`solutions-stack/${slug}.svg`)} className="size-7" alt="" onError={(e) => { e.currentTarget.hidden = true; }} />{name}</h3>
            <p className="mt-4 font-semibold">{label}</p><p className="ob-muted mt-1">{body}</p>
            <Link to={url} className="ob-text-link mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold">{name} documentation <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </article>)}
        </div>
        <ol aria-label="How the assistant works" className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          {['Understand the request', 'Look up approved information', 'Show relevant results', 'Check permissions and approvals before acting'].map((step, i) => <li className="flex items-start gap-2 rounded-lg bg-(--ob-warm) p-3 text-sm" key={step}><strong>0{i + 1}</strong>{step}</li>)}
        </ol>
      </div>
    </section>
    <section className="ob-section ob-warm" aria-labelledby="chat-work-title">
      <div className="ob-wrap">
        <Heading id="chat-work-title" label="Our work" intro="Portfolio work and documented concepts. The covers below are editorial images, not screenshots or claims about live features.">Three product directions.</Heading>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[['MDE AI', 'Concept', 'Conversational property and destination discovery.', 'estate'], ['iPix', 'Documented concept', 'Creative planning for fashion photo and video shoots.', 'fashion'], ['StartupAI', 'Portfolio project', 'Market research, business planning and launch strategy.', 'startup']].map(([name, tag, detail, img]) => <article key={name} className={`${frame} overflow-hidden`}>
            <Photo path={`industries/${img}.webp`} className="aspect-[16/9]" /><div className="p-4 sm:p-5"><p className="mb-1 text-sm font-semibold text-(--ob-accent)">{tag}</p><h3 className="ob-subheading">{name}</h3><p className="ob-muted mt-2 text-sm">{detail}</p>{name === 'StartupAI' && <Link className="ob-text-link inline-flex min-h-11 items-center gap-2 text-sm font-semibold" to="/projects">AMO AI projects <ArrowUpRight size={16} aria-hidden="true" /></Link>}</div>
          </article>)}
        </div>
      </div>
    </section>
    <section className="ob-section ob-dark" aria-labelledby="chat-control-title">
      <div className="ob-wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div>
          <Heading id="chat-control-title" label="Human control" intro="Make it clear where the assistant can act and where it should pause for a person.">Your team stays in charge.</Heading>
          <ul className="mt-5 space-y-2">{['Review important actions before they happen.', 'Escalate sensitive requests or uncertain answers.', 'Hand off the relevant context so the customer doesn’t have to start over.'].map((line) => <li key={line} className="flex gap-2"><Check className="mt-1 size-4 shrink-0 text-(--ob-citrus)" aria-hidden="true" />{line}</li>)}</ul>
        </div>
        <ReviewExample />
      </div>
    </section>
    <section className="ob-section ob-warm" aria-labelledby="chat-process-title">
      <div className="ob-wrap">
        <Heading id="chat-process-title" label="How we build your assistant">From first question to launch.</Heading>
        <ol className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{process.map(([name, body], i) => <li key={name} className={`${frame} p-5`}><p className="mb-3 flex items-center gap-2 text-sm font-semibold text-(--ob-accent)"><CircleCheck size={17} aria-hidden="true" />0{i + 1}</p><h3 className="ob-subheading">{name}</h3><p className="ob-muted mt-2 text-sm">{body}</p></li>)}</ol>
      </div>
    </section>
    <section className="ob-section" aria-labelledby="chat-faq-title">
      <div className="ob-wrap grid gap-6 lg:grid-cols-[.75fr_1.25fr]">
        <Heading id="chat-faq-title" label="FAQ">Before you get started.</Heading>
        <Accordion type="single" collapsible>{faq.map(([q, a]) => <AccordionItem key={q} value={q} className="border-(--ob-line)"><AccordionTrigger className="min-h-11 text-base">{q}</AccordionTrigger><AccordionContent className="ob-muted text-sm leading-relaxed">{a}</AccordionContent></AccordionItem>)}</Accordion>
      </div>
    </section>
    <section className="ob-section ob-dark" aria-labelledby="chat-cta-title">
      <div className="ob-wrap grid items-end gap-6 lg:grid-cols-[1.2fr_.8fr]">
        <Heading id="chat-cta-title" label="Start with a customer task">Build your own AI assistant.</Heading>
        <div><p className="ob-editorial mb-5 text-(--ob-sage)">Tell us what your customers are trying to do. We’ll help you find a practical place to start.</p><BuildButton /></div>
      </div>
    </section>
  </div>;
}
