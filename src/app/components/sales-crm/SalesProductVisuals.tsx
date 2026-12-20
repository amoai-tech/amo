import { useState, type ReactNode } from 'react';
import { ArrowDown, ArrowRight, CalendarDays, ChartNoAxesCombined, Check, ChevronRight, CircleUser, Globe2, LayoutGrid, Mail, MessageCircle, Sparkles, Workflow } from 'lucide-react';
import { Button } from '../ui/button';
import { sheet } from '../home/PremiumHomeVisuals';

export const product = "font-['Inter',system-ui,sans-serif] text-sm";
export const inset = 'min-w-0 rounded-lg border border-(--ob-line) bg-(--ob-lighter)';
export const money = (n: number) => new Intl.NumberFormat('en-US', {style:'currency',currency:'USD',maximumFractionDigits:0}).format(n);
export function Window({ title, children, label = 'Illustrative', className = '' }: { title:string; children:ReactNode; label?:string; className?:string }) {
  return <div className={`${sheet} ${product} ${className}`}>
    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-(--ob-line) px-3 py-2.5"><span className="flex items-center gap-2 font-semibold"><LayoutGrid size={15} aria-hidden="true"/>{title}</span><span className="ob-badge">{label}</span></div>
    {children}
  </div>;
}

export function Trend({ large = false, forecast=true }: {large?:boolean; forecast?:boolean}) {
  return <div>
    <svg viewBox="0 0 300 100" className={`w-full ${large ? 'h-32 sm:h-44' : 'h-14'}`} role="img" aria-label={forecast ? 'Illustrative booked revenue rises from $12,000 in January to $22,000 in April, with a $28,000 May forecast.' : 'Illustrative booked revenue rises from $12,000 in January to $22,000 in April.'} preserveAspectRatio="none">
      {large && <defs><pattern id="sales-grid-large" width="100" height="22" patternUnits="userSpaceOnUse"><path d="M0 0H100" stroke="var(--ob-line)" strokeWidth="2"/></pattern></defs>}
      {large && <rect width="300" height="90" fill="url(#sales-grid-large)"/>}
      <path d="M2 80 76 65 150 70 224 37 V97 H2Z" fill="var(--ob-sage)"/>
      <path d="M2 80 76 65 150 70 224 37" fill="none" stroke="var(--ob-accent)" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/>
      {forecast && <path d="m224 37 74-25" fill="none" stroke="var(--ob-accent)" strokeWidth="2" strokeDasharray="4 4" vectorEffect="non-scaling-stroke"/>}
    </svg>
    {large && <div className="flex justify-between gap-1 text-xs font-semibold" aria-hidden="true"><span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span></div>}
  </div>;
}

export function HeroDashboard() {
  return <figure className={`relative min-w-0 ${product}`}>
    <div className="relative rounded-2xl border border-white/20 bg-(--ob-accent) p-3 sm:p-5 lg:pb-8">
      <Window title="Sales workspace" label="Sample data" className="shadow-xl">
        <div className="grid min-w-0 gap-3 p-3 sm:p-4">
          <div className="flex flex-wrap items-end justify-between gap-2"><div><p className="ob-muted">Pipeline overview</p><p className="text-xl font-semibold">Opportunities</p></div><span className="ob-badge">3 open deals</span></div>
          <div className="grid gap-2 min-[420px]:grid-cols-3">{[['New','Alder Studio','$6,000'],['Qualified','Northside Realty','$12,500'],['Proposal','Forma Retail','$18,000']].map(([stage,company,value])=><div key={stage} className={`${inset} p-2`}><p className="mb-1 font-semibold">{stage}</p><p className="rounded-md bg-white p-2">{company}<strong className="mt-1 block">{value}</strong></p></div>)}</div>
          <div className="grid gap-2 sm:grid-cols-[1.05fr_1fr] xl:pr-36">
            <div className={`${inset} p-3`}><p className="flex items-center gap-2 font-semibold"><ChartNoAxesCombined size={16} aria-hidden="true"/>Booked revenue</p><Trend forecast={false}/></div>
            <div className={`${inset} p-3`}><p className="flex items-center gap-2 font-semibold"><CircleUser size={16} aria-hidden="true"/>Maya Chen</p><p className="mt-1">Property enquiry</p><p className="mt-2 flex items-start gap-2"><CalendarDays className="mt-0.5 shrink-0" size={14} aria-hidden="true"/>Upcoming · Viewing review</p></div>
          </div>
          <div className="flex items-start gap-2 xl:pr-36"><Sparkles size={17} className="mt-0.5 shrink-0 text-(--ob-accent)" aria-hidden="true"/><p><strong>AI next action</strong><br/>Prepare a shortlist for advisor review.</p></div>
        </div>
      </Window>
      <div className={`${sheet} relative mt-3 max-w-full border-4! border-(--ob-ink)! p-3 shadow-xl xl:absolute xl:right-0 xl:bottom-0 xl:mt-0 xl:w-44`}><p className="flex items-center gap-2 font-semibold"><MessageCircle size={16} aria-hidden="true"/>WhatsApp</p><div className="mt-2 grid gap-1 sm:grid-cols-2 xl:grid-cols-1"><p className="rounded-md bg-(--ob-lighter) p-2">Any homes in Northside?</p><p className="rounded-md bg-(--ob-sage) p-2">What’s your move-in date?</p></div></div>
    </div>
    <figcaption className="mt-3 flex items-center gap-2"><span className="h-px w-5 bg-current" aria-hidden="true"/>Illustrative sales system · Fictional data</figcaption>
  </figure>;
}

export function ServiceArt({ index }: {index:number}) {
  const titles = ['Lead qualification','Sales assistant','Deal board','Connected inbox','Automation builder','Performance overview'];
  const art = [
    <div className="space-y-1">{[['Maya Chen','High fit'],['Sam Rivera','Needs review'],['Jordan Ellis','High fit']].map(([n,s])=><p key={n} className="flex flex-wrap items-center justify-between gap-1 rounded-md bg-(--ob-lighter) px-2 py-1.5">{n}<span className="ob-badge">{s}</span></p>)}</div>,
    <div className="space-y-2"><p className="rounded-md bg-(--ob-lighter) p-2">Can I book a private fitting?</p><p className="ml-4 rounded-md bg-(--ob-sage) p-2">Of course. What day works for you?</p></div>,
    <div className="grid grid-cols-2 gap-2">{[['Qualified','Alder Studio','$6,000'],['Proposal','Forma Retail','$18,000']].map(([s,n,v])=><div key={s} className={`${inset} p-2`}><strong>{s}</strong><p className="mt-1 rounded-md bg-white p-2">{n}<br/>{v}</p></div>)}</div>,
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2"><div className={`${inset} p-2`}><MessageCircle size={16} aria-hidden="true"/>WhatsApp<br/>Guest enquiry</div><ArrowRight size={15} aria-hidden="true"/><div className={`${inset} p-2`}><CircleUser size={16} aria-hidden="true"/>CRM record<br/>Guest profile</div></div>,
    <ol className="space-y-1">{[[CalendarDays,'Demo completed'],[Mail,'Draft follow-up'],[Check,'Review before sending']].map(([Icon,label])=>{const Mark = Icon as typeof Mail;return <li key={String(label)} className="flex items-center gap-2 rounded-md bg-(--ob-lighter) px-2 py-1.5"><Mark size={15} aria-hidden="true"/>{String(label)}</li>;})}</ol>,
    <div><div className="flex flex-wrap items-center justify-between gap-2"><strong>Booked revenue</strong><span className="ob-badge">April · $22k</span></div><Trend forecast={false}/></div>,
  ];
  return <div className={`grid min-h-48 content-center rounded-lg p-3 ${['bg-(--ob-sage)','bg-(--ob-lighter)','bg-(--ob-blue)','bg-(--ob-lighter)','bg-(--ob-sage)','bg-(--ob-blue)'][index]}`}><Window title={titles[index]} label="Sample"><div className="p-2.5">{art[index]}</div></Window></div>;
}

const opportunities = [
  {name:'Alder Studio', person:'Sam Rivera', stage:'New', value:6000, next:'Review intake requirements.'},
  {name:'Northside Realty', person:'Maya Chen', stage:'Qualified', value:12500, next:'Confirm viewing availability.'},
  {name:'Forma Retail', person:'Jordan Ellis', stage:'Proposal', value:18000, next:'Review the styling service proposal.'},
];
export function Pipeline() {
  const [active, setActive] = useState(1);
  const deal=opportunities[active];
  return <Window title="Opportunity pipeline"><div className="grid gap-3 p-4">
    <div className="grid gap-2 min-[440px]:grid-cols-3">{opportunities.map((item,i)=><Button aria-pressed={i===active} key={item.stage} variant="outline" onClick={()=>setActive(i)} className="h-auto min-h-11 flex-col items-start gap-1 whitespace-normal bg-white p-2 text-left aria-pressed:border-(--ob-accent) aria-pressed:bg-(--ob-sage)"><span>{item.stage}</span><span>{item.name}</span><strong>{money(item.value)}</strong></Button>)}</div>
    <div aria-live="polite" className={`${inset} p-3`}><p className="flex items-center gap-2 font-semibold"><CircleUser size={17} aria-hidden="true"/>{deal.person} · {deal.name}</p><p className="mt-2">Next action: {deal.next}</p></div>
  </div></Window>;
}

const flow = [
  ['Capture','Website · WhatsApp · Email · Lead forms', Globe2],
  ['Understand','AI sales agent asks the right questions', Sparkles],
  ['Organize','Intelligent CRM records the customer and opportunity', LayoutGrid],
  ['Act','Follow-up, scheduling or handoff to your sales team', Workflow],
] as const;
export function Flow() {
  return <ol className="grid gap-3 md:grid-cols-4">{flow.map(([title,copy,Icon],i)=><li key={title} className={`${sheet} relative p-4 sm:p-5`}>
    <div className="mb-4 flex items-center justify-between gap-2"><span className="ob-icon"><Icon size={20} aria-hidden="true"/></span><span className="font-semibold">0{i+1}</span></div><h3 className="ob-subheading">{title}</h3><p className="mt-2 text-sm">{copy}</p>
    {i<3 && <span aria-hidden="true" className="absolute -bottom-3 left-1/2 z-10 rounded-full bg-(--ob-sage) p-0.5 text-(--ob-ink) md:top-1/2 md:right-0 md:bottom-auto md:left-auto md:translate-x-1/2"><ArrowDown size={15} className="md:hidden"/><ChevronRight size={15} className="hidden md:block"/></span>}
  </li>)}</ol>;
}
