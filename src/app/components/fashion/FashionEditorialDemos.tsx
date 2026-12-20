import { useState } from 'react';
import { ArrowDown, ArrowRight, Check, CircleAlert, ImageOff, MessageCircle, Sparkles } from 'lucide-react';
import { asset, Photo, sheet } from '../home/PremiumHomeVisuals';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { campaigns, occasions, styles, looks, products, commerce, type Occasion, type Style } from './fashionEditorialContent';

export const fashionImg = (id: string) => `fashion-editorial/${id}.webp`;
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const rangeStyles = 'h-11 w-full cursor-pointer border-0 bg-transparent px-0 shadow-none accent-(--ob-accent) focus-visible:ring-(--ob-accent)';
const tabStyles = 'min-h-11 min-w-0 flex-auto whitespace-normal px-3 text-center text-sm data-[state=active]:bg-(--ob-ink) data-[state=active]:text-white';

export function HeroPhoto() {
  const [failed, setFailed] = useState(false);
  const alt = 'Model wearing a sculptural ivory coat in a sunlit travertine gallery';
  return failed
    ? <div role="img" aria-label={`${alt}. Image unavailable.`} className="grid size-full min-h-60 place-items-center bg-(--ob-sage) text-(--ob-ink)"><span><ImageOff aria-hidden="true" className="mx-auto mb-2"/>Image unavailable</span></div>
    : <img src={asset(fashionImg('hero'))} srcSet={`${asset(fashionImg('hero-small'))} 640w, ${asset(fashionImg('hero'))} 1024w`} sizes="(min-width: 1024px) 53vw, 100vw" alt={alt} width={1024} height={1280} fetchPriority="high" className="absolute inset-0 size-full object-cover object-[center_57%]" onError={() => setFailed(true)}/>;
}

export function CreativeStudio() {
  const [split, setSplit] = useState(48);
  return <Tabs defaultValue="campaign" className="min-w-0 gap-5">
    <TabsList aria-label="Campaign formats" className="grid h-auto w-full grid-cols-2 gap-1 rounded-none border border-(--ob-line) bg-white p-1 sm:grid-cols-5">
      {campaigns.map(([id, label]) => <TabsTrigger className={tabStyles} key={id} value={id}>{label}</TabsTrigger>)}
    </TabsList>
    {campaigns.map(([id, label, alt]) => <TabsContent className="min-w-0" key={id} value={id}>
      <div className="grid gap-5 lg:grid-cols-[1.45fr_1fr]">
        <figure className="min-w-0 border border-(--ob-line) bg-white p-3 sm:p-4">
          <div className="relative isolate overflow-hidden bg-(--ob-warm)">
            <Photo path={fashionImg(id)} alt={alt} className="aspect-square sm:aspect-[4/3]"/>
            <div className="absolute inset-0" style={{clipPath:`inset(0 ${100-split}% 0 0)`}}><Photo path={fashionImg('original')} alt="Reference view of the oxblood bag against a neutral catalog backdrop" className="aspect-square sm:aspect-[4/3]"/></div>
            <span className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-md" style={{left:`${split}%`}} aria-hidden="true"/>
          </div>
          <figcaption className="mt-3 grid grid-cols-2 gap-3 text-sm font-semibold"><span>01 / Reference</span><span className="text-right">02 / {label}</span></figcaption>
          <label htmlFor={`fashion-compare-${id}`} className="mt-4 block text-sm text-(--ob-muted)">Reveal the reference image</label>
          <Input id={`fashion-compare-${id}`} type="range" min="0" max="100" value={split} aria-valuetext={`${split}% reference, ${100-split}% ${label.toLowerCase()}`} className={rangeStyles} onChange={e => setSplit(Number(e.target.value))}/>
        </figure>
        <div className="grid min-w-0 grid-cols-2 content-start gap-3">
          {campaigns.filter(([other]) => other !== id).map(([other, name, desc]) => <figure key={other} className="border border-(--ob-line) bg-white">
            <Photo path={fashionImg(other)} alt={desc} className="aspect-[4/3]"/>
            <figcaption className="px-3 py-2 text-sm font-medium">{name}</figcaption>
          </figure>)}
          <p className="col-span-2 flex items-start gap-2 border-t border-(--ob-line) pt-4 text-sm text-(--ob-muted)"><Check className="mt-0.5 shrink-0" size={16} aria-hidden="true"/>AI-generated concepts use the same fictional bag design. A creative lead checks product details, styling and usage rights before publishing.</p>
        </div>
      </div>
    </TabsContent>)}
  </Tabs>;
}

function Choices<T extends string | number>({label,name,items,value,onChange}:{label:string;name:string;items:readonly T[];value:T;onChange:(value:T)=>void}) {
  return <fieldset className="min-w-0">
    <legend className="mb-2 text-sm font-semibold">{label}</legend>
    <div className="flex flex-wrap gap-1.5">{items.map(item => <label key={item} className="relative inline-flex min-h-11 cursor-pointer items-stretch">
      <Input type="radio" name={name} checked={item===value} onChange={()=>onChange(item)} className="peer sr-only" />
      <span className="grid place-items-center border border-(--ob-line) bg-white px-3 py-2 text-sm peer-checked:border-(--ob-ink) peer-checked:bg-(--ob-ink) peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-(--ob-accent)">{typeof item==='number'?currency.format(item):item}</span>
    </label>)}</div>
  </fieldset>;
}

export function Stylist() {
  const [occasion,setOccasion] = useState<Occasion>('Evening');
  const [style,setStyle] = useState<Style>('Classic');
  const [budget,setBudget] = useState(300);
  const look = looks[occasion][style];
  let remaining = budget;
  const selection = look.items.filter(id => {
    if(products[id].price>remaining) return false;
    remaining -= products[id].price;
    return true;
  });
  const complete = selection.length===look.items.length;
  return <div className={`${sheet} overflow-hidden rounded-none`}>
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-(--ob-line) bg-(--ob-warm) px-5 py-4 sm:px-7">
      <strong className="flex items-center gap-2 text-base"><Sparkles size={18} aria-hidden="true"/>AMO Personal Stylist</strong>
      <span className="border border-(--ob-line) bg-white px-2.5 py-1 text-xs font-semibold">Interactive concept demo</span>
    </div>
    <div className="grid min-w-0 lg:grid-cols-[1fr_2.05fr]">
      <div className="grid min-w-0 content-start gap-5 border-b border-(--ob-line) p-5 sm:p-7 lg:border-r lg:border-b-0">
        <Choices label="What are you dressing for?" name="fashion-occasion" items={occasions} value={occasion} onChange={setOccasion}/>
        <Choices label="Your style" name="fashion-style" items={styles} value={style} onChange={setStyle}/>
        <Choices label="Your budget" name="fashion-budget" items={[150,300,500]} value={budget} onChange={setBudget}/>
      </div>
      <div className="min-w-0 bg-(--ob-warm) p-5 sm:p-7">
        <p className="mb-3 ml-auto w-fit max-w-full bg-(--ob-sage) px-4 py-3 text-sm">{occasion==='Evening' && style==='Classic' && budget===300 ? 'I need an elegant outfit for a summer wedding under $300.' : `Show me a ${style.toLowerCase()} ${occasion.toLowerCase()} look for ${currency.format(budget)} or less.`}</p>
        <p className="mb-4 flex items-start gap-2 bg-white px-4 py-3 text-sm" aria-live="polite"><MessageCircle size={17} className="mt-0.5 shrink-0" aria-hidden="true"/>{complete ? `I’d suggest ${look.edit}. The full look comes to ${currency.format(budget-remaining)}.` : `Here’s an edit within your budget: ${selection.map(id=>products[id].name.toLowerCase()).join(', ')} for ${currency.format(budget-remaining)}. I’ve left out pieces that won’t fit the budget.`}</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{selection.map(id => {
          const p=products[id];
          return <figure key={id} className="min-w-0 border border-(--ob-line) bg-white">
            <Photo className="aspect-square" path={fashionImg(id)} alt={p.name}/>
            <figcaption className="p-2.5 text-sm sm:p-3"><strong>{p.name}</strong><p className="mt-1">{currency.format(p.price)}</p><p className="mt-1 text-(--ob-muted)">{p.color} · {p.sizes}</p></figcaption>
          </figure>;
        })}</div>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-2 border-t border-(--ob-line) pt-3 text-sm"><span>{complete ? 'Complete look' : 'Budget edit'} · {selection.length} items</span><strong className="text-lg" data-stylist-total>{currency.format(budget-remaining)}</strong></div>
        <p className="mt-2 text-sm text-(--ob-muted)">Sample products, prices and recommendations. No live AI, inventory or checkout.</p>
      </div>
    </div>
  </div>;
}

export function CommerceFlow() {
  return <ol className="grid gap-4 lg:grid-cols-5 lg:gap-0">{commerce.map(([title,desc],i)=><li key={title} className="relative min-w-0 border-l border-(--ob-line) py-1 pl-5 lg:border-t lg:border-l-0 lg:px-5 lg:pt-6">
    <p className="ob-kicker">0{i+1}</p><h3 className="ob-subheading mt-2">{title}</h3><p className="mt-2 max-w-60 text-sm leading-relaxed text-(--ob-muted)">{desc}</p>
    {i<commerce.length-1 && <span className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 bg-white p-0.5 text-(--ob-accent) lg:right-0 lg:left-auto lg:translate-x-1/2" aria-hidden="true"><ArrowDown className="size-4 lg:hidden"/><ArrowRight className="hidden size-4 lg:block"/></span>}
  </li>)}</ol>;
}

const collection = [
  {id:'july',name:'Summer edit',sales:[31,42,39,61,62.4],forecast:[72,81],orders:'488',returns:'8.1%',months:['Feb','Mar','Apr','May','Jun','Jul','Aug'],items:[['Cotton poplin shirt','124 sold','24 left'],['Satin evening dress','92 sold','Check size M']],recs:['Review replenishment for the cotton shirt.','Prepare an opted-in summer edit for repeat shoppers.','Review size M fit notes before reordering.']},
  {id:'winter',name:'Outerwear edit',sales:[35,48,55,70,84.5],forecast:[76,93],orders:'642',returns:'9.2%',months:['Jul','Aug','Sep','Oct','Nov','Dec','Jan'],items:[['Tailored blazer','178 sold','8 left'],['Wool wrap coat','132 sold','Review returns']],recs:['Review replenishment for best-selling outerwear.','Draft an early-access campaign for repeat customers.','Investigate the wrap coat’s above-average returns.']},
] as const;
const plot = (series:readonly number[], offset=0) => series.map((v,i)=>`${8+(i+offset)*48},${164-v*1.5}`).join(' ');

export function FashionDashboard(){
  return <Tabs defaultValue="winter" className={`${sheet} gap-0 overflow-hidden rounded-none`}>
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-(--ob-line) bg-(--ob-warm) px-5 py-4"><div><p className="text-base font-semibold">Collection performance</p><p className="mt-1 text-sm text-(--ob-muted)">Illustrative dashboard · Sample data</p></div><TabsList aria-label="Collection" className="h-auto max-w-full flex-wrap gap-1 bg-white p-1">{collection.map(c=><TabsTrigger key={c.id} value={c.id} className={tabStyles}>{c.name}</TabsTrigger>)}</TabsList></div>
    {collection.map(c=><TabsContent key={c.id} value={c.id} className="min-w-0 p-4 sm:p-6">
      <dl className="grid grid-cols-3 gap-2 sm:gap-3">{[['Revenue',`$${c.sales[4]}k`],['Orders',c.orders],['Return rate',c.returns]].map(([label,value])=><div key={label} className="border border-(--ob-line) bg-(--ob-warm) p-2.5 sm:p-4"><dt className="text-sm text-(--ob-muted)">{label}</dt><dd className="mt-2 text-lg font-semibold sm:text-2xl">{value}</dd></div>)}</dl>
      <div className="mt-3 grid gap-3 lg:grid-cols-[1.2fr_1fr]">
        <figure className="min-w-0 border border-(--ob-line) p-3 sm:p-4">
          <figcaption className="font-semibold">Sales & forecast</figcaption>
          <div className="mt-3 flex flex-wrap gap-4 text-sm"><span className="flex items-center gap-2"><span className="w-5 border-t-2 border-(--ob-accent)"/>Sales</span><span className="flex items-center gap-2"><span className="w-5 border-t-2 border-dashed border-(--ob-accent)"/>Forecast</span></div>
          <svg className="mt-3 w-full" viewBox="0 0 346 154" role="img" aria-label={[...c.sales,...c.forecast].map((v,i)=>`${c.months[i]}: $${v}k ${i>=c.sales.length?'forecast':'sales'}`).join(', ')}>
            {[['$100k',14],['$80k',44],['$60k',74],['$40k',104],['$20k',134]].map(([label,y])=><g key={label}><text x="1" y={Number(y)+4} fill="var(--ob-muted)" fontSize="12">{label}</text><path d={`M40 ${y}H338`} stroke="var(--ob-line)"/></g>)}
            <g transform="translate(40 0)"><polyline points={plot(c.sales)} fill="none" stroke="var(--ob-accent)" strokeWidth="3"/><polyline points={plot([c.sales[4],...c.forecast],4)} fill="none" stroke="var(--ob-accent)" strokeWidth="3" strokeDasharray="6 5"/></g>
          </svg>
          <div className="ml-[11%] flex justify-between gap-1 text-xs text-(--ob-muted)" aria-hidden="true">{c.months.map(m=><span key={m}>{m}</span>)}</div>
        </figure>
        <div className="min-w-0 border border-(--ob-line) p-3 sm:p-4"><p className="font-semibold">Best sellers & inventory alerts</p><ul className="mt-2 divide-y divide-(--ob-line)">{c.items.map(([name,sales,note])=><li key={name} className="flex flex-wrap justify-between gap-2 py-2 text-sm"><span><strong>{name}</strong><br/>{sales}</span><span className="flex items-center gap-1 text-(--ob-muted)"><CircleAlert size={15} aria-hidden="true"/>{note}</span></li>)}</ul><p className="mt-3 border-t border-(--ob-line) pt-3 font-semibold">Sample AI recommendations</p><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-(--ob-muted)">{c.recs.map(t=><li key={t}>{t}</li>)}</ul></div>
      </div>
    </TabsContent>)}
  </Tabs>;
}

const assumptions = [['Manual work per week',0,150,'hrs'],['Hourly employment cost',0,150,'USD'],['Assumed workload reduction',0,100,'%']] as const;
export function ImpactCalculator(){
  const [values,setValues]=useState([30,35,50]);
  const annualHours=values[0]*values[2]/100*52;
  const decimal = new Intl.NumberFormat('en-US',{maximumFractionDigits:1});
  return <div className="grid min-w-0 gap-4 lg:grid-cols-[1.15fr_1fr]">
    <div className="grid gap-4 border border-(--ob-line) bg-white p-5 sm:p-7">
      {assumptions.map(([label,min,max,unit],i)=><div key={label}>
        <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold"><label htmlFor={`fashion-impact-${i}`}>{label}</label><span>{unit==='USD'?currency.format(values[i]):unit==='%'?`${values[i]}%`:`${values[i]} hrs`}</span></div>
        <Input id={`fashion-impact-${i}`} type="range" className={rangeStyles} min={min} max={max} value={values[i]} aria-valuetext={`${values[i]} ${unit==='hrs'?'hours':unit==='USD'?'US dollars':'percent'}`} onChange={e=>{const value=Number(e.target.value);setValues(prev=>prev.map((v,j)=>i===j?value:v));}}/>
      </div>)}
    </div>
    <div className="flex flex-col justify-center bg-(--ob-ink) p-5 text-white sm:p-7">
      <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2" aria-live="polite"><div><dt className="text-sm text-(--ob-sage)">Hours freed annually</dt><dd className="ob-story-title mt-1 tabular-nums">{decimal.format(annualHours)}</dd></div><div><dt className="text-sm text-(--ob-sage)">Annual labor capacity value</dt><dd className="ob-story-title mt-1 tabular-nums">{currency.format(annualHours*values[1])}</dd></div></dl>
      <p className="mt-5 border-t border-white/25 pt-4 text-sm leading-relaxed text-(--ob-sage)">Illustrative USD estimate using 52 working weeks. Excludes software and implementation costs. Recovered time is not necessarily cash savings.</p>
    </div>
  </div>;
}
