import { useState, type ReactNode } from 'react';
import { ArrowRight, CalendarDays, Check, FileText, ImageOff, LayoutGrid, MapPin, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { scenarios } from './premiumHomeContent';

export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
export const button = 'h-auto min-h-11 max-w-full px-4 py-2.5 text-center text-sm leading-snug whitespace-normal motion-reduce:transition-none';
export const sheet = 'min-w-0 rounded-xl border border-(--ob-line) bg-white text-(--ob-ink)';

export function Photo({ path, className, alt = '' }: { path: string; className: string; alt?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className={`${className} grid place-items-center bg-(--ob-sage) p-2 text-center text-sm text-(--ob-ink)`} role={alt ? 'img' : undefined} aria-label={alt ? `${alt} — image unavailable` : undefined}><span><ImageOff className="mx-auto mb-1 size-5" aria-hidden="true" />Image unavailable</span></div> :
    <img src={asset(path)} alt={alt} className={`${className} block w-full object-cover`} loading="lazy" decoding="async" onError={() => setFailed(true)} />;
}

export function Mark({ slug }: { slug: string }) {
  return <img src={asset(`${['n8n', 'react'].includes(slug) ? 'homepage' : 'solutions-stack'}/${slug}.svg`)} alt="" className="size-5 shrink-0 object-contain" onError={e => { e.currentTarget.hidden = true; }} />;
}

export function PreviewFrame({ title, label = 'Sample interface', children }: { title: string; label?: string; children: ReactNode }) {
  return <figure className={`${sheet} overflow-hidden shadow-sm`}>
    <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-(--ob-line) bg-(--ob-warm) px-3 py-2.5 text-sm">
      <strong className="flex items-center gap-2"><LayoutGrid size={15} className="shrink-0" aria-hidden="true" />{title}</strong><span className="rounded-full bg-(--ob-sage) px-2 py-1 text-xs font-semibold">{label}</span>
    </figcaption>
    <div className="min-w-0 p-3 sm:p-4">{children}</div>
  </figure>;
}

function Rows({ values }: { values: readonly (readonly [string, string])[] }) {
  return <dl className="divide-y divide-(--ob-line) rounded-lg bg-(--ob-lighter)">{values.map(([name, status]) => <div key={name} className="flex min-w-0 flex-wrap justify-between gap-x-3 gap-y-1 px-2.5 py-2 text-sm"><dt className="font-semibold">{name}</dt><dd>{status}</dd></div>)}</dl>;
}

function SampleBars({ numbers, labels }: { numbers: readonly number[]; labels: readonly string[] }) {
  const max = Math.max(...numbers);
  return <dl className="grid grid-cols-4 gap-2">{numbers.map((n, i) => <div className="flex min-w-0 flex-col-reverse items-center gap-1" key={labels[i]}><dt className="text-xs">{labels[i]}</dt><dd className="flex w-full flex-col items-center gap-1 text-xs font-semibold"><span>{n}</span><svg aria-hidden="true" className="h-14 w-full max-w-11" viewBox="0 0 10 42" preserveAspectRatio="none"><rect x="0" y={42 - n / max * 39} width="10" height={n / max * 39} rx="1" fill="var(--ob-accent)" /></svg></dd></div>)}</dl>;
}

function MapArt({ selected = 0 }: { selected?: number }) {
  return <svg aria-hidden="true" className="block h-24 w-full rounded-lg bg-(--ob-sage)" viewBox="0 0 260 90" preserveAspectRatio="none">
    <path d="M0 0h64L54 37 0 49ZM188 63l72-13v40h-55Z" fill="var(--ob-citrus)" />
    <path d="M0 75q60-12 102-46t158 8M115 0l26 90M226 0l-18 90M0 26l87 12M147 72l113-15" stroke="white" fill="none" strokeWidth="6" />
    <circle cx="75" cy="48" r={selected === 0 ? 11 : 7} fill="var(--ob-accent)" stroke="white" strokeWidth="2" /><circle cx="192" cy="42" r={selected === 1 ? 11 : 7} fill="var(--ob-ink)" stroke="white" strokeWidth="2" />
  </svg>;
}

export function HeroVisual() {
  return <div className="relative isolate grid min-w-0 items-start gap-3 rounded-2xl border border-(--ob-accent) bg-(--ob-ink) p-3 sm:p-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,.8fr)]">
    <div className="min-w-0">
      <PreviewFrame title="AMO AI Workspace" label="Product concept">
        <p className="flex items-center gap-2 text-sm font-semibold"><Sparkles size={16} aria-hidden="true" /> Business overview</p>
        <dl className="my-3 grid grid-cols-2 gap-2">{[['New enquiries', '12'], ['Drafts ready', '5']].map(([label, n]) => <div className="rounded-lg bg-(--ob-sage) px-2.5 py-2" key={label}><dt className="text-sm">{label}</dt><dd className="text-xl font-semibold">{n}</dd></div>)}</dl>
        <div className="rounded-lg border border-(--ob-line) p-2.5"><p className="mb-2 text-sm font-semibold">Weekly enquiries</p><SampleBars numbers={[8, 10, 7, 12]} labels={['Week 1', 'Week 2', 'Week 3', 'Week 4']} /></div>
        <p className="mt-3 flex items-center gap-2 rounded-lg bg-(--ob-lighter) px-2.5 py-2 text-sm"><ShieldCheck size={17} className="shrink-0" aria-hidden="true" /> Follow-ups awaiting review</p>
      </PreviewFrame>
    </div>
    <div className="mx-auto w-full max-w-xs min-w-0 rounded-[1.4rem] border border-(--ob-accent) bg-(--ob-deep) p-1.5 xl:mt-12">
      <div className="overflow-hidden rounded-2xl bg-(--ob-warm) text-(--ob-ink)">
        <p className="flex items-center gap-2 border-b border-(--ob-line) px-3 py-2.5 text-sm font-semibold"><MessageCircle size={17} aria-hidden="true" /> AI concierge</p>
        <div className="grid gap-2 p-2.5"><p className="ml-auto rounded-lg bg-(--ob-sage) p-2 text-sm">Any viewings on Friday?</p><p className="rounded-lg bg-white p-2 text-sm">Here’s a sample opening.</p><Photo path="whatsapp/apartment.webp" className="aspect-[2.1/1] rounded-md" /><p className="flex gap-2 rounded-lg bg-(--ob-citrus) p-2 text-sm font-semibold"><CalendarDays size={16} className="shrink-0" aria-hidden="true" /> Friday · 3:00 PM</p></div>
      </div>
    </div>
  </div>;
}

export function ServiceVisual({ kind }: { kind: string }) {
  if (kind === 'app') return <PreviewFrame title="Property discovery"><div className="grid grid-cols-2 gap-2"><Photo path="homepage/estate.webp" className="h-24 rounded-lg" /><MapArt /></div><p className="mt-2 text-sm font-semibold">2 homes match your search</p></PreviewFrame>;
  if (kind === 'chat') return <PreviewFrame title="Shopping assistant"><p className="mb-2 w-fit rounded-lg bg-(--ob-sage) px-2.5 py-2 text-sm">Find a layer for a summer dinner.</p><div className="grid grid-cols-[.65fr_1fr] items-center gap-3 rounded-lg bg-(--ob-warm) p-2"><Photo path="solutions-stack/blazer.webp" className="aspect-[4/3] rounded-md" /><p className="text-sm"><strong className="block">Linen blazer</strong>$110 · Oatmeal</p></div></PreviewFrame>;
  if (kind === 'phone') return <PreviewFrame title="Guest concierge"><div className="grid gap-2"><p className="ml-auto w-fit rounded-lg bg-(--ob-sage) px-2.5 py-2 text-sm">Can I ask about a weekend stay?</p><p className="w-fit rounded-lg bg-(--ob-warm) px-2.5 py-2 text-sm">Which dates work for you?</p><p className="rounded-lg bg-(--ob-citrus) px-2.5 py-2 text-sm font-semibold">Sample reservation request · Needs review</p></div></PreviewFrame>;
  if (kind === 'site') return <PreviewFrame title="Consulting website"><div className="grid grid-cols-[1fr_.7fr] items-center gap-2 overflow-hidden rounded-lg bg-(--ob-ink) p-2.5 text-white"><p className="font-serif text-base">Make your next move count.</p><Photo path="homepage/professional.webp" className="aspect-[4/3] rounded-md" /></div><p className="mt-2 text-sm font-semibold">Guided service finder · Responsive preview</p></PreviewFrame>;
  return <PreviewFrame title={kind === 'crm' ? 'Sales pipeline' : 'AI team workspace'}><Rows values={kind === 'crm' ? [['Northline Studio', 'Qualified'], ['Harbor Group', 'Proposal drafted'], ['Fern & Field', 'Follow-up due']] : [['Research assistant', 'Sources ready'], ['Sales assistant', 'Proposal drafted'], ['Approval queue', '1 item to review']]} /></PreviewFrame>;
}

export function ProjectVisual({ kind }: { kind: string }) {
  if (kind === 'estate') return <PreviewFrame title="Property discovery" label="Illustrative UI"><div className="grid gap-2 sm:grid-cols-2"><Photo path="homepage/estate.webp" className="aspect-[2/1] rounded-lg" /><MapArt /></div><div className="mt-2"><Rows values={scenarios[1].rows} /></div></PreviewFrame>;
  if (kind === 'fashion') return <PreviewFrame title="Creative planning board" label="Illustrative UI"><div className="grid grid-cols-2 gap-2"><Photo path="homepage/fashion.webp" className="aspect-[2/1] rounded-lg" /><Photo path="solutions-stack/blazer.webp" className="aspect-[2/1] rounded-lg" /></div><div className="mt-2"><Rows values={[['Campaign direction', 'In review'], ['Shoot references', 'Organized']]} /></div></PreviewFrame>;
  return <PreviewFrame title="Founder workspace" label="Illustrative UI"><p className="mb-2 flex items-center gap-2 text-sm"><FileText size={16} aria-hidden="true" /> Market validation plan</p><Rows values={[['Competitor research', 'Sources ready'], ['Business plan', 'Draft'], ['Launch milestones', 'Next up']]} /></PreviewFrame>;
}

function ScenarioPanel({ scenario }: { scenario: (typeof scenarios)[number] }) {
  const [picked, setPicked] = useState(0);
  const [prepared, setPrepared] = useState(false);
  const [decision, setDecision] = useState('');
  return <div className={`${sheet} overflow-hidden`}>
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-(--ob-line) bg-(--ob-warm) px-4 py-3 text-sm"><strong>AMO AI Workspace</strong><span className="rounded-full bg-(--ob-citrus) px-2 py-1 font-semibold">Interactive demo</span></div>
    <div className="grid gap-4 p-3 sm:p-5 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)]">
      <div className="min-w-0">
        <p className="w-fit rounded-xl bg-(--ob-ink) px-3 py-2.5 text-sm text-white">{scenario.prompt}</p>
        {scenario.id === 'estate' ? <div className="mt-3"><MapArt selected={picked} /></div> : scenario.id === 'operations' || scenario.id === 'sales' ? <div className="mt-3 rounded-lg bg-(--ob-lighter) p-3"><p className="mb-2 text-sm font-semibold">{scenario.id === 'sales' ? 'Weekly enquiries' : 'Sample weekly orders'}</p><SampleBars numbers={scenario.id === 'sales' ? [8, 10, 7, 12] : [14, 11, 16, 18]} labels={['W1', 'W2', 'W3', 'W4']} /></div> : <div className="mt-3 rounded-lg bg-(--ob-lighter) p-3 text-sm"><strong>{scenario.id === 'research' ? 'Sources in scope' : 'Context available'}</strong><p className="mt-1">{scenario.id === 'research' ? 'Approved brief, pricing notes and service coverage memo.' : 'Fictional order details and sample delivery policy.'}</p></div>}
      </div>
      <div className="min-w-0">
        <h3 className="ob-subheading">{scenario.title}</h3>
        <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">{scenario.metrics.map(([label, n]) => <div key={label} className="min-w-0 rounded-lg bg-(--ob-sage) p-2.5"><dt className="text-sm">{label}</dt><dd className="text-xl font-semibold">{n}</dd></div>)}</dl>
        {scenario.id === 'estate' ? <div className="mt-3 grid grid-cols-2 gap-2">{scenario.rows.map(([name, detail], i) => <div key={name} className="flex min-w-0 flex-col rounded-lg border border-(--ob-line)"><Photo path={i === 0 ? 'whatsapp/apartment.webp' : 'chatbot/city.webp'} className="aspect-[2.3/1] rounded-t-lg" /><Button type="button" variant="outline" className={`${button} w-full flex-1 flex-col items-start justify-start rounded-t-none text-left aria-pressed:bg-(--ob-ink)! aria-pressed:text-white!`} aria-pressed={picked === i} onClick={() => { setPicked(i); setPrepared(false); setDecision(''); }}><strong>{name}</strong><span>{detail}</span></Button></div>)}</div> :
          <div className="mt-3"><Rows values={scenario.rows} /></div>}
        <Button type="button" className={`${button} ob-primary mt-3`} onClick={() => { setPrepared(true); setDecision(''); }}>{scenario.action}<ArrowRight aria-hidden="true" /></Button>
        <div role="status" className="text-sm">{prepared && <p className="mt-3 rounded-lg bg-(--ob-warm) p-3"><strong>{decision || scenario.result}</strong>{!decision && scenario.id === 'estate' && <> Selected: {scenario.rows[picked][0]}.</>} No external action was taken.</p>}</div>
        {prepared && <div className="mt-2 flex flex-wrap gap-2"><Button type="button" variant="outline" className={button} aria-pressed={decision === 'Approved in demo.'} onClick={() => setDecision('Approved in demo.')}>Approve in demo</Button><Button type="button" variant="outline" className={button} aria-pressed={decision === 'Changes requested in demo.'} onClick={() => setDecision('Changes requested in demo.')}>Request changes</Button></div>}
      </div>
    </div>
  </div>;
}

export function WorkspaceDemo({ selected, onSelect }: { selected: string; onSelect: (value: string) => void }) {
  return <Tabs value={selected} onValueChange={onSelect} className="mt-7 gap-3">
    <TabsList aria-label="Workspace use cases" className="grid h-auto w-full grid-cols-2 gap-1 rounded-xl bg-(--ob-sage) p-2 sm:grid-cols-5">
      {scenarios.map(({ id, tab }) => <TabsTrigger key={id} value={id} className="h-auto min-h-11 min-w-0 rounded-lg px-2 py-2 text-sm whitespace-normal text-(--ob-ink)! data-[state=active]:bg-(--ob-ink)! data-[state=active]:text-white!">{tab}</TabsTrigger>)}
    </TabsList>
    {scenarios.map(scenario => <TabsContent key={scenario.id} forceMount value={scenario.id} className="min-w-0 data-[state=inactive]:hidden"><ScenarioPanel scenario={scenario} /></TabsContent>)}
  </Tabs>;
}

const fields = [
  ['team', 'Team members', 1, 100, 1, 5],
  ['hours', 'Repetitive hours per person / week', 0, 40, 1, 10],
  ['cost', 'Hourly employee cost (USD)', 0, 200, 1, 30],
  ['reduction', 'Estimated time reduction', 0, 100, 1, 60],
] as const;
const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export function ValueCalculator() {
  const [values, setValues] = useState({ team: 5, hours: 10, cost: 30, reduction: 60 });
  const before = values.team * values.hours;
  const week = before * values.reduction / 100;
  const year = week * 52 * values.cost;
  return <div className={`${sheet} mt-8 grid gap-5 p-4 sm:p-6 lg:grid-cols-2 lg:gap-8`}>
    <div>
      <h3 className="ob-subheading">Automation opportunity calculator</h3>
      <div className="mt-4 grid gap-3">{fields.map(([key, title, min, max, step]) => <div className="min-w-0 rounded-lg bg-(--ob-warm) px-3 py-2" key={key}>
        <label className="flex flex-wrap items-center justify-between gap-1 text-sm font-semibold" htmlFor={`home-calc-${key}`}>{title}<span>{key === 'cost' ? dollars.format(values[key]) : `${values[key]}${key === 'reduction' ? '%' : key === 'hours' ? ' hours' : ''}`}</span></label>
        <input id={`home-calc-${key}`} type="range" min={min} max={max} step={step} value={values[key]} aria-valuetext={`${values[key]}${key === 'cost' ? ' US dollars' : key === 'reduction' ? ' percent' : key === 'hours' ? ' hours' : ' team members'}`} onChange={e => setValues(v => ({ ...v, [key]: Number(e.target.value) }))} className="h-11 w-full cursor-pointer accent-(--ob-accent) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--ob-accent)" />
      </div>)}</div>
      <Button type="button" variant="outline" className={`${button} mt-3`} onClick={() => setValues({ team: 5, hours: 10, cost: 30, reduction: 60 })}>Reset assumptions</Button>
    </div>
    <div className="min-w-0 rounded-xl bg-(--ob-ink) p-4 text-white sm:p-5">
      <p className="mb-3 text-sm font-semibold text-(--ob-citrus)">Your illustrative estimate</p>
      <dl aria-live="polite" className="grid grid-cols-2 gap-2">{[['Hours saved / week', number.format(week)], ['Hours saved / month', number.format(week * 52 / 12)], ['Annual value of time saved (USD)', dollars.format(year)]].map(([label, n], i) => <div key={label} className={i === 2 ? 'col-span-2 py-2' : 'rounded-lg bg-(--ob-deep) p-2.5'}><dt className="text-sm text-(--ob-sage)">{label}</dt><dd className="mt-1 break-words text-2xl font-semibold sm:text-3xl">{n}</dd></div>)}</dl>
      <figure className="mt-3 rounded-lg bg-(--ob-deep) p-3"><figcaption className="mb-2 text-sm font-semibold">Repetitive hours per week</figcaption><dl className="grid gap-3">{([['Before', before], ['After (estimated)', before - week]] as const).map(([label, n]) => <div key={label}><div className="mb-1 flex justify-between gap-2 text-sm"><dt>{label}</dt><dd>{number.format(n)} h</dd></div><svg aria-hidden="true" className="block h-2.5 w-full rounded-full" viewBox="0 0 100 8" preserveAspectRatio="none"><rect width="100" height="8" fill="var(--ob-accent)" /><rect width={before ? n / before * 100 : 0} height="8" fill="var(--ob-citrus)" /></svg></div>)}</dl></figure>
      <p className="mt-3 text-sm leading-relaxed text-(--ob-sage)">Estimate based on your assumptions and 52 working weeks. Excludes development, operating and implementation costs. Not guaranteed financial savings.</p>
    </div>
  </div>;
}

export function SecurityPreview() {
  const [approved, setApproved] = useState(false);
  return <PreviewFrame title="Review queue" label="Sample permissions">
    <p className="flex items-center gap-2 text-sm font-semibold"><ShieldCheck size={17} aria-hidden="true" /> Review a customer follow-up</p>
    <p className="ob-muted mt-2 text-sm">The assistant drafted an email from approved customer records. Only the assigned reviewer can approve it.</p>
    <Button variant="outline" type="button" aria-pressed={approved} className={`${button} mt-3`} onClick={() => setApproved(!approved)}><Check aria-hidden="true" />{approved ? 'Reset sample approval' : 'Approve in demo'}</Button>
    <p role="status" className="mt-2 rounded-lg bg-(--ob-warm) p-2 text-sm"><strong>Activity:</strong> {approved ? 'Approved in demo.' : 'Draft ready for review.'} Nothing was sent.</p>
  </PreviewFrame>;
}

export function ClientPreview() {
  const views = [
    { key: 'roadmap', label: 'Roadmap', data: [['Discovery', 'Complete'], ['Prototype review', 'In progress'], ['Launch readiness', 'Upcoming']] },
    { key: 'milestones', label: 'Milestones', data: [['Project kickoff', 'Complete'], ['Prototype feedback', 'Awaiting review'], ['Pilot launch', 'Planned']] },
    { key: 'deliverables', label: 'Deliverables', data: [['Project brief', 'Ready'], ['Prototype', 'Draft'], ['Handoff guide', 'Planned']] },
    { key: 'billing', label: 'Billing', data: [['Discovery invoice', 'Sample only'], ['Build milestone', 'Not issued']] },
  ] as const;
  return <PreviewFrame title="Client project dashboard" label="Planned product preview">
    <div className="mb-3 rounded-lg bg-(--ob-sage) px-3 py-2.5"><p className="text-sm font-semibold">Example project · Customer portal</p><p className="mt-1 text-sm">Current phase: Design</p></div>
    <Tabs defaultValue="roadmap">
      <TabsList className="grid h-auto w-full grid-cols-2 gap-1 bg-(--ob-warm) p-1 sm:grid-cols-4" aria-label="Project dashboard preview">{views.map(view => <TabsTrigger value={view.key} key={view.key} className="h-auto min-h-11 min-w-0 px-2 py-2 text-sm whitespace-normal text-(--ob-ink)! data-[state=active]:bg-(--ob-ink)! data-[state=active]:text-white!">{view.label}</TabsTrigger>)}</TabsList>
      {views.map(view => <TabsContent value={view.key} key={view.key} className="min-w-0"><Rows values={view.data} /></TabsContent>)}
    </Tabs>
  </PreviewFrame>;
}

export function AssessmentPreview() {
  return <PreviewFrame title="AI business assessment" label="Example roadmap"><p className="mb-3 flex items-center gap-2 text-sm font-semibold"><MapPin size={17} aria-hidden="true" /> Goal: Respond to enquiries sooner</p><Rows values={[['Understand the business', 'Service team'], ['Identify a bottleneck', 'Manual follow-ups'], ['Recommend a starting point', 'Draft replies for review'], ['Plan an implementation', 'Pilot → Test → Launch']]} /></PreviewFrame>;
}
