import { useRef, useState } from 'react';
import { ArrowRight, Check, CircleUser, Clock3, RotateCcw, Sparkles } from 'lucide-react';
import { button, sheet } from '../home/PremiumHomeVisuals';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { actions, scenarios, steps } from './salesContent';
import { inset, money, product, Trend, Window } from './SalesProductVisuals';

export function SalesDemo() {
  const [scenario,setScenario]=useState<string>(scenarios[0].id);
  const [step,setStep]=useState(0);
  const next=useRef<HTMLButtonElement>(null);
  const restart=useRef<HTMLButtonElement>(null);
  return <div className={`${product} rounded-xl border border-white/25 bg-(--ob-ink)`}>
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/20 p-4 sm:px-6"><strong className="flex items-center gap-2 text-base"><Sparkles size={17} aria-hidden="true"/>AI Sales Workspace</strong><span className="ob-badge">Interactive demo</span></div>
    <Tabs value={scenario} onValueChange={value=>{setScenario(value);setStep(0);}} className="gap-0">
      <TabsList aria-label="Sales demo scenarios" className="h-auto w-full flex-wrap justify-start gap-2 rounded-none bg-transparent p-3 sm:px-6">
        {scenarios.map(s=><TabsTrigger className="ob-tab h-auto min-h-11 flex-none whitespace-normal rounded-full border border-white/30 px-3 data-[state=active]:bg-(--ob-citrus) data-[state=active]:text-(--ob-deep)" key={s.id} value={s.id}>{s.label}</TabsTrigger>)}
      </TabsList>
      {scenarios.map(s=><TabsContent value={s.id} key={s.id} className="rounded-b-xl bg-(--ob-lighter) p-3 text-(--ob-ink) sm:p-6">
        <ol aria-label="Simulation progress" className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {steps.map((label,i)=><li key={label} aria-current={step===i?'step':undefined} className={`flex min-w-0 items-center gap-1.5 rounded-md border border-(--ob-line) px-2 py-2 ${step===i?'bg-(--ob-ink) font-semibold text-white':step>i?'bg-(--ob-sage)':'bg-white'}`}><span aria-hidden="true" className="shrink-0">{step>i?<Check size={14}/>:String(i+1).padStart(2,'0')}</span>{label}</li>)}
        </ol>
        <div className="mt-4 grid items-stretch gap-3 md:grid-cols-2">
          <Window title="Customer conversation" label={s.channel}>
            <div className="space-y-3 p-3 sm:p-4">
              <div className={`${inset} mr-4 p-2.5`}><p className="font-semibold">{s.name}</p><p>{s.inquiry}</p></div>
              {step>=1&&<div className="ml-4 rounded-lg bg-(--ob-sage) p-2.5"><p className="font-semibold">AI sales assistant</p><p>{s.question}</p></div>}
              {step>=2&&<div className={`${inset} mr-4 p-2.5`}><p className="font-semibold">{s.name}</p><p>{s.reply}</p></div>}
            </div>
          </Window>
          <Window title="CRM customer profile" label={step>=2?'Qualified':'Awaiting details'}>
            <div className="p-3 sm:p-4">
              {step<2?<p className={`${inset} flex items-center gap-2 p-3`}><Clock3 size={16} className="shrink-0" aria-hidden="true"/>Waiting for lead information</p>:<>
                <p className="flex items-center gap-2 font-semibold"><CircleUser size={17} aria-hidden="true"/>{s.name} · {s.company}</p>
                <dl className="mt-2 grid grid-cols-2 gap-2">{s.fields.map(([label,value])=><div className={`${inset} p-2`} key={label}><dt className="ob-muted">{label}</dt><dd className="font-semibold">{value}</dd></div>)}</dl>
              </>}
              {step>=3&&<div className="mt-3 rounded-lg bg-(--ob-sage) p-3"><p className="font-semibold">Recommended next action</p><p>{s.recommendation}</p></div>}
              {step===4&&<div className="ob-review mt-3 rounded-lg p-3"><p className="font-semibold">Assigned to {s.owner} · Pending human review</p><p>{s.task}</p></div>}
            </div>
          </Window>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Button ref={next} className={`${button} ob-primary`} disabled={step===4} onClick={()=>{setStep(step+1);if(step===3) restart.current?.focus();}}>{actions[step]??'Simulation complete'}<ArrowRight aria-hidden="true"/></Button>
          <Button ref={restart} variant="outline" className={button} onClick={()=>{setStep(0);requestAnimationFrame(()=>next.current?.focus());}}><RotateCcw aria-hidden="true"/>Restart demo</Button>
          <p role="status" className="sm:ml-auto">Step {step+1} of {steps.length}: {steps[step]}.</p>
        </div>
      </TabsContent>)}
    </Tabs>
  </div>;
}

const inputs = [
  {label:'Sales team size',min:1,max:50,step:1,format:(n:number)=>`${n} ${n===1?'person':'people'}`},
  {label:'Manual work per person / week',min:0,max:40,step:1,format:(n:number)=>`${n} hours`},
  {label:'Hourly employment cost',min:10,max:200,step:5,format:money},
  {label:'Estimated work automated',min:0,max:100,step:5,format:(n:number)=>`${n}%`},
];
export function SalesCalculator() {
  const [values,setValues]=useState([5,10,35,50]);
  const hours=values[0]*values[1]*values[3]/100;
  return <div className={`${product} grid items-stretch gap-4 lg:grid-cols-2`}>
    <div className={`${sheet} grid gap-3 p-4 sm:p-6`}>{inputs.map(({label,min,max,step,format}, i)=><div key={label}>
      <label htmlFor={`sales-roi-${i}`} className="flex flex-wrap items-baseline justify-between gap-1 font-semibold">{label}<span className="rounded-full bg-(--ob-sage) px-2 py-1">{format(values[i])}</span></label>
      <Input type="range" id={`sales-roi-${i}`} min={min} max={max} step={step} value={values[i]} aria-valuetext={format(values[i])} onChange={e=>{const v=e.currentTarget.valueAsNumber;setValues(prev=>prev.map((n,j)=>i===j?v:n));}} className="h-11 cursor-pointer border-0 bg-transparent px-0 accent-(--ob-accent) shadow-none focus-visible:ring-(--ob-accent)"/>
    </div>)}</div>
    <div className="grid content-center rounded-xl bg-(--ob-ink) p-5 text-white sm:p-7">
      <p className="mb-4 font-semibold">Estimated productivity value</p>
      <dl aria-live="polite" className="grid gap-5"><div className="border-b border-white/25 pb-4"><dt>Weekly hours recovered</dt><dd className="mt-1 font-(family-name:--ob-serif) text-4xl text-(--ob-citrus)">{new Intl.NumberFormat('en-US',{maximumFractionDigits:2}).format(hours)} hrs</dd></div><div><dt>Annual productivity value</dt><dd className="mt-1 break-words font-(family-name:--ob-serif) text-4xl text-(--ob-citrus)">{money(hours*values[2]*52)}</dd></div></dl>
      <p className="mt-5 text-(--ob-sage)">Illustrative USD estimate over 52 weeks. Excludes implementation and operating costs. Recovered time is not necessarily cash savings.</p>
    </div>
  </div>;
}

const funnel = [['Incoming inquiries',1000],['Engaged prospects',650],['Qualified leads',320],['Sales meetings',160],['Customers',48]] as const;
const leadSources = [['Website',520],['WhatsApp',300],['Email & forms',180]] as const;
export function SalesAnalytics() {
  const metrics = [['Qualification rate',`${funnel[2][1]/funnel[0][1]*100}%`],['Meetings booked',funnel[3][1]],['Conversion rate',`${funnel[4][1]/funnel[0][1]*100}%`]];
  return <div className={`${sheet} ${product} p-3 sm:p-6`}>
    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-(--ob-line) pb-4"><strong className="text-lg">Sales performance</strong><span className="ob-badge">Illustrative monthly snapshot</span></div>
    <dl className="my-4 grid gap-2 min-[440px]:grid-cols-3">{metrics.map(([label,n])=><div className={`${inset} p-3`} key={label}><dt>{label}</dt><dd className="text-2xl font-semibold">{n}</dd></div>)}</dl>
    <div className="grid gap-3 md:grid-cols-2">
      <Window title="From inquiries to customers"><div className="space-y-3 p-3 sm:p-4">{funnel.map(([label,n])=><div key={label}><p className="mb-1 flex justify-between gap-1"><span>{label}</span><strong>{n.toLocaleString('en-US')}</strong></p><div aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-(--ob-lighter)"><div className="h-full rounded-full bg-(--ob-accent)" style={{width:`${n/funnel[0][1]*100}%`}}/></div></div>)}</div></Window>
      <Window title="Revenue & forecast"><div className="p-3 sm:p-4"><p className="mb-1 font-semibold">$22,000 booked in April</p><Trend large/><p className="mt-2 text-sm">Solid: booked revenue · Dashed: forecast ($28,000 in May)</p></div></Window>
      <Window title="Incoming lead sources"><div className="space-y-2 p-3">{leadSources.map(([label,n])=><div key={label}><p className="flex justify-between gap-1"><span>{label}</span><strong>{n} · {n/funnel[0][1]*100}%</strong></p><div aria-hidden="true" className="mt-1 h-2 rounded-full bg-(--ob-lighter)"><div className="h-full rounded-full bg-(--ob-accent)" style={{width:`${n/funnel[0][1]*100}%`}}/></div></div>)}</div></Window>
      <Window title="Sales productivity"><div className="p-3"><p className="font-semibold">Median first reply · 8 min</p><p className="ob-muted mt-1">Sample activity by type</p><dl className="mt-2 space-y-2">{[['Follow-ups prepared',72],['Calls logged',38],['Tasks reviewed',26]].map(([label,n])=><div key={label} className="flex items-center justify-between gap-2 border-b border-(--ob-line) pb-1"><dt>{label}</dt><dd className="font-semibold">{n}</dd></div>)}</dl></div></Window>
    </div>
  </div>;
}
