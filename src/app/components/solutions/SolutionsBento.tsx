import { useId } from 'react';
import { Link } from 'react-router';
import { ArrowUpRight, BarChart3, BedDouble, CalendarDays, Check, ChevronRight, FileText, GitBranch, LockKeyhole, MapPin, MessageCircle, Search, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { Photo, prose } from './EditorialVisuals';
import { solutions } from './editorialData';

const asset = 'solutions-bento/';
const inset = 'relative mx-4 mb-4 sm:mx-6 sm:mb-6';
const flow = [
  [MessageCircle, 'New inquiry'], [Search, 'Research'], [Users, 'Qualify lead'], [FileText, 'Draft proposal'], [ShieldCheck, 'Human approval'],
] as const;

function AgentScene() {
  return <div className={`${inset} grid flex-1 content-center pt-5 pb-1 text-[#16352d]`}>
    <div className="relative mx-auto grid w-full max-w-[580px] justify-items-center pb-1">
      <p className="relative z-10 flex items-center gap-2 rounded-lg border border-[#e7d8b3] bg-[#f4eddb] px-4 py-2.5 text-sm font-semibold shadow-[3px_5px_0_#b19a73]"><Sparkles className="size-4 shrink-0" aria-hidden="true" /> AI coordinator</p>
      <svg viewBox="0 0 500 60" preserveAspectRatio="none" className="h-12 w-full" aria-hidden="true">
        <path d="M250 0v28H50v32m200-32H150v32m100-32v32m0-32h100v32M250 28h200v32" stroke="#e7d4a5" strokeWidth="1.5" fill="none" vectorEffect="non-scaling-stroke" />
        {[50,150,250,350,450].map(x => <circle key={x} cx={x} cy="58" r="2.5" fill="#e7d4a5" />)}
      </svg>
      <ol className="grid w-full grid-cols-5 gap-1.5 sm:gap-2.5">
        {flow.map(([Icon, label], i) => <li key={label} className={`grid min-h-23 min-w-0 content-center justify-items-center gap-1.5 rounded-lg border border-[#e0cfac] px-1 py-2 text-center text-sm leading-tight font-semibold shadow-[0_4px_0_#baa47b,0_12px_24px_#102b2399] ${i === 4 ? 'bg-[#dfebd7]' : 'bg-[#fbf3e1]'}`}>
          <Icon className="size-4 shrink-0" aria-hidden="true" /><span>{label}</span>
        </li>)}
      </ol>
      <p className="mt-4 flex items-center gap-1.5 rounded-md border border-[#839487] bg-[#16352d] px-2.5 py-1.5 text-sm font-medium text-[#f4f3ee]"><GitBranch className="size-4 shrink-0" aria-hidden="true" /> Proposal workflow</p>
    </div>
  </div>;
}

function AssistantScene() {
  return <div className={`${inset} mt-2 grid flex-1 content-end text-sm text-[#1e3d36]`}>
    <div className="relative rounded-xl border border-[#bed0e0] bg-[#f8fafc] p-2.5 text-[#233b55] shadow-[0_0_0_5px_#e2ecf13d,0_14px_28px_#19395880] sm:p-3">
      <p className="flex items-center gap-1.5 font-semibold"><Sparkles className="size-4 shrink-0" aria-hidden="true" /> Property concierge</p>
      <p className="mt-2 ml-2 rounded-lg rounded-br-none bg-[#e1eaf5] px-2 py-1.5 leading-tight">Find me a bright two-bedroom.</p>
      <div className="mt-2 overflow-hidden rounded-lg border border-[#d4dfe8] bg-white">
        <Photo file={`${asset}apartment.webp`} alt="Sunlit apartment with a curved wall of windows" className="h-22 sm:h-25" />
        <div className="flex items-center justify-between gap-2 px-2 py-1.5 font-semibold leading-tight"><span>2 beds · Riverside</span><ChevronRight className="size-4 shrink-0" aria-hidden="true" /></div>
      </div>
      <p className="mt-2 flex items-center gap-1.5 font-semibold"><CalendarDays className="size-4 shrink-0" aria-hidden="true" /> Request a viewing</p>
    </div>
  </div>;
}

function CommerceScene() {
  return <div className={`${inset} mt-2 grid flex-1 content-end justify-items-center text-sm text-[#1e3d36]`}>
    <div className="w-full max-w-56 rounded-[20px] border-[3px] border-[#31483b] bg-[#f4f3e9] p-2 shadow-[0_12px_24px_#34422155]">
      <div className="mx-auto mb-2 h-1 w-8 rounded-full bg-[#31483b]" aria-hidden="true" />
      <p className="flex items-center gap-1.5 font-semibold"><MessageCircle className="size-4 shrink-0" aria-hidden="true" /> Casa do Jardim</p>
      <p className="mt-2 ml-2 rounded-lg bg-[#dae8d4] px-2 py-1.5 leading-tight">Any rooms this weekend?</p>
      <div className="mt-2 overflow-hidden rounded-lg bg-white">
        <Photo file={`${asset}hotel.webp`} alt="Boutique hotel suite with an ivory bed and warm terracotta walls" className="h-17" />
        <p className="px-2 py-1.5 font-medium leading-tight">Garden suite · available</p>
      </div>
      <p className="mt-2 flex items-center gap-1.5 rounded-md bg-[#234839] px-2 py-1.5 leading-tight font-semibold text-white"><LockKeyhole className="size-4 shrink-0" aria-hidden="true" /> Secure checkout</p>
    </div>
  </div>;
}

function SalesScene() {
  return <div className={`${inset} mt-3 grid flex-1 content-end text-sm text-[#1e3d36]`}>
    <div className="mr-3 rounded-lg border border-[#8fa3a8] bg-[#dce5e6] px-3 py-3.5 shadow-[0_9px_22px_#16222877]">
      <p className="flex items-center gap-1.5 font-semibold"><Users className="size-4 shrink-0" aria-hidden="true" /> Sales pipeline</p>
      <div className="mt-2 grid grid-cols-3 gap-1" aria-hidden="true"><span className="h-1.5 rounded bg-[#798d9a]" /><span className="h-1.5 rounded bg-[#54816f]" /><span className="h-1.5 rounded bg-[#a69772]" /></div>
    </div>
    <div className="relative -mt-1 ml-3 rounded-lg border border-[#c5d0d3] bg-[#f7f9f7] p-2.5 shadow-[0_8px_22px_#16222877]">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1"><span className="grid size-7 place-items-center rounded-full bg-[#ded5c1] font-semibold" aria-hidden="true">MC</span><p className="font-semibold">Maya Chen</p><span className="rounded bg-[#e2ebdc] px-1.5 py-0.5 text-xs font-semibold">Qualified</span></div>
      <p className="mt-2 border-t border-[#e7decd] pt-2 text-[#425e4e]">Interested in a customer support pilot.</p>
    </div>
    <p className="relative -mt-0.5 mr-2 flex items-center gap-1.5 rounded-lg border border-[#b9cbbb] bg-[#e2ebdc] p-2.5 leading-tight font-semibold"><Sparkles className="size-4 shrink-0" aria-hidden="true" /> Follow-up drafted</p>
  </div>;
}

function IntelligenceScene() {
  return <div className={`${inset} mt-3 grid flex-1 content-end text-sm text-[#1e3d36]`}>
    <div className="rounded-xl border border-[#d7cae7] bg-[#fbf8fc] p-2.5 text-[#382d4d] shadow-[0_0_0_4px_#d9cceb38,0_12px_26px_#30214180] sm:p-3">
      <div className="flex flex-wrap items-center justify-between gap-1"><p className="flex items-center gap-1.5 font-semibold"><BarChart3 className="size-4 shrink-0" aria-hidden="true" /> Revenue trend</p><span className="rounded bg-[#e9dff4] px-1.5 py-0.5 text-xs font-semibold">Illustrative</span></div>
      <svg viewBox="0 0 230 78" preserveAspectRatio="none" className="mt-2 h-15 w-full" role="img" aria-label="Illustrative revenue trending upward">
        <path d="M0 13h230M0 36h230M0 60h230" stroke="#ded3eb" />
        <path d="m0 65 22-8 27 6 30-21 30 4 30-18 27 5 30-16 34-8v69H0Z" fill="#e7dcf1" />
        <path d="m0 65 22-8 27 6 30-21 30 4 30-18 27 5 30-16 34-8" fill="none" stroke="#67518c" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <p className="mt-2 flex items-center gap-1.5 font-medium"><Check className="size-4 shrink-0" aria-hidden="true" /> Workflows on track</p>
      <p className="mt-2 flex items-center gap-1.5 rounded bg-[#efe6f6] p-1.5 font-semibold leading-tight"><Sparkles className="size-4 shrink-0" aria-hidden="true" /> Review slow-moving stock</p>
      <p className="mt-2 flex items-center gap-1.5 leading-tight"><Search className="size-4 shrink-0" aria-hidden="true" /> Sources: Sales records</p>
    </div>
  </div>;
}

function CoastMap() {
  return <svg viewBox="0 0 180 130" preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label="Concept map with a route along the Amalfi coast">
    <path fill="#dce5ce" d="M0 0h180v130H0z"/><path fill="#98bfb9" d="M180 14c-36 0-33 24-57 25-24 1-32 14-31 35S65 93 54 111l-5 19h131Z"/><path d="M0 23 124 40M0 51l92 20M18 0l13 98M53 0l19 99M0 87l88-38M19 110l57-10" stroke="#fffbee" strokeWidth="4" fill="none"/><path d="m23 31 38 14 12 23-28 13-11 22" fill="none" stroke="#32604f" strokeWidth="3" strokeDasharray="5 4"/>{[[23,31],[73,68],[34,103]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="5" fill="#32604f" stroke="#fffbee" strokeWidth="2" />)}
  </svg>;
}

function AppScene() {
  return <div className={`${inset} mt-2 grid flex-1 grid-cols-[1fr_minmax(77px,26%)] items-end gap-1.5 text-sm text-[#1e3d36] sm:gap-3`}>
    <div className="min-w-0 overflow-hidden rounded-xl border border-[#ebc9ac] bg-[#fbfaf4] shadow-[0_14px_28px_#50281580]">
      <p className="flex items-center gap-1.5 border-b border-[#d3ded2] px-2.5 py-2 font-semibold"><MapPin className="size-4 shrink-0" aria-hidden="true" /> Coastline</p>
      <div className="grid grid-cols-[1.45fr_1fr]">
        <Photo file={`${asset}coast.webp`} alt="Colorful hilltop town overlooking the Amalfi coast" className="h-27 sm:h-38 xl:h-40" />
        <div className="min-w-0"><CoastMap /></div>
      </div>
      <p className="flex items-center gap-1.5 px-2.5 py-2 leading-tight"><MessageCircle className="size-4 shrink-0" aria-hidden="true" /> Plan two days on the Amalfi coast.</p>
    </div>
    <div className="relative min-w-0 rounded-xl border-2 border-[#2f4d40] bg-[#f9f8ee] p-1 shadow-[0_10px_20px_#50281580] sm:p-1.5">
      <div className="mx-auto mb-1.5 h-1 w-6 rounded-full bg-[#2f4d40]" aria-hidden="true" /><Photo file={`${asset}coast.webp`} alt="" className="h-12 rounded-md object-[75%_center] sm:h-16" />
      <p className="px-0.5 pt-1 font-['Playfair_Display',Georgia,serif] text-sm leading-tight font-semibold sm:text-base">Your itinerary</p>
      <p className="mt-1 flex items-start gap-1 rounded bg-[#e1eadc] p-1 leading-tight"><BedDouble className="mt-0.5 hidden size-4 shrink-0 sm:block" aria-hidden="true" /> Stay in Amalfi</p>
    </div>
  </div>;
}

const cards = [
  { title: 'AI Agents & Automation', copy: 'Connect your tools and put repetitive work on autopilot.', tone: 'bg-[#185d49]', material: 'emerald-ceramic.webp', lighting: 'bg-[linear-gradient(160deg,#103f32_0%,#185d49b3_44%,#185d4933_100%)]', wide: true, Scene: AgentScene },
  { title: 'AI Assistants', copy: 'Help customers find the right products, services and answers.', tone: 'bg-[#36689b]', material: 'cobalt-glass.webp', lighting: 'bg-[linear-gradient(180deg,#254c77_0%,#36689bbf_43%,#36689b38_100%)]', Scene: AssistantScene },
  { title: 'WhatsApp Commerce', copy: 'Turn everyday conversations into bookings and sales.', tone: 'bg-[#b6ca68]', material: 'olive-stone.webp', lighting: 'bg-[linear-gradient(180deg,#c5d48b_0%,#b6ca68cc_50%,#b6ca6866_100%)]', light: true, Scene: CommerceScene },
  { title: 'AI Sales & CRM', copy: 'Spot promising leads and follow up with a personal touch.', tone: 'bg-[#25343a]', lighting: 'bg-[radial-gradient(ellipse_at_88%_100%,#4c6470_0%,transparent_70%)]', Scene: SalesScene },
  { title: 'Business Intelligence', copy: 'Turn business data into answers you can act on.', tone: 'bg-[#67518c]', lighting: 'bg-[radial-gradient(ellipse_at_105%_100%,#927aaf_0%,transparent_68%)]', Scene: IntelligenceScene },
  { title: 'Custom AI Applications', copy: 'Build intelligent digital products around the way your business works.', tone: 'bg-[#c36139]', material: 'terracotta-clay.webp', lighting: 'bg-[linear-gradient(155deg,#84361f_0%,#963f29e6_35%,#c361394d_78%,#c3613922_100%)]', wide: true, Scene: AppScene },
] as const;

function SolutionCard({ index }: { index: number }) {
  const id = useId();
  const card = cards[index];
  const { title, copy, Scene, tone } = card;
  const solution = solutions[index];
  const wide = 'wide' in card;
  const light = 'light' in card;
  const classes = `group relative isolate flex h-full min-h-[365px] min-w-0 flex-col overflow-hidden rounded-xl border border-transparent ${tone} ${light ? 'text-[#222d18]' : 'text-[#fffaf3]'} hover:border-current focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#117864] xl:min-h-[410px]`;
  const content = <>
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      {'material' in card && <Photo file={`${asset}${card.material}`} alt="" className="h-full" />}
      <div className={`absolute inset-0 ${card.lighting}`} />
    </div>
    <div className="relative px-5 pt-5 sm:px-7 sm:pt-7">
      <h3 id={id} className="pr-10 font-['Playfair_Display',Georgia,serif] text-[clamp(1.625rem,2.15vw,1.875rem)] leading-[1.1] tracking-[-0.03em]">{title}</h3>
      <p className={`${prose} mt-2 max-w-[37ch] text-[15px] leading-relaxed`}>{copy}</p>
      <span className="absolute top-4 right-4 grid size-9 place-items-center rounded-full border border-current/35 group-hover:bg-current/10 group-focus-visible:bg-current/10 sm:top-6 sm:right-6" aria-hidden="true"><ArrowUpRight className="size-4" /></span>
    </div>
    <Scene />
  </>;
  return <article className={`min-w-0 ${wide ? 'md:col-span-2' : ''}`}>
    {solution.route ? <Link className={classes} to={solution.route} aria-labelledby={id} aria-description={solution.tags}>{content}</Link>
      : <a className={classes} href="#workflow-showcase" aria-labelledby={id} aria-description={solution.tags}>{content}</a>}
  </article>;
}

export default function SolutionsBento() {
  return <div className="grid gap-4 md:grid-cols-2 xl:auto-rows-fr xl:grid-cols-4">
    {cards.map(({ title }, i) => <SolutionCard key={title} index={i} />)}
  </div>;
}
