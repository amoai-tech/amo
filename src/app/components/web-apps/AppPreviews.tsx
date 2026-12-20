import { useState } from 'react';
import { ArrowRight, CalendarDays, Check, ImageOff, LayoutGrid, MapPin, ShieldCheck } from 'lucide-react';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { reports, studio } from './appShowcaseContent';

export const surface = 'min-w-0 rounded-2xl border border-(--ob-line) bg-white text-(--ob-ink)';
export const control = 'h-auto min-h-11 max-w-full px-3 py-2 text-center text-sm leading-snug whitespace-normal motion-reduce:transition-none';
export const pressed = 'aria-pressed:bg-(--ob-ink)! aria-pressed:text-white!';
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export function Photo({ path, className, eager }: { path: string; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className={`${className} grid place-items-center bg-(--ob-sage) p-2 text-sm`}><span><ImageOff className="mx-auto mb-1 size-5" aria-hidden="true" />Image unavailable</span></div> :
    <img src={asset(path)} alt="" className={`${className} block w-full object-cover`} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />;
}

function Bars({ values, labels }: { values: readonly number[]; labels: readonly string[] }) {
  const max = Math.max(...values);
  return <dl className="grid grid-cols-4 gap-2">
    {values.map((value, i) => <div className="flex min-w-0 flex-col-reverse items-center gap-1" key={labels[i]}><dt className="text-xs">{labels[i]}</dt><dd className="flex w-full flex-col items-center gap-1 text-sm font-semibold"><span>{value}</span><svg aria-hidden="true" viewBox="0 0 20 80" preserveAspectRatio="none" className="h-20 w-full max-w-14"><rect width="20" height={value / max * 76} y={80 - value / max * 76} rx="2" fill="var(--ob-accent)" /></svg></dd></div>)}
  </dl>;
}

export function AppFrame({ app, hero = false }: { app: { id: string; screen: string; rows: readonly (readonly [string, string])[]; photo?: string }; hero?: boolean }) {
  return <figure className={`${surface} overflow-hidden shadow-sm`}>
    <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-(--ob-line) bg-(--ob-warm) px-3 py-2.5 text-sm"><strong className="flex items-center gap-2"><LayoutGrid size={15} aria-hidden="true" />{app.screen}</strong><span className="rounded-full bg-(--ob-citrus) px-2 py-1 text-xs font-semibold">UI concept</span></figcaption>
    <div className="grid gap-2 p-3 sm:p-4">
      {app.photo && <Photo path={app.photo} className="aspect-[2.4/1] rounded-lg" eager={hero} />}
      {app.id === 'analytics' && <Bars values={reports[0].weeks} labels={['W1', 'W2', 'W3', 'W4']} />}
      {hero && app.id === 'crm' && <div className="grid grid-cols-2 gap-2">{[['New enquiries', '24'], ['Awaiting follow-up', '8']].map(([label, value]) => <div key={label} className="rounded-lg bg-(--ob-sage) p-2.5 text-sm">{label}<strong className="mt-1 block text-xl">{value}</strong></div>)}</div>}
      <dl className="divide-y divide-(--ob-line) rounded-lg bg-(--ob-lighter)">{app.rows.map(([name, value]) => <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 px-2.5 py-2 text-sm" key={name}><dt className="font-semibold">{name}</dt><dd>{value}</dd></div>)}</dl>
    </div>
  </figure>;
}

function MapPanel({ names, selected, onPick }: { names: string[]; selected: number | null; onPick: (i: number) => void }) {
  return <div className="relative isolate min-h-36 overflow-hidden rounded-xl bg-(--ob-sage)" role="group" aria-label="Sample neighborhood map">
    <svg className="absolute inset-0 h-full w-full" viewBox="0 0 340 145" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0H90L80 62 0 88ZM252 92L340 66V145H290Z" fill="var(--ob-citrus)" /><path d="M0 118Q65 106 126 77T222 33 340 57M112 0L160 145M187 145Q220 110 340 99M0 49L110 57M272 0L239 114" stroke="white" fill="none" strokeWidth="7" /></svg>
    {names.map((name, i) => <Button key={name} type="button" variant="outline" aria-label={`Map pin: ${name}`} aria-pressed={selected === i} onClick={() => onPick(i)} className={`${pressed} absolute size-11 rounded-full p-0 ${i === 0 ? 'top-[26%] left-[23%]' : 'top-[48%] right-[22%]'}`}><MapPin aria-hidden="true" />{i + 1}</Button>)}
    <span className="absolute right-2 bottom-2 rounded bg-white px-2 py-1 text-sm">Fictional map</span>
  </div>;
}

function StudioPanel({ story }: { story: (typeof studio)[number] }) {
  const [selected, setSelected] = useState<number | null>(null);
  const [review, setReview] = useState(false);
  const [outcome, setOutcome] = useState('');
  const choose = (i: number) => { setSelected(i); setReview(false); setOutcome(''); };
  const chosen = selected === null ? null : story.rows[selected];
  return <div className={`${surface} overflow-hidden`}>
    <div className="border-b border-(--ob-line) bg-(--ob-warm) px-4 py-3 text-sm font-semibold">AMO AI Application Studio · Interactive product concept</div>
    <div className="grid gap-4 p-4 sm:p-6 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)]">
      <div className="min-w-0">
        <p className="w-fit rounded-xl bg-(--ob-ink) px-3 py-2 text-sm text-white">{story.prompt}</p>
        <p className="mt-3 rounded-xl bg-(--ob-lighter) p-3 text-sm">{story.answer}</p>
        {story.id === 'crm' && <dl className="mt-3 grid grid-cols-2 gap-2">{[['New enquiries', 24], ['Awaiting follow-up', 8]].map(([label, n]) => <div className="rounded-lg bg-(--ob-warm) p-3" key={label}><dt className="text-sm">{label}</dt><dd className="text-xl font-semibold">{n}</dd></div>)}</dl>}
        {story.id === 'market' && <div className="mt-3"><MapPanel names={story.rows.map(([name]) => name)} selected={selected} onPick={choose} /></div>}
        {story.id === 'analytics' && <div className="mt-3 rounded-xl border border-(--ob-line) p-3"><p className="mb-2 text-sm font-semibold">Weekly completed tasks</p><Bars values={reports[0].weeks} labels={['Week 1', 'Week 2', 'Week 3', 'Week 4']} /></div>}
      </div>
      <div className="min-w-0">
        <h3 className="ob-subheading">{story.title}</h3>
        <div role="group" aria-label={story.id === 'booking' ? 'Sample calendar time slots' : story.title} className={`mt-3 grid gap-2 ${story.id === 'market' ? 'sm:grid-cols-2' : ''}`}>
          {story.rows.map(([a, b], i) => <div key={a} className="min-w-0">
            {story.id === 'market' && <Photo path={i ? 'chatbot/city.webp' : 'whatsapp/apartment.webp'} className="aspect-[2/1] rounded-t-lg" />}
            <Button type="button" variant="outline" className={`${control} ${pressed} flex w-full flex-wrap justify-start gap-x-3 gap-y-1 text-left ${story.id === 'market' ? 'rounded-t-none' : ''}`} onClick={() => choose(i)} aria-pressed={selected === i}>{story.id === 'booking' && <CalendarDays aria-hidden="true" />}<strong>{a}</strong><span>{b}</span></Button>
          </div>)}
        </div>
        {chosen && <div className="mt-3 rounded-xl bg-(--ob-warm) p-3 text-sm">
          <p><strong>Selected:</strong> {chosen[0]} · {chosen[1]}</p>
          <Button type="button" variant="outline" className={`${control} mt-2`} aria-expanded={review} onClick={() => { setReview(!review); setOutcome(''); }}>{review ? 'Close sample review' : story.action}<ArrowRight aria-hidden="true" /></Button>
          {review && <div className="mt-2 rounded-lg bg-(--ob-sage) p-3">
            <p className="flex items-center gap-2 font-semibold"><ShieldCheck size={17} aria-hidden="true" /> Ready for human review</p>
            <p className="mt-1">This draft is based on the fictional result you selected. Nothing will be sent or changed.</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button type="button" className={`${control} ob-primary ${pressed}`} aria-pressed={outcome === 'Approved in demo'} onClick={() => setOutcome('Approved in demo')}>Approve in demo</Button>
              <Button type="button" variant="outline" className={`${control} ${pressed}`} aria-pressed={outcome === 'Changes requested in demo'} onClick={() => setOutcome('Changes requested in demo')}>Request changes</Button>
            </div>
            <p role="status" className="mt-2">{outcome && `${outcome}. No external action took place.`}</p>
          </div>}
        </div>}
      </div>
    </div>
  </div>;
}

export function ApplicationStudio() {
  return <Tabs defaultValue="crm" className="mt-7 gap-4">
    <TabsList aria-label="Application types" className="grid h-auto w-full grid-cols-2 gap-1 rounded-xl bg-(--ob-sage) p-2 sm:grid-cols-5">
      {studio.map(({ id, label }) => <TabsTrigger key={id} value={id} className="h-auto min-h-11 min-w-0 rounded-lg px-2 py-2 text-sm whitespace-normal text-(--ob-ink)! data-[state=active]:bg-(--ob-ink)! data-[state=active]:text-white!">{label}</TabsTrigger>)}
    </TabsList>
    {studio.map(story => <TabsContent forceMount key={story.id} value={story.id} className="min-w-0 data-[state=inactive]:hidden"><StudioPanel story={story} /></TabsContent>)}
  </Tabs>;
}

export function OperationsOverview() {
  const [period, setPeriod] = useState<(typeof reports)[number]>(reports[0]);
  const done = period.weeks.reduce<number>((sum, n) => sum + n, 0);
  const total = done + period.review + period.open;
  const statuses = [['Completed', done], ['Awaiting review', period.review], ['Open', period.open]] as const;
  return <div className={`${surface} mt-8 p-4 sm:p-6`}>
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h3 className="ob-subheading">Business Operations Overview</h3><p className="ob-muted mt-1 text-sm">Fictional sample data, not AMO AI performance results</p></div>
      <div role="group" aria-label="Sample reporting month" className="flex flex-wrap gap-2">{reports.map(p => <Button type="button" variant="outline" key={p.label} aria-pressed={p === period} className={`${control} ${pressed}`} onClick={() => setPeriod(p)}>{p.label}</Button>)}</div>
    </div>
    <dl className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-4">{([['Customer requests', total], ['Tasks completed', done], ['Awaiting review', period.review], ['Open requests', period.open]] as const).map(([label, n]) => <div className="rounded-xl bg-(--ob-warm) p-3 sm:p-4" key={label}><dt className="text-sm">{label}</dt><dd className="mt-1 text-2xl font-semibold sm:text-3xl">{n}</dd></div>)}</dl>
    <div className="mt-4 grid gap-3 md:grid-cols-2">
      <figure className="min-w-0 rounded-xl border border-(--ob-line) p-4"><figcaption className="mb-3 font-semibold">Weekly completed tasks</figcaption><Bars values={period.weeks} labels={['Week 1', 'Week 2', 'Week 3', 'Week 4']} /></figure>
      <figure className="min-w-0 rounded-xl bg-(--ob-warm) p-4"><figcaption className="mb-3 font-semibold">Current request status</figcaption><dl className="grid gap-3">{statuses.map(([label, count]) => {
        const pct = count / total * 100;
        return <div key={label}><div className="mb-1 flex justify-between gap-2 text-sm"><dt>{label}</dt><dd className="font-semibold">{Number(pct.toFixed(1))}%</dd></div><svg aria-hidden="true" viewBox="0 0 100 8" preserveAspectRatio="none" className="block h-2.5 w-full rounded-full"><rect width="100" height="8" fill="var(--ob-sage)" /><rect width={pct} height="8" fill="var(--ob-accent)" /></svg></div>;
      })}</dl></figure>
    </div>
  </div>;
}

export function SecurityPreview() {
  const [role, setRole] = useState<'Staff' | 'Manager'>('Staff');
  const [decision, setDecision] = useState('');
  return <div className={`${surface} p-4 sm:p-6`}>
    <p className="flex items-center gap-2 font-semibold"><ShieldCheck size={18} aria-hidden="true" /> Sample access and approvals</p>
    <div className="my-3 flex flex-wrap gap-2" role="group" aria-label="Preview access by role">{(['Staff', 'Manager'] as const).map(r => <Button key={r} type="button" variant="outline" className={`${control} ${pressed}`} aria-pressed={r === role} onClick={() => setRole(r)}>{r} view</Button>)}</div>
    <div className="rounded-xl bg-(--ob-warm) p-3 text-sm"><strong>Request #1048 · Publish project update</strong><p className="mt-1">{role === 'Staff' ? 'Staff can prepare an update but cannot publish it.' : 'Managers can review and approve the prepared update.'}</p></div>
    {role === 'Manager' && <Button type="button" className={`${control} ob-primary mt-3`} onClick={() => setDecision('Manager approved the sample update.')}>Approve in demo <Check aria-hidden="true" /></Button>}
    <p role="status" className="mt-3 text-sm"><strong>Activity history:</strong> {decision || 'Staff prepared a fictional update.'} Nothing was published.</p>
  </div>;
}
