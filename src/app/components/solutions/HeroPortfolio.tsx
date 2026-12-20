import { ArrowUpRight, BarChart3, CalendarDays, Check, ChevronRight, CircleCheck, GitBranch, MapPin, MessageCircle, Search, Sparkles, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { Photo } from './EditorialVisuals';

const artwork = 'solutions-hero/';
const frame = 'relative flex h-full min-w-0 flex-col overflow-hidden rounded-[10px] text-[#202420]';
const label = 'relative z-10 flex min-h-10 items-center gap-1.5 px-2.5 py-2 text-sm font-semibold leading-tight sm:px-3.5';

function Tile({ name, number, placement, tone, children }: { name: string; number: string; placement: string; tone: string; children: ReactNode }) {
  return <li className={`min-w-0 ${placement}`}>
    <figure className={`${frame} ${tone}`}>
      <figcaption className={label}><span className="font-mono text-xs tabular-nums" aria-hidden="true">{number}</span><span className="min-w-0">{name}</span></figcaption>
      {children}
    </figure>
  </li>;
}

function LisbonMap() {
  return <svg viewBox="0 0 220 180" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label="Concept map of a walking route through Lisbon">
    <path fill="#e7e5d5" d="M0 0h220v180H0z"/>
    <path fill="#a8c7c6" d="m220 0-37 9-17 42 8 35-19 38-48 56h113z"/>
    <path fill="#c5d4ad" d="m5 7 45 4-2 32-44-2zm76 9 23-4 18 34-24 11zm-66 105 23-8 29 16-11 21-42-4zm113-34 22 3 7 18-24 12z"/>
    <path fill="none" stroke="#fffdf3" strokeWidth="4" d="m0 40 170 38M0 86l163 20M0 112l153 12M0 157l120-7M46 0 25 179M86 0 70 180M126 0l-9 158M157 0l-8 111M0 58l153-25M0 139 138 17M28 180 163 57M0 6l135 128"/>
    <path fill="none" stroke="#446b59" strokeWidth="3" strokeDasharray="5 4" d="m51 82 23-12 21 15-11 27 27 14 23-26"/>
    {[[51,82],[84,112],[134,100]].map(([x,y], i) => <g key={x}><circle cx={x} cy={y} r="10" fill="#1e3d36" stroke="white" strokeWidth="2"/><text x={x} y={y+4} fill="white" fontSize="12" fontWeight="600" textAnchor="middle">{i+1}</text></g>)}
  </svg>;
}

function Application() {
  return <div className="mx-2.5 mb-2.5 grid min-h-0 flex-1 grid-rows-[auto_1fr] overflow-hidden rounded-lg border border-[#c4cfc2] bg-[#faf9f3] shadow-md shadow-[#20382e]/15 sm:mx-3.5 sm:mb-3.5">
    <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1 border-b border-[#e2e3d6] px-3 py-2 text-sm"><span className="flex items-center gap-1.5 font-semibold"><MapPin className="size-4 text-[#315d4d]" aria-hidden="true" /> Field Guide</span><span className="text-xs font-medium uppercase tracking-wide text-[#466450]">Lisbon itinerary</span></div>
    <div className="grid min-h-0 grid-rows-[minmax(124px,1fr)_auto]">
      <div className="grid min-h-0 grid-cols-[1.2fr_0.8fr]">
        <div className="relative min-h-32 min-w-0 bg-[#536c55]"><Photo file={`${artwork}lisbon.webp`} alt="Terracotta rooftops overlooking Lisbon’s waterfront" className="absolute inset-0 h-full object-[center_39%]" /><div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#182a23] via-[#182a23]/85 to-transparent px-2.5 pt-8 pb-2 text-white sm:px-3"><p className="font-['Playfair_Display',Georgia,serif] text-xl leading-tight sm:text-2xl">A weekend in Lisbon</p></div></div>
        <div className="relative min-w-0 border-l border-[#dce5dd] bg-[#e4e5d4]"><LisbonMap /></div>
      </div>
      <div className="grid min-w-0 items-stretch gap-1.5 p-2 text-sm sm:grid-cols-[1.2fr_0.8fr]">
        <p className="flex min-w-0 items-center gap-1.5 rounded-md border border-[#e6e2d6] bg-white px-2 py-1.5 leading-tight"><MessageCircle className="size-4 shrink-0 text-[#315d4d]" aria-hidden="true" />Find quiet cafés and scenic walks.</p>
        <p className="flex min-w-0 items-center gap-1.5 rounded-md bg-[#e5ece0] px-2 py-1.5 font-medium leading-tight"><Sparkles className="size-4 shrink-0 text-[#315d4d]" aria-hidden="true" />Alfama walking route</p>
      </div>
    </div>
  </div>;
}

const agentSteps = [[MessageCircle, 'Inquiry'], [Search, 'Research'], [Users, 'CRM'], [GitBranch, 'Tasks']] as const;
function Agents() {
  return <div className="mx-2.5 mb-2.5 grid min-h-0 flex-1 content-center gap-1 rounded-lg border border-[#d2c0a3] bg-[linear-gradient(135deg,#f8efdc,#d7c3a3)] p-1.5 text-sm sm:mx-3.5 sm:mb-3.5 sm:p-2">
    <p className="mx-auto flex items-center justify-center gap-1.5 rounded border border-[#ccba9e] bg-[#fffbf0] px-2 py-1 font-semibold shadow-[2px_3px_0_#b49a7260]"><Sparkles className="size-3.5 shrink-0" aria-hidden="true" /> AI coordinator</p>
    <ul className="relative grid grid-cols-2 gap-1 pt-1 before:absolute before:inset-x-3 before:top-0 before:border-t before:border-dashed before:border-[#927855] sm:grid-cols-4">
      {agentSteps.map(([Icon, text]) => <li key={text} className="flex min-w-0 flex-col items-center justify-center gap-0.5 rounded border border-[#c9b79a] bg-[#fffbf3] p-1 text-center text-sm leading-tight font-medium"><Icon className="size-3.5 shrink-0" aria-hidden="true" />{text}</li>)}
    </ul>
    <p className="mx-auto flex items-center gap-1 rounded bg-[#e4ebdc] px-2 py-1 text-xs font-semibold"><CircleCheck className="size-3.5 shrink-0" aria-hidden="true" /> Human approval</p>
  </div>;
}

const pipeline = [['M', 'Maya Chen', 'Qualified'], ['L', 'Luca Ross', 'Follow-up']] as const;
function Sales() {
  return <div className="mx-2.5 mb-2.5 grid min-h-0 flex-1 content-center overflow-hidden rounded-lg border border-[#ded2bb] bg-[#fffdf7] px-1.5 py-1 text-sm shadow-sm sm:mx-3.5 sm:mb-3.5 sm:px-2.5">
    <p className="flex items-center gap-1.5 border-b border-[#e9dfcb] py-1.5 font-semibold"><Users className="size-4 shrink-0" aria-hidden="true" /> Sales pipeline</p>
    {pipeline.map(([initial, name, state]) => <div key={name} className="flex min-w-0 flex-wrap items-center gap-x-1.5 gap-y-0.5 border-b border-[#eee8dc] py-1">
      <span className="grid size-4 shrink-0 place-items-center rounded-full bg-[#eadcc2] text-xs" aria-hidden="true">{initial}</span><span className="text-sm leading-tight font-semibold">{name}</span><span className="rounded bg-[#eceee2] px-1 text-xs text-[#314a3c]">{state}</span>
    </div>)}
    <p className="flex items-center gap-1.5 py-1.5 text-sm leading-tight font-semibold text-[#315d4d]"><Sparkles className="size-3.5 shrink-0" aria-hidden="true" /> Suggested follow-up</p>
  </div>;
}

function Commerce() {
  return <div className="mx-auto mb-2.5 grid w-[calc(100%-1.25rem)] max-w-55 flex-1 content-center gap-1 rounded-xl border-2 border-[#426255] bg-[#f3f3e9] p-1.5 text-sm leading-tight shadow-sm sm:mb-3.5">
    <p className="flex items-center gap-1 font-semibold"><MessageCircle className="size-3.5 shrink-0 text-[#315d4d]" aria-hidden="true" /> Casa do Jardim</p>
    <p className="justify-self-end rounded-md bg-[#dce9d6] px-1.5 py-1 font-medium">Any rooms this weekend?</p>
    <div className="flex min-w-0 items-center gap-1 rounded-md bg-white p-1">
      <Photo file={`${artwork}hotel.webp`} alt="Boutique hotel with blue shutters and bougainvillea" className="aspect-[5/4] max-w-9 shrink-0 rounded-sm" />
      <div className="min-w-0"><p className="font-semibold leading-tight">Garden suite available</p><p className="mt-0.5 flex items-center gap-0.5 font-medium text-[#315d4d]">Checkout <ChevronRight className="size-3 shrink-0" aria-hidden="true" /></p></div>
    </div>
  </div>;
}

function Stylist() {
  return <div className="relative mx-2.5 mb-2.5 grid min-h-26 flex-1 items-end overflow-hidden rounded-lg bg-[#ad8e75] sm:mx-3.5 sm:mb-3.5">
    <Photo file={`${artwork}styling.webp`} alt="Fashion editorial featuring a cream linen blazer" className="absolute inset-0 h-full object-[center_34%]" />
    <div className="relative m-1.5 max-w-42 rounded-md border border-[#ede1d2] bg-[#fffaf1] p-1.5 text-sm leading-tight text-[#342b25] sm:m-2">
      <p className="flex items-center gap-1 font-semibold"><Sparkles className="size-3.5 shrink-0" aria-hidden="true" /> Style assistant</p>
      <p className="mt-0.5">Linen blazer + tailored trousers</p>
    </div>
  </div>;
}

function Intelligence() {
  return <div className="mx-2.5 mb-2.5 grid min-h-0 flex-1 content-center gap-1.5 rounded-lg border border-[#c9d7c4] bg-[#fbfaf3] p-2 text-sm leading-tight sm:mx-3.5 sm:mb-3.5 sm:p-2.5 xl:gap-3">
    <p className="flex items-center gap-1.5 text-sm font-semibold"><BarChart3 className="size-4 shrink-0" aria-hidden="true" /> Revenue trend</p>
    <svg className="h-12 w-full xl:h-22" viewBox="0 0 190 88" preserveAspectRatio="none" role="img" aria-label="Illustrative upward revenue trend">
      <path d="M0 15h190M0 43h190M0 71h190" stroke="#d8dfd0" />
      <path d="m0 70 24-8 25 4 31-24 24 5 33-19 20 4 33-22v77H0Z" fill="#dce9d8" />
      <path d="m0 70 24-8 25 4 31-24 24 5 33-19 20 4 33-22" fill="none" stroke="#36624d" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
    <p className="flex items-center gap-1 text-xs font-medium"><CalendarDays className="size-3.5 shrink-0" aria-hidden="true" /> Illustrative data</p>
    <p className="flex items-start gap-1.5 rounded-md bg-[#e6eee0] p-1.5 font-semibold"><Check className="size-3.5 shrink-0" aria-hidden="true" /> Workflows on track</p>
    <p className="hidden items-start gap-1.5 border-t border-[#dce5dd] pt-2 xl:flex"><ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" /> Prioritize qualified lead follow-ups</p>
  </div>;
}

export default function HeroPortfolio() {
  return <figure className="mx-auto w-full max-w-[1600px] px-4 sm:px-7 lg:px-8">
    <figcaption className="mb-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-[#809789] pb-2 text-sm leading-snug text-[#dce5dd] sm:mb-3">
      <span className="flex items-center gap-2 font-semibold tracking-wide text-[#f4f3ee]"><span className="size-1.5 rounded-full bg-[#e5d3b1]" aria-hidden="true" /> AI in practice</span>
      <span>Illustrative product concepts</span>
    </figcaption>
    <ul className="grid auto-rows-[minmax(178px,auto)] grid-cols-2 gap-2.5 md:grid-cols-3 md:gap-3 xl:grid-cols-[1.12fr_2.02fr_1.05fr_1.16fr] xl:grid-rows-[184px_167px]">
      <Tile name="Custom AI Applications" number="01" tone="bg-[#dce5dd]" placement="col-span-2 min-h-[308px] md:row-span-2 md:min-h-0 xl:col-span-1 xl:col-start-2 xl:row-start-1"><Application /></Tile>
      <Tile name="AI Agents & Automation" number="02" tone="bg-[#e9d9bd]" placement="xl:col-start-1 xl:row-start-1"><Agents /></Tile>
      <Tile name="AI Sales & CRM" number="03" tone="bg-[#f1e8d5]" placement="xl:col-start-1 xl:row-start-2"><Sales /></Tile>
      <Tile name="WhatsApp Commerce" number="04" tone="bg-[#c2d7c1]" placement="xl:col-start-3 xl:row-start-1"><Commerce /></Tile>
      <Tile name="AI Customer Experience" number="05" tone="bg-[#e7cfc0]" placement="xl:col-start-3 xl:row-start-2"><Stylist /></Tile>
      <Tile name="Business Intelligence" number="06" tone="bg-[#d5e4d0]" placement="col-span-2 md:col-span-1 xl:col-start-4 xl:row-span-2 xl:row-start-1"><Intelligence /></Tile>
    </ul>
  </figure>;
}
