import { useState } from 'react';
import { ArrowRight, CalendarDays, Check, ImageOff, MapPin, MessageCircle, ShieldCheck, Sparkles } from 'lucide-react';
import { asset, button, Photo, PreviewFrame } from '../home/PremiumHomeVisuals';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { plans, type Place } from './travelEditorialContent';

export const travelImage=(name:string)=>`travel-editorial/${name}.webp`;
const number=new Intl.NumberFormat('en-US',{maximumFractionDigits:1});
const money=new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0});
const control=`${button} rounded-sm`;
const range='h-11 cursor-pointer border-0 bg-transparent px-0 shadow-none accent-(--ob-accent) focus-visible:ring-(--ob-accent)';

export function TravelHeroPhoto(){
  const [failed,setFailed]=useState(false);
  const alt='Illustrative stone coastal resort terraces overlooking turquoise water at sunset';
  return failed?<div role="img" aria-label={`${alt}. Image unavailable.`} className="grid min-h-72 place-items-center bg-(--ob-sage) text-sm text-(--ob-ink)"><span><ImageOff className="mx-auto mb-2" aria-hidden="true"/>Image unavailable</span></div>:
    <img src={asset(travelImage('hero'))} srcSet={`${asset(travelImage('hero-small'))} 640w, ${asset(travelImage('hero'))} 1280w`} sizes="(min-width: 1024px) 54vw, 100vw" alt={alt} width={1280} height={960} fetchPriority="high" className="absolute inset-0 size-full object-cover" onError={()=>setFailed(true)}/>;
}

function Options<T extends string|number>({items,value,onChange,label}:{items:readonly T[];value:T;label:string;onChange:(value:T)=>void}){
  return <fieldset className="min-w-0"><legend className="mb-2 text-sm font-semibold">{label}</legend><div className="flex flex-wrap gap-1.5">{items.map(item=><Button key={item} type="button" variant="outline" className={`${control} ${value===item?'bg-(--ob-ink) text-white hover:bg-(--ob-accent) hover:text-white':''}`} aria-pressed={value===item} onClick={()=>onChange(item)}>{typeof item==='number'?`${item} days`:item}</Button>)}</div></fieldset>;
}

function RouteMap({days,picked,onPick}:{days:readonly Place[];picked:number;onPick:(i:number)=>void}){
  const stops = [[30,30],[55,26],[81,36],[67,59],[81,82],[51,83],[22,72]].slice(0,days.length);
  return <div className="relative isolate aspect-[5/4] overflow-hidden rounded border border-(--ob-line) bg-(--ob-sage)" role="group" aria-label="Schematic itinerary map with selectable days">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
      <path d="M0 0H100V100H78L75 84L57 79 48 91 33 94 32 81 38 69 22 58 32 50 24 39 31 28 17 22 16 0Z" fill="var(--ob-warm)"/>
      <path d="M30 12L55 38 75 55 83 87M56 0L60 22 80 35 100 37M25 25L54 30 74 24 93 15M37 62L62 54 91 62M71 12L70 41 59 65 79 95" fill="none" stroke="var(--ob-line)" strokeWidth="1.7"/>
      <polyline points={stops.map(point=>point.join(',')).join(' ')} stroke="var(--ob-accent)" fill="none" strokeWidth="1" strokeDasharray="2 1.6"/>
    </svg>
    <span className="absolute top-2 left-2 rounded bg-white px-2 py-1 text-xs font-semibold">Route concept</span>
    {days.map((d,i)=><Button key={`${d.name}-${i}`} type="button" variant="outline" aria-label={`Day ${i+1}: ${d.name}`} aria-pressed={picked===i} className={`absolute z-10 size-11 -translate-1/2 rounded-full border-2 border-white p-0 text-sm font-semibold shadow-sm ${picked===i?'z-20 bg-(--ob-ink) text-white hover:bg-(--ob-accent) hover:text-white':'bg-white text-(--ob-ink)'}`} style={{left:`${stops[i][0]}%`,top:`${stops[i][1]}%`}} onClick={()=>onPick(i)}>{i+1}</Button>)}
  </div>;
}

export function TravelPlanner(){
  const [style,setStyle]=useState<string>('Culture');
  const [duration,setDuration]=useState<number>(3);
  const [budget,setBudget]=useState(750);
  const [picked,setPicked]=useState(0);
  const plan=plans.find(p=>p.title===style)??plans[0];
  const days=plan.days.slice(0,duration);
  const day=days[picked]??days[0];
  const nightCost=plan.nightly*(duration-1), activities=days.reduce((sum,x)=>sum+x.cost,0);
  const amount=nightCost+activities, over=amount>budget;
  return <PreviewFrame title="AMO AI Travel Planner" label="Interactive concept">
    <div className="grid items-stretch gap-4 lg:grid-cols-[.85fr_1.3fr]">
      <div className="grid content-start gap-4 rounded border border-(--ob-line) bg-(--ob-warm) p-3 sm:p-5">
        <Options label="Travel style" items={plans.map(x=>x.title)} value={style} onChange={v=>{setStyle(v);setPicked(0);}}/>
        <Options label="Trip duration" items={[3,5,7]} value={duration} onChange={v=>{setDuration(v);setPicked(0);}}/>
        <div><div className="flex flex-wrap justify-between gap-1 text-sm font-semibold"><label htmlFor="travel-planner-budget">Trip budget per person</label><span>{money.format(budget)}</span></div><Input className={range} id="travel-planner-budget" type="range" min="250" max="3000" step="50" value={budget} aria-valuetext={`${money.format(budget)} USD`} onChange={e=>setBudget(Number(e.target.value))}/></div>
        <div className="min-w-0 rounded border border-(--ob-line) bg-white p-3 text-sm"><p className="font-semibold">Sample request</p><p className="mt-1">Plan a {duration}-day {style.toLowerCase()} trip to Cartagena for {money.format(budget)} per person.</p><p className="mt-3 border-t border-(--ob-line) pt-3" role="status"><strong>Sample plan: {money.format(amount)}.</strong> {over?`That’s ${money.format(amount-budget)} over budget. Try a shorter trip, a different style or a higher budget.`:`That leaves ${money.format(budget-amount)} in your sample budget.`}</p></div>
        <dl className="grid grid-cols-2 gap-2 text-sm"><div><dt className="text-(--ob-muted)">Stay · {duration-1} nights</dt><dd className="font-semibold">{money.format(nightCost)}</dd></div><div><dt className="text-(--ob-muted)">Activities</dt><dd className="font-semibold">{money.format(activities)}</dd></div></dl>
      </div>
      <div className="min-w-0">
        <figure className="relative overflow-hidden rounded">
          <Photo path={travelImage('cartagena-real')} alt="Red tile roofs and the cathedral of Cartagena’s historic center overlooking the Caribbean Sea" className="aspect-[2.2/1]"/>
          <figcaption className="absolute right-2 bottom-2 rounded-sm bg-(--ob-deep) px-2.5 py-1.5 text-sm font-semibold text-white">Cartagena, Colombia</figcaption>
        </figure>
        <p className="mt-1 text-sm text-(--ob-muted)"><a className="ob-text-link inline-flex min-h-11 items-center" href="https://commons.wikimedia.org/wiki/File:Centro_historico_de_Cartagena.jpg">Felipe Ortega Grijalba</a> · <a className="ob-text-link inline-flex min-h-11 items-center" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Resized and cropped for display</p>
        <h3 className="ob-subheading mb-3">Your {duration}-day Cartagena experience</h3>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Itinerary day">{days.map((x,i)=><Button key={x.name+i} type="button" variant="outline" className={`${control} ${picked===i?'bg-(--ob-ink) text-white hover:bg-(--ob-accent) hover:text-white':''}`} aria-pressed={picked===i} onClick={()=>setPicked(i)}>Day {i+1}</Button>)}</div>
        <div className="mt-3 grid min-w-0 gap-3 sm:grid-cols-2">
          <RouteMap days={days} picked={picked} onPick={setPicked}/>
          <article className="min-w-0 overflow-hidden rounded border border-(--ob-line)" aria-live="polite"><Photo key={day.image} path={travelImage(day.image)} className="aspect-[2/1]" alt={`Illustrative scene for ${day.name.toLowerCase()}`}/><div className="p-3 text-sm"><p className="font-semibold">Day {picked+1} — {day.name}</p><p className="mt-1 text-(--ob-muted)">{day.detail}</p></div></article>
        </div>
        <p className="mt-3 flex items-start gap-2 rounded border border-(--ob-line) bg-(--ob-warm) p-3 text-sm"><MapPin size={17} className="shrink-0" aria-hidden="true"/><span><strong>Suggested stay:</strong> {plan.stay}. No hotel or room availability is checked.</span></p>
      </div>
    </div>
    <p className="mt-4 text-sm text-(--ob-muted)">Prewritten plans and hypothetical per-person USD estimates for stays and activities only. No live AI, prices, turn-by-turn map or reservations.</p>
  </PreviewFrame>;
}

const conciergeCopy = {
  en:{guest:'We arrive tomorrow. Can you help with airport pickup and suggest something special for our anniversary?',response:'Of course. I can prepare a transfer request and share two ideas for your anniversary. The hotel team would confirm availability.',choices:['Private sunset dinner','Couples spa retreat'],request:'Prepare guest request',staff:'Hand off to staff',start:'Choose an experience to include in the sample request.',draft:'Sample request prepared. Awaiting availability confirmation:',handoff:'Sample handoff noted for the hotel team:',select:'No experience selected',language:'English'},
  es:{guest:'Llegamos mañana. ¿Nos ayudan con el traslado desde el aeropuerto y con algo especial para nuestro aniversario?',response:'Claro. Puedo preparar la solicitud de traslado y sugerir dos experiencias. El equipo del hotel confirmaría la disponibilidad.',choices:['Cena privada al atardecer','Experiencia de spa en pareja'],request:'Preparar solicitud',staff:'Derivar al equipo',start:'Elige una experiencia para la solicitud de ejemplo.',draft:'Solicitud de ejemplo preparada. Disponibilidad por confirmar:',handoff:'Derivación de ejemplo al equipo del hotel:',select:'Sin experiencia seleccionada',language:'Español'},
} as const;
export function Concierge(){
  const [lang,setLang]=useState<'en'|'es'>('en');
  const [pick,setPick]=useState<number|null>(null);
  const [status,setStatus]=useState<'draft'|'handoff'|null>(null);
  const t=conciergeCopy[lang];
  return <PreviewFrame title="Hotel AI Concierge" label="Illustrative conversation">
    <div lang={lang}>
      <div className="mb-3 flex flex-wrap gap-2" role="group" aria-label="Conversation language">{(['en','es'] as const).map(l=><Button key={l} variant="outline" className={`${control} ${l===lang?'bg-(--ob-sage)':''}`} aria-pressed={l===lang} onClick={()=>setLang(l)}>{conciergeCopy[l].language}</Button>)}</div>
      <p className="mb-2 ml-auto max-w-[90%] rounded-lg bg-(--ob-sage) p-3 text-sm">{t.guest}</p>
      <p className="mb-3 mr-auto flex max-w-[94%] items-start gap-2 rounded-lg border border-(--ob-line) bg-(--ob-warm) p-3 text-sm"><MessageCircle className="mt-0.5 shrink-0" size={15} aria-hidden="true"/>{t.response}</p>
      <div className="grid grid-cols-2 gap-2">{t.choices.map((choice,i)=><div className="min-w-0 overflow-hidden rounded border border-(--ob-line)" key={i}><Photo path={travelImage(i===0?'dinner':'spa')} alt="" className="aspect-[16/10]"/><Button onClick={()=>{setPick(i);setStatus(null);}} aria-pressed={pick===i} variant="outline" className={`${control} h-auto min-h-11 w-full border-0 ${pick===i?'bg-(--ob-sage)':''}`}>{choice}</Button></div>)}</div>
      <div className="mt-3 flex flex-wrap gap-2"><Button onClick={()=>setStatus('draft')} disabled={pick===null} className={`${control} ob-primary`}>{t.request}<ArrowRight size={15} aria-hidden="true"/></Button><Button onClick={()=>setStatus('handoff')} variant="outline" className={control}>{t.staff}</Button></div>
      <p role="status" className="mt-3 rounded border border-(--ob-line) bg-(--ob-warm) p-3 text-sm">{status?`${t[status]} ${pick===null?t.select:t.choices[pick]}.`:t.start}</p>
    </div>
    <p className="mt-3 text-sm text-(--ob-muted)">Local demo only. No requests are sent and no transport, table or treatment is booked.</p>
  </PreviewFrame>;
}

const bookingDemo = [
  ['Enquiry','Guest asks for a room for two this weekend.','The demo captures dates and party size.'],
  ['Room options','The assistant shows a fictional courtyard suite.','In a live system, rates and availability must come from the booking engine.'],
  ['Checkout handoff','The guest selects the sample suite.','A live guest would continue to the hotel’s secure checkout. No link, payment or confirmation is generated in this demo.'],
] as const;
export function BookingDemo(){
  const [step,setStep]=useState(0);
  return <PreviewFrame title="WhatsApp booking walkthrough" label="Local demo">
    <div className="grid items-center gap-4 sm:grid-cols-[.7fr_1fr]"><Photo path={travelImage('suite')} alt="Illustrative hotel suite with cream bedding and wooden shutters" className="aspect-[5/3] rounded"/><div className="min-w-0" aria-live="polite"><p className="ob-kicker">Step {step+1} / {bookingDemo.length}</p><p className="mt-2 text-base font-semibold">{bookingDemo[step][0]}</p><p className="mt-1 text-sm">{bookingDemo[step][1]}</p><p className="mt-2 text-sm text-(--ob-muted)">{bookingDemo[step][2]}</p></div></div>
    <div className="mt-3 flex flex-wrap gap-2"><Button className={`${control} ob-primary`} onClick={()=>setStep(i=>i+1)} disabled={step===bookingDemo.length-1}>Next step <ArrowRight size={15} aria-hidden="true"/></Button><Button className={control} variant="outline" onClick={()=>setStep(0)}>Restart walkthrough</Button></div>
  </PreviewFrame>;
}

const performance=[
  {id:'coastal',label:'Coastal resort',revenue:[84,92,105,113,124,133,143],occupancy:'78%',adr:'$185',grade:'4.6 / 5',channels:[42,30,18,10],recommendations:['Review room pricing for upcoming high-demand dates.','Consider a targeted offer for low-occupancy weekdays.','Offer transfers to eligible arriving guests.']},
  {id:'city',label:'City boutique hotel',revenue:[62,67,79,74,88,95,91],occupancy:'71%',adr:'$142',grade:'4.4 / 5',channels:[36,39,15,10],recommendations:['Review gaps in Saturday-night availability.','Check recurring feedback on arrival instructions.','Test a weekday package for guests who opted in.']},
] as const;
const channels=['Direct website','Online travel agencies','WhatsApp','Other channels'];
const chartColors=['var(--ob-ink)','var(--ob-accent)','var(--travel-sand)','var(--ob-sage)'];
const months=['Jul','Aug','Sep','Oct','Nov','Dec','Jan'];
const coordinates=(v:number,i:number)=>`${53+i*48},${131-(v-50)*1.1}`;
export function TravelDashboard(){
  return <PreviewFrame title="Hospitality performance" label="Illustrative data">
    <Tabs defaultValue="coastal">
      <TabsList aria-label="Sample property" className="flex h-auto w-full flex-wrap gap-1 bg-(--ob-warm) p-1 sm:w-fit">{performance.map(p=><TabsTrigger key={p.id} value={p.id} className="min-h-11 whitespace-normal text-sm data-[state=active]:bg-(--ob-ink) data-[state=active]:text-white">{p.label}</TabsTrigger>)}</TabsList>
      {performance.map(p=><TabsContent key={p.id} value={p.id} className="min-w-0"><dl className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">{[['Monthly revenue',`$${p.revenue[4]}k`],['Occupancy',p.occupancy],['Direct website',`${p.channels[0]}%`],['Avg. daily room rate',p.adr],['Guest satisfaction',p.grade]].map(([k,v])=><div key={k} className="min-w-0 rounded border border-(--ob-line) bg-(--ob-warm) p-3"><dt className="text-sm text-(--ob-muted)">{k}</dt><dd className="mt-1 text-xl font-semibold">{v}</dd></div>)}</dl>
      <div className="mt-3 grid min-w-0 gap-3 lg:grid-cols-[1.1fr_1fr]">
        <figure className="min-w-0 rounded border border-(--ob-line) p-3 sm:p-4"><figcaption className="font-semibold">Revenue and demand forecast</figcaption>
          <p className="mt-2 text-sm text-(--ob-muted)">Solid: revenue · Dashed: forecast</p>
          <svg viewBox="0 0 354 153" className="mt-2 w-full" role="img" aria-label={p.revenue.map((v,i)=>`${months[i]}: $${v}k ${i>4?'forecast':'revenue'}`).join(', ')}>
            {[50,75,100,125,150].map(v=><g key={v}><text x="1" y={135-(v-50)*1.1} fontSize="12" fill="var(--ob-muted)">${v}k</text><path d={`M42 ${131-(v-50)*1.1}H350`} stroke="var(--ob-line)"/></g>)}
            <polyline points={p.revenue.slice(0,5).map(coordinates).join(' ')} fill="none" stroke="var(--ob-accent)" strokeWidth="3"/>
            <polyline points={p.revenue.slice(4).map((v,i)=>coordinates(v,i+4)).join(' ')} fill="none" stroke="var(--ob-accent)" strokeWidth="3" strokeDasharray="5 4"/>
            {months.map((m,i)=><text key={m} x={53+i*48} y="149" textAnchor="middle" fontSize="12" fill="var(--ob-muted)">{m}</text>)}
          </svg>
        </figure>
        <figure className="rounded border border-(--ob-line) p-3 sm:p-4"><figcaption className="font-semibold">Booking channels</figcaption><div className="mt-3 flex flex-wrap items-center gap-3 sm:gap-5">
          <svg className="size-24 shrink-0 sm:size-28" viewBox="0 0 42 42" aria-hidden="true">{p.channels.map((v,i)=><circle key={channels[i]} cx="21" cy="21" r="15.9155" stroke={chartColors[i]} strokeWidth="6" fill="none" strokeDasharray={`${v} ${100-v}`} strokeDashoffset={25-p.channels.slice(0,i).reduce((sum,x)=>sum+x,0)}/>)}</svg>
          <dl className="min-w-0 flex-1 space-y-1.5 text-sm">{channels.map((name,i)=><div key={name} className="flex justify-between gap-2"><dt className="flex items-center gap-1.5"><span className="size-2.5 shrink-0 rounded-full border border-(--ob-line)" style={{background:chartColors[i]}} aria-hidden="true"/>{name}</dt><dd className="font-semibold">{p.channels[i]}%</dd></div>)}</dl></div>
        </figure>
      </div>
      <div className="mt-3 rounded border border-(--ob-line) bg-(--ob-warm) p-3 sm:p-4"><p className="flex items-center gap-2 font-semibold"><Sparkles size={16} aria-hidden="true"/>Sample recommendations</p><ul className="mt-2 grid gap-2 text-sm sm:grid-cols-3">{p.recommendations.map(r=><li key={r} className="flex items-start gap-1.5"><Check className="mt-0.5 shrink-0" size={15} aria-hidden="true"/>{r}</li>)}</ul></div>
      </TabsContent>)}
    </Tabs>
  </PreviewFrame>;
}

const assumptions=[['Monthly guest inquiries',0,3000,25],['Assumed additional booking conversion',0,30,.5],['Average booking value',0,1500,25]] as const;
export function BookingCalculator(){
  const [values,setValues]=useState([500,5,250]);
  const display=[number.format(values[0]),`${number.format(values[1])} pp`,money.format(values[2])];
  const bookings=values[0]*values[1]/100;
  return <div className="grid gap-4 lg:grid-cols-2">
    <div className="grid gap-2 rounded-lg border border-(--ob-line) bg-white p-4 sm:p-6">{assumptions.map(([label,min,max,step],i)=><div key={label}><div className="flex flex-wrap justify-between gap-2 text-sm font-semibold"><label htmlFor={`travel-calc-${i}`}>{label}</label><span>{display[i]}</span></div><Input type="range" id={`travel-calc-${i}`} className={range} min={min} max={max} step={step} aria-valuetext={i===1?`${values[1]} percentage points`:display[i]} value={values[i]} onChange={e=>{const n=Number(e.target.value);setValues(p=>p.map((x,j)=>j===i?n:x));}}/></div>)}</div>
    <div className="rounded-lg bg-(--ob-ink) p-4 text-white sm:p-6"><dl className="grid grid-cols-2 gap-4" aria-live="polite"><div><dt className="text-sm text-(--ob-sage)">Additional monthly bookings</dt><dd className="ob-story-title mt-2">{number.format(bookings)}</dd></div><div><dt className="text-sm text-(--ob-sage)">Potential annual gross booking revenue</dt><dd className="ob-story-title mt-2 break-words">{money.format(bookings*values[2]*12)}</dd></div></dl><p className="mt-4 flex items-start gap-2 border-t border-white/30 pt-3 text-sm text-(--ob-sage)"><ShieldCheck size={18} className="mt-0.5 shrink-0" aria-hidden="true"/>Hypothetical USD estimate using 12 months of consistent demand and enough availability. Excludes costs, cancellations and implementation. Not guaranteed revenue or ROI.</p></div>
  </div>;
}
