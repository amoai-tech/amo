import { useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUpRight, BarChart3, Bot, CalendarDays, Check, CircleDot, Database, Globe2, ImageOff, Mail, MapPin, MessageCircle, Search, ShieldCheck, Sun, Users } from 'lucide-react';
import { solutions } from './editorialData';

export const wrap = 'mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-10';
export const section = 'py-16 sm:py-22 lg:py-26';
export const headline = "font-['Playfair_Display',Georgia,serif] text-[clamp(2.25rem,4.4vw,3.25rem)] leading-[1.11] tracking-[-0.035em] text-balance";
export const prose = "font-['Lora',Georgia,serif] leading-[1.7]";
export const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amo-emerald';
export const darkFocus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e2c999]';
export const kicker = 'text-sm font-semibold uppercase tracking-[0.16em]';
export const panel = 'rounded-lg border border-[#d6ded5] bg-white';
export const action = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold';

export function SectionHeading({ id, label, title, children, dark = false }: { id?: string; label: string; title: string; children?: ReactNode; dark?: boolean }) {
  return <header className="mb-9 max-w-3xl sm:mb-12">
    <p className={`${kicker} mb-4 flex items-center gap-2 ${dark ? 'text-[#e2c999]' : 'text-[#416154]'}`}><span className="h-px w-6 bg-current" aria-hidden="true" />{label}</p>
    <h2 id={id} className={headline}>{title}</h2>
    {children && <p className={`${prose} mt-4 max-w-2xl text-base sm:text-lg ${dark ? 'text-[#dce5dd]' : 'text-[#45564c]'}`}>{children}</p>}
  </header>;
}

export function Photo({ file, alt, className = '' }: { file: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className={`grid place-content-center bg-[#dce5dd] p-3 text-center text-sm ${className}`} role="img" aria-label={`${alt} (image unavailable)`}><ImageOff className="mx-auto mb-1 size-5" aria-hidden="true" />Image unavailable</div>
    : <img src={`${import.meta.env.BASE_URL}${file}`} alt={alt} loading="lazy" decoding="async" onError={() => setFailed(true)} className={`block w-full object-cover ${className}`} />;
}

export function ProductWindow({ index }: { index: number }) {
  const { tone, window, rows, icon: Icon } = solutions[index];
  return <figure style={{ background: tone }} className="relative isolate grid aspect-[4/3] content-center overflow-hidden px-4 py-5 sm:px-6" aria-label={`${window} concept interface`}>
    <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#33554c30_1px,transparent_1px)] bg-[size:16px_16px]" />
    <div className="mx-auto w-full max-w-[330px] overflow-hidden rounded-lg border border-[#c5d0c7] bg-white text-sm text-[#1e3d36] shadow-[0_12px_30px_-15px_#203d3670]">
      <div className="flex items-center gap-2 border-b border-[#dce5dd] bg-[#fafbf8] px-3 py-2 font-semibold"><Icon className="size-4 shrink-0" aria-hidden="true" />{window}<span className="ml-auto flex shrink-0 gap-1" aria-hidden="true">{[0, 1, 2].map((n) => <span key={n} className="size-1.5 rounded-full bg-[#a9b8ad]" />)}</span></div>
      <div className="grid gap-2 p-3">
        {index === 4 && <div className="flex h-12 items-end gap-2 border-b border-[#dce5dd]" aria-hidden="true">{[42, 60, 53, 77, 65, 94, 86].map((height, i) => <span key={i} className="flex-1 rounded-t bg-[#426e5d]" style={{ height: `${height}%` }} />)}</div>}
        {index === 5 && <div className="relative h-15 overflow-hidden rounded bg-[#e7ede4]" aria-hidden="true"><svg viewBox="0 0 270 70" preserveAspectRatio="none" className="size-full"><path d="M0 20 90 0m-35 70 15-70m78 70 22-70m-170 45 270-23m-22 48L204 0" stroke="white" strokeWidth="6"/><path d="M40 50 93 25 152 40 220 17" fill="none" stroke="#426e5d" strokeWidth="3" strokeDasharray="5 4"/><circle cx="220" cy="17" r="6" fill="#426e5d"/></svg></div>}
        {rows.map((row, i) => <div key={row} className={`flex items-center gap-2 rounded px-2 py-1.5 leading-tight ${index === 2 && i === 0 ? 'ml-5 bg-[#dce5dd]' : i === 2 ? 'bg-[#eaf0e9]' : 'border border-[#e1e7df]'}`}>
          {i === 2 ? <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" /> : index === 1 ? <MapPin className="size-4 shrink-0" aria-hidden="true" /> : <Check className="size-4 shrink-0" aria-hidden="true" />}
          <span>{row}</span>
        </div>)}
      </div>
    </div>
  </figure>;
}

const agents = [
  [Search, 'Research agent', 'Finds relevant information'],
  [Users, 'Sales agent', 'Qualifies opportunities'],
  [MessageCircle, 'Support agent', 'Answers customer questions'],
  [BarChart3, 'Analytics agent', 'Analyzes business performance'],
] as const;
const integrations = [[Users, 'CRM'], [Mail, 'Email'], [MessageCircle, 'WhatsApp'], [CalendarDays, 'Calendar'], [Database, 'Business database']] as const;

export function Workforce() {
  return <section className={`${section} bg-amo-forest text-amo-ivory`} aria-labelledby="workforce">
    <div className={wrap}>
      <SectionHeading id="workforce" label="The digital workforce" title="Meet your new digital workforce." dark>Specialized agents share the work. Your team stays in control of important decisions.</SectionHeading>
      <div className="rounded-lg border border-amo-sage/45 bg-amo-emerald p-4 text-center sm:p-8">
        <div className="mx-auto max-w-sm rounded-md border border-amo-champagne bg-amo-ivory p-4 text-amo-forest"><Bot className="mx-auto mb-2 size-6 text-amo-emerald" aria-hidden="true" /><h3 className="font-semibold">AI Business Coordinator</h3><p className="mt-1 text-sm">Understands requests and coordinates tasks</p></div>
        <ArrowDown className="mx-auto my-2 size-5 text-[#e2c999]" aria-hidden="true" />
        <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
          {agents.map(([Icon, title, text]) => <li key={title} className="rounded-md bg-white p-3 text-[#1e3d36] sm:p-4"><Icon className="mx-auto mb-2 size-5" aria-hidden="true" /><p className="font-semibold">{title}</p><p className="mt-1 text-sm leading-snug">{text}</p></li>)}
        </ul>
        <ArrowDown className="mx-auto my-2 size-5 text-[#e2c999]" aria-hidden="true" />
        <p className="mx-auto flex max-w-sm items-center justify-center gap-2 rounded-md bg-amo-olive px-3 py-3 text-sm font-semibold text-amo-charcoal"><ShieldCheck className="size-5 shrink-0" aria-hidden="true" />Human review & approval</p>
        <ArrowDown className="mx-auto my-2 size-5 text-[#e2c999]" aria-hidden="true" />
        <ul className="flex flex-wrap justify-center gap-2">{integrations.map(([Icon, title]) => <li key={title} className="flex items-center gap-2 rounded-md border border-[#82998e] px-3 py-2 text-sm"><Icon className="size-4" aria-hidden="true" />{title}</li>)}</ul>
      </div>
      <p className={`${prose} mt-5 max-w-4xl text-[#dce5dd]`}><strong className="text-white">Example:</strong> An inquiry comes in for a new website. One agent researches the company, another qualifies the lead, and the team approves the draft proposal before it is sent.</p>
    </div>
  </section>;
}

const months = [
  ['Jul', 1100, 420], ['Aug', 1000, 570], ['Sep', 910, 710], ['Oct', 820, 890], ['Nov', 710, 1006], ['Dec', 620, 1248],
] as const;
const metrics = [
  ['Tasks automated', months[5][2].toLocaleString('en-US'), `↑ ${Math.round((months[5][2] / months[4][2] - 1) * 100)}% month over month`],
  ['Employee hours freed', '186h', '↑ 18% month over month'],
  ['Qualified leads', '342', '↑ 12% month over month'],
  ['Routine inquiries resolved', '78%', '↑ 6 percentage points'],
] as const;

const manualSwatch = 'border border-amo-royal-blue/70 bg-amo-powder';
const automatedSwatch = 'bg-amo-violet';

export function Dashboard() {
  return <section className={`${section} bg-amo-ivory`} aria-labelledby="measure">
    <div className={wrap}>
      <SectionHeading id="measure" label="Business performance" title="Intelligence you can measure.">Track where automation is helping, what still needs attention and where to improve next.</SectionHeading>
      <div className={`${panel} p-4 sm:p-7 lg:p-8`}>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-amo-sage pb-4"><h3 className="text-lg font-semibold">AI Business Performance</h3><span className="rounded-full bg-amo-lavender px-3 py-1 text-sm font-medium text-amo-violet">Illustrative monthly report</span></div>
        <dl className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">{metrics.map(([name, value, change]) => <div key={name} className="grid content-start gap-1 rounded-md border border-[#dce5dd] bg-[#fafbf8] p-3 sm:p-4"><dt className="text-sm font-medium">{name}</dt><dd className="text-3xl font-semibold tabular-nums sm:text-4xl">{value}</dd><dd className="text-sm text-[#416154]">{change}</dd></div>)}</dl>
        <div className="mt-5 grid gap-4 lg:grid-cols-[1.65fr_1fr]">
          <figure className="min-w-0 rounded-md border border-[#dce5dd] p-3 sm:p-5">
            <figcaption className="font-semibold">Manual work vs. automated tasks</figcaption>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm"><span className="flex items-center gap-2"><i className={`size-3 rounded-sm ${manualSwatch}`} />Manual tasks</span><span className="flex items-center gap-2"><i className={`size-3 rounded-sm ${automatedSwatch}`} />Automated tasks</span></div>
            <div className="mt-5 grid grid-cols-[2.15rem_1fr] gap-x-2" aria-hidden="true">
              <div className="relative h-40 text-right text-xs tabular-nums text-[#45564c] sm:h-52">{['1.4K', '1.05K', '700', '350', '0'].map((label, i) => <span key={label} className="absolute right-0 -translate-y-1/2" style={{ top: `${i * 25}%` }}>{label}</span>)}</div>
              <div className="relative grid h-40 grid-cols-6 gap-1 sm:h-52 sm:gap-3">
                {[0, 25, 50, 75, 100].map((y) => <span key={y} className="absolute inset-x-0 border-t border-[#dce5dd]" style={{ top: `${y}%` }} />)}
                {months.map(([month, manual, automated]) => <div key={month} className="relative flex items-end justify-center gap-0.5 sm:gap-1"><span className={`w-2.5 rounded-t-sm ${manualSwatch} sm:w-4`} style={{ height: `${manual / 14}%` }} /><span className={`w-2.5 rounded-t-sm ${automatedSwatch} sm:w-4`} style={{ height: `${automated / 14}%` }} /></div>)}
              </div>
              <div className="col-start-2 mt-2 grid grid-cols-6 gap-1 text-center text-xs">{months.map(([month]) => <span key={month}>{month}</span>)}</div>
            </div>
            <details className="mt-3 text-sm"><summary className={`${focus} flex min-h-11 cursor-pointer list-item content-center font-semibold`}>View chart data</summary><table className="w-full text-left tabular-nums"><thead><tr><th scope="col">Month</th><th scope="col">Manual</th><th scope="col">Automated</th></tr></thead><tbody>{months.map(([m,a,b]) => <tr key={m} className="border-t border-[#dce5dd]"><th scope="row" className="py-1 font-medium">{m}</th><td>{a}</td><td>{b}</td></tr>)}</tbody></table></details>
          </figure>
          <aside className="rounded-md bg-amo-lavender/65 p-4 sm:p-5"><h4 className="font-semibold text-amo-violet">Workflow completion status</h4>
            <ul className="mt-2 space-y-2 text-sm">{[['Sales follow-ups', 'Completed'], ['Invoice processing', 'In review'], ['Support knowledge base', 'In progress']].map(([name, state]) => <li key={name} className="flex flex-wrap justify-between gap-x-3 border-b border-[#c9d6cc] pb-2"><span>{name}</span><strong>{state}</strong></li>)}</ul>
            <h4 className="mt-5 font-semibold text-amo-violet">AI recommendations</h4><ul className="mt-2 space-y-2 text-sm">{['Prioritize follow-ups with qualified sales leads.', 'Automate repetitive invoice-processing tasks.', 'Expand the support knowledge base.'].map((x) => <li key={x} className="flex gap-2"><CircleDot className="mt-0.5 size-4 shrink-0 text-amo-violet" aria-hidden="true" />{x}</li>)}</ul>
          </aside>
        </div>
        <p className="mt-4 text-sm text-[#45564c]">All figures are simulated demonstration data, not AMO AI client results.</p>
      </div>
      <aside className="mt-7 grid gap-6 rounded-lg border border-amo-royal-blue/20 bg-amo-powder p-5 sm:p-7 lg:grid-cols-2">
        <div><p className={`${kicker} text-amo-royal-blue`}>Independent research</p><h3 className="mt-2 font-['Playfair_Display',Georgia,serif] text-2xl">How businesses are adopting AI agents</h3><p className={`${prose} mt-2 text-[#45564c]`}>Share of survey respondents reporting adoption of agentic AI anywhere in their organization.</p>
        <a className={`${focus} mt-2 inline-flex min-h-11 items-center gap-1 text-sm font-semibold underline underline-offset-4`} href="https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai">McKinsey State of AI, 2025 <ArrowUpRight className="size-4" aria-hidden="true" /></a></div>
        <dl className="grid content-center gap-4">{[['Scaling at least one agentic AI system', 23], ['Experimenting with agents', 39]].map(([label, value]) => <div key={label}><div className="mb-1 flex items-end justify-between gap-2 text-sm"><dt>{label}</dt><dd className="font-semibold">{value}%</dd></div><div className="h-2 rounded-full bg-amo-royal-blue/15" aria-hidden="true"><div className="h-2 rounded-full bg-amo-royal-blue" style={{ width: `${value}%` }} /></div></div>)}</dl>
      </aside>
    </div>
  </section>;
}

export function DiscoveryConcept() {
  return <figure className="rounded-lg border border-amo-terracotta/25 bg-amo-caramel/25 p-4 sm:p-7">
    <div className="overflow-hidden rounded-md border border-[#cbd7ca] bg-white text-sm">
      <div className="flex items-center gap-2 border-b border-[#dce5dd] px-4 py-3 font-semibold"><Sun className="size-4" aria-hidden="true" />AMO AI <span className="ml-auto text-[#45564c]">Business context</span></div>
      <div className="grid gap-3 p-4 sm:grid-cols-[0.8fr_1.6fr]">
        <ul className="grid content-start gap-2 text-[#45564c]">{['Business context', 'Diagnostics', 'Recommendations', 'Strategy brief'].map((step, i) => <li key={step} className={i === 0 ? 'rounded bg-[#eaf0e9] p-2 font-semibold text-[#1e3d36]' : 'p-2'}>{i + 1}. {step}</li>)}</ul>
        <div className="rounded bg-[#f4f3ee] p-4"><p className="font-['Playfair_Display',Georgia,serif] text-xl">Tell us about your business</p>{['Company name', 'Project description', 'Website URL'].map(label => <div key={label} className="mt-2 rounded border border-[#d5ded2] bg-white px-2 py-1.5">{label}</div>)}</div>
      </div>
    </div>
    <figcaption className="mt-3 flex items-center gap-2 text-sm"><Globe2 className="size-4" aria-hidden="true" /> Interface illustration based on the existing wizard</figcaption>
  </figure>;
}
