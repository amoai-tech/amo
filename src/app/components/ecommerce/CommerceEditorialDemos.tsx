import { useState } from 'react';
import { Check, ImageOff, MessageCircle, Search, ShoppingBag, Sparkles } from 'lucide-react';
import { asset, button, Photo, PreviewFrame } from '../home/PremiumHomeVisuals';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { examples } from './commerceEditorialContent';

export const image = (id:string) => `commerce-editorial/${id}.webp`;
export const money = (value:number) => `$${Math.round(value).toLocaleString('en-US')}`;
export const interfaceFont = 'font-(family-name:--commerce-interface)';
const tab = 'min-h-11 flex-auto whitespace-normal px-3 text-center text-sm font-semibold data-[state=active]:bg-(--ob-ink) data-[state=active]:text-white';

export function HeroCommerceVisual() {
  const [failed,setFailed] = useState(false);
  const alt = 'Leather handbag on a travertine display in a sunlit retail showroom';
  return <figure className={`${interfaceFont} relative isolate min-w-0`}>
    <div className="relative aspect-[5/4] overflow-hidden rounded-sm bg-(--ob-sage) sm:aspect-[16/11] lg:aspect-[5/4]">
      {failed ? <div role="img" aria-label={`${alt}. Image unavailable.`} className="grid size-full place-items-center text-sm text-(--ob-ink)"><span><ImageOff className="mx-auto mb-2" aria-hidden="true"/>Image unavailable</span></div> :
        <img src={asset(image('hero'))} srcSet={`${asset(image('hero-small'))} 640w, ${asset(image('hero'))} 1280w`} sizes="(min-width: 1024px) 56vw, 100vw" fetchPriority="high" className="size-full object-cover object-right" alt={alt} onError={()=>setFailed(true)} width={1280} height={960}/>}
    </div>
    <div className="relative z-10 mx-3 -mt-12 min-w-0 rounded-lg border border-(--ob-line) bg-white p-3 text-(--ob-ink) shadow-lg sm:mx-0 sm:w-3/5 sm:min-w-72 sm:p-4 lg:-mt-25">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1"><Sparkles aria-hidden="true" size={15}/><strong className="text-sm">Personal Shopper</strong><span className="ml-auto bg-(--ob-sage) px-2 py-1 text-xs font-semibold">Concept</span></div>
      <p className="my-2 text-sm">A dinner edit under $250.</p>
      <div className="grid grid-cols-3 gap-2">{examples[0].products.map(p=><div className="min-w-0" key={p.id}><Photo path={p.image} className="aspect-square rounded-sm"/><p className="mt-1 text-sm font-semibold">{money(p.price)}</p></div>)}</div>
    </div>
    <div className="absolute right-3 bottom-4 z-20 hidden w-34 rounded-xl border-4 border-(--ob-deep) bg-white p-2.5 text-sm text-(--ob-ink) shadow-xl sm:block xl:right-4 xl:w-40"><span className="flex items-center gap-1 font-semibold"><ShoppingBag size={15} aria-hidden="true"/>Sample bag</span><p className="mt-2 rounded-sm bg-(--ob-sage) p-2">3 pieces<br/><strong>$243</strong></p></div>
    <figcaption className="mt-3 text-sm text-(--ob-sage)">Illustrative storefront and product selection</figcaption>
  </figure>;
}

export function Shopper() {
  const [scenario,setScenario]=useState('fashion');
  const [bag,setBag]=useState<Set<string>>(new Set());
  const products=examples.flatMap(s=>[...s.products]);
  const selected=products.filter(p=>bag.has(p.id));
  function toggle(id:string){setBag(previous=>{const next=new Set(previous);if(next.has(id))next.delete(id);else next.add(id);return next;});}
  return <Tabs value={scenario} onValueChange={setScenario} className={`${interfaceFont} overflow-hidden rounded-xl border border-(--ob-line) bg-white text-(--ob-ink)`}>
    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-(--ob-line) bg-(--ob-warm) px-4 py-4 sm:px-6">
      <p className="flex items-center gap-2 font-semibold"><Sparkles size={18} aria-hidden="true"/>AI Personal Shopper</p><span className="rounded-full border border-(--ob-line) bg-white px-2.5 py-1 text-xs font-semibold">Interactive concept demo</span>
    </div>
    <div className="px-4 pt-2 sm:px-6"><TabsList aria-label="Shopping category" className="flex h-auto w-full flex-wrap gap-1 bg-(--ob-lighter) p-1 sm:w-fit">{examples.map(s=><TabsTrigger key={s.id} value={s.id} className={tab}>{s.title}</TabsTrigger>)}</TabsList></div>
    {examples.map(s=><TabsContent value={s.id} key={s.id} className="min-w-0 p-4 sm:p-6">
      <div className="grid min-w-0 gap-4 lg:grid-cols-[.9fr_1.85fr]">
        <div className="grid content-start gap-3 rounded-lg border border-(--ob-line) bg-(--ob-warm) p-3 sm:p-4">
          <div className="rounded-md bg-(--ob-sage) px-3 py-2 text-sm"><strong>Customer</strong><p className="mt-1">{s.prompt}</p></div>
          <div className="rounded-md bg-white px-3 py-2 text-sm"><strong className="flex items-center gap-2"><MessageCircle size={15} aria-hidden="true"/>Shopping assistant</strong><p className="mt-1">{s.reply}</p></div>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">{s.products.map(p=><article key={p.id} className="flex min-w-0 flex-col overflow-hidden rounded-lg border border-(--ob-line)">
          <Photo path={p.image} alt={p.name} className="aspect-[5/4]"/><div className="flex flex-1 flex-col gap-1.5 p-2.5 sm:p-3"><p className="text-sm font-semibold">{p.name}</p><p className="mb-1.5 text-sm">{money(p.price)}</p>
          <Button onClick={()=>toggle(p.id)} aria-label={`${bag.has(p.id)?'Remove':'Add'} ${p.name}${bag.has(p.id)?' from':' to'} shopping bag`} variant="outline" className={`${button} mt-auto w-full rounded-md ${bag.has(p.id)?'bg-(--ob-sage)':''}`}>{bag.has(p.id)?'Remove':'Add to bag'}</Button></div>
        </article>)}</div>
      </div>
    </TabsContent>)}
    <div className="grid gap-3 border-t border-(--ob-line) bg-(--ob-warm) p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><p className="flex items-center gap-2 font-semibold"><ShoppingBag size={17} aria-hidden="true"/>Shopping bag</p><p className="mt-1 text-sm text-(--ob-muted)" role="status">{selected.length} selected {selected.length===1?'product':'products'} · <strong data-commerce-total>{money(selected.reduce((sum,p)=>sum+p.price,0))}</strong></p></div>
        <Button onClick={()=>{setBag(new Set());setScenario('fashion');}} className={`${button} ob-outline`} variant="outline">Reset demo</Button>
      </div>
      {selected.length>0 && <ul className="flex flex-wrap gap-2" aria-label="Selected products">{selected.map(p=><li key={p.id}><Button className={`${button} bg-white`} variant="outline" onClick={()=>toggle(p.id)} aria-label={`Remove ${p.name} from shopping bag summary`}>{p.name} ×</Button></li>)}</ul>}
      <p className="text-sm text-(--ob-muted)">Scripted replies, illustrative products and USD prices. No live AI, stock or checkout.</p>
    </div>
  </Tabs>;
}

const searchItems = [
  ['Atelier top-handle bag','Oxblood',149,'fashion-editorial/original.webp','Compact silhouette, top handle'],
  ['Soft shoulder bag','Cognac',179,image('hero'),'Roomier silhouette, shoulder carry'],
  ['Structured clutch','Black',79,'fashion-editorial/clutch.webp','Small format, hand carry'],
  ['Sculptural earrings','Gold tone',35,'fashion-editorial/jewelry.webp','Complementary accessory'],
] as const;
const discoveryModes=[['search','Natural language'],['visual','Visual example'],['compare','Compare'],['pair','Pairings'],['language','Español']] as const;
export function Discovery() {
  const [mode,setMode]=useState('search');
  const [ceiling,setCeiling]=useState('200');
  const related=searchItems.filter((p,i)=>p[2]<=Number(ceiling)&&(mode==='compare'?i<2:mode==='pair'?i===0||i===3:mode==='visual'?i===0||i===1:i<3));
  const hints:Record<string,string>={search:'One search can combine a style, material and price limit. These sample bags match that request.',visual:'Using a preloaded reference image, this sample shows two bags with a similar silhouette. No image is uploaded.',compare:'Compare how the bags carry, how much room they offer and what each costs.',pair:'Pair the structured bag with a gold accessory to complete the edit.',language:'Estos bolsos de muestra coinciden con el estilo y el presupuesto seleccionados.'};
  return <div className={interfaceFont}><PreviewFrame title="Catalog discovery" label="Sample catalog">
    <div className="flex items-center gap-2 border border-(--ob-line) bg-(--ob-warm) px-3 py-3 text-sm"><Search size={17} className="shrink-0" aria-hidden="true"/>{mode==='language'?`Encuentra un bolso minimalista por menos de ${money(Number(ceiling))}.`:`Find a minimalist leather handbag at ${money(Number(ceiling))} or less.`}</div>
    <div className="mt-3 flex flex-wrap gap-2">{discoveryModes.map(([id,name])=><Button key={id} onClick={()=>setMode(id)} aria-pressed={mode===id} variant="outline" className={`${button} rounded-sm ${mode===id?'border-(--ob-ink) bg-(--ob-sage)':''}`}>{name}</Button>)}</div>
    <label className="mt-3 flex flex-wrap items-center gap-2 text-sm font-semibold">Price limit <select value={ceiling} onChange={e=>setCeiling(e.target.value)} className="min-h-11 border border-(--ob-line) bg-white px-2 text-(--ob-ink) focus-visible:outline-2 focus-visible:outline-(--ob-accent)"><option value="100">$100</option><option value="150">$150</option><option value="200">$200</option></select></label>
    <p className="my-3 text-sm text-(--ob-muted)" role="status">{hints[mode]} {related.length===0?'No matches at this price.':`${related.length} ${related.length===1?'match':'matches'}.`}</p>
    {mode==='visual'&&<div className="mb-3 flex items-center gap-2 text-sm"><Photo path={searchItems[0][3]} alt="Reference handbag" className="aspect-square max-w-14"/>Sample reference image</div>}
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">{related.map(([name,color,price,img,detail])=><article key={name} className="min-w-0 border border-(--ob-line)"><Photo path={img} alt={name} className="aspect-[4/3]"/><div className="p-2.5 text-sm"><strong>{name}</strong><p className="my-1">{color} · {money(price)}</p>{mode==='compare'&&<p className="text-(--ob-muted)">{detail}</p>}</div></article>)}</div>
  </PreviewFrame></div>;
}

const funnel=[['Store visitors',20000],['Product engagement',8000],['Added to cart',2400],['Checkout started',1200],['Completed orders',600]] as const;
const months=[['Jan',27],['Feb',33],['Mar',32],['Apr',39],['May',43],['Jun',48]] as const;
function Bars({values, max, moneyValues=false}:{values:readonly (readonly [string, number])[];max:number;moneyValues?:boolean}){
  return <dl className="mt-3 grid gap-3">{values.map(([name,value])=><div key={name}><div className="flex justify-between gap-2 text-sm"><dt>{name}</dt><dd className="font-semibold">{moneyValues?money(value):value.toLocaleString('en-US')}</dd></div><div className="mt-1 h-2 overflow-hidden rounded-sm bg-(--ob-sage)" aria-hidden="true"><div className="h-full bg-(--ob-accent)" style={{width:`${value/max*100}%`}}/></div></div>)}</dl>;
}

export function CommerceDashboard(){
  const visitors=funnel[0][1], orders=funnel[4][1], revenue=months[5][1]*1000;
  return <div className={interfaceFont}><PreviewFrame title="Commerce performance · June" label="Illustrative data">
    <dl className="grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">{[['Revenue',money(revenue)],['Orders',orders],['Average order',money(revenue/orders)],['Conversion',`${(orders/visitors*100).toFixed(1)}%`]].map(([label,value])=><div key={label} className="border border-(--ob-line) bg-(--ob-warm) p-3"><dt className="text-sm text-(--ob-muted)">{label}</dt><dd className="mt-1 text-xl font-semibold sm:text-2xl">{value}</dd></div>)}</dl>
    <div className="mt-3 grid gap-3 lg:grid-cols-[1.2fr_1fr]">
      <figure className="min-w-0 border border-(--ob-line) p-3 sm:p-4"><figcaption className="font-semibold">Monthly revenue trend</figcaption>
        <svg className="mt-3 w-full" viewBox="0 0 352 154" role="img" aria-label={months.map(([m,v])=>`${m} ${money(v*1000)}`).join(', ')}>
          {[26,32.5,39,45.5,52].map(v=>{const y=134-(v-26)*4.3;return <g key={v}><text x="2" y={y+4} fontSize="12" fill="var(--ob-muted)">${v}k</text><path d={`M48 ${y}H348`} stroke="var(--ob-line)"/></g>;})}
          <polyline points={months.map(([,v],i)=>`${58+i*55},${134-(v-26)*4.3}`).join(' ')} fill="none" stroke="var(--ob-accent)" strokeWidth="3" />
          {months.map(([m,v],i)=><g key={m}><circle cx={58+i*55} cy={134-(v-26)*4.3} r="3.5" fill="var(--ob-accent)"/><text x={58+i*55} y="151" textAnchor="middle" fontSize="12" fill="var(--ob-muted)">{m}</text></g>)}
        </svg>
      </figure>
      <div className="border border-(--ob-line) p-3 sm:p-4"><p className="font-semibold">Shopping conversion funnel</p><Bars values={funnel} max={visitors}/></div>
      <div className="border border-(--ob-line) p-3 sm:p-4"><p className="font-semibold">Product category revenue</p><Bars values={[[ 'Fashion',22400],['Beauty',15600],['Home',10000]]} max={revenue} moneyValues/></div>
      <div className="border border-(--ob-line) p-3 sm:p-4"><p className="font-semibold">Sales by channel</p><Bars values={[[ 'Online store',36000],['Messaging',7200],['Social referrals',4800]]} max={revenue} moneyValues/><p className="mt-4 border-t border-(--ob-line) pt-3 text-sm"><strong>Repeat orders:</strong> 144 of 600 · 24%</p></div>
    </div>
  </PreviewFrame></div>;
}

const settings=[['Monthly visitors',0,100000,500],['Current conversion rate',0,20,.1],['Average order value',0,500,5],['Assumed relative conversion improvement',0,100,1]] as const;
export function RevenueCalculator(){
  const [values,setValues]=useState([20000,3,80,15]);
  const current=values[0]*values[1]/100*values[2];
  const additional=current*values[3]/100;
  const valueLabels=[values[0].toLocaleString('en-US'),`${values[1].toFixed(1)}%`,money(values[2]),`${values[3]}%`];
  return <div className={`${interfaceFont} grid min-w-0 gap-4 lg:grid-cols-2`}>
    <div className="grid gap-3 rounded-lg border border-(--ob-line) bg-white p-4 sm:p-6">{settings.map(([label,min,max,step],i)=><div key={label}>
      <div className="flex flex-wrap justify-between gap-2 text-sm font-semibold"><label htmlFor={`commerce-calc-${i}`}>{label}</label><span>{valueLabels[i]}</span></div>
      <Input id={`commerce-calc-${i}`} type="range" min={min} max={max} step={step} value={values[i]} aria-valuetext={valueLabels[i]} className="h-11 w-full cursor-pointer border-0 bg-transparent px-0 shadow-none accent-(--ob-accent) focus-visible:ring-(--ob-accent)" onChange={e=>{const n=Number(e.target.value);setValues(previous=>previous.map((v,j)=>i===j?n:v));}}/>
    </div>)}</div>
    <div className="flex flex-col justify-center rounded-lg bg-(--ob-ink) p-4 text-white sm:p-6">
      <dl aria-live="polite" className="grid grid-cols-2 gap-3 sm:gap-4">{[['Current monthly revenue',current],['Projected monthly revenue',current+additional],['Additional monthly revenue',additional],['Annual revenue opportunity',additional*12]].map(([label,value])=><div key={label} className="min-w-0 border-t border-(--ob-sage) pt-2"><dt className="text-sm text-(--ob-sage)">{label}</dt><dd className="mt-1 text-lg font-semibold break-words tabular-nums sm:text-2xl">{money(Number(value))}</dd></div>)}</dl>
      <p className="mt-5 text-sm leading-relaxed text-(--ob-sage)">Hypothetical USD revenue, not profit or a guaranteed AI improvement. Assumes unchanged traffic and order value; excludes costs, returns and seasonality.</p>
    </div>
  </div>;
}

const imagery=[['original','Catalog reference','Neutral background and standard product view.'],['campaign','Seasonal campaign','Directional lighting and a warm plinth.'],['lifestyle','Lifestyle story','An editorial café setting for social and email.'],['advert','Merchandising concept','Deep green marble for a featured placement.']] as const;
export function ContentGallery(){
  return <div><div className="grid grid-cols-2 gap-3 lg:grid-cols-4">{imagery.map(([slug,title,detail],i)=><figure key={slug} className="min-w-0 border border-(--ob-line) bg-white">
    <Photo path={`fashion-editorial/${slug}.webp`} alt={`Oxblood handbag in the ${title.toLowerCase()} treatment`} className="aspect-square"/>
    <figcaption className="p-3 text-sm"><p className="mb-1 font-semibold">{title}</p><p className="text-(--ob-muted)">{detail}</p><p className="mt-2 w-fit bg-(--ob-sage) px-2 py-1 text-xs font-semibold">{i===0?'Fictional reference':'Generated concept'}</p></figcaption>
  </figure>)}</div><p className="mt-4 flex items-start gap-2 text-sm text-(--ob-muted)"><Check size={17} className="mt-0.5 shrink-0" aria-hidden="true"/>A reviewer checks color, materials, proportions and rights before publishing any image, listing copy or social asset.</p></div>;
}
