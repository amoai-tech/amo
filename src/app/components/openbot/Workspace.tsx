import { useState } from 'react';
import { ArrowRight, Check, CircleCheck, Clock3, FileText, LayoutGrid, ListChecks, LockKeyhole, PanelLeft, ShieldCheck, Sparkles } from 'lucide-react';
import { Link } from 'react-router';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { coworkers, scenarios } from './content';

export function MiniResult({ data }: { data: string[] }) {
  return (
    <div className="ob-mini rounded-lg border p-3 text-sm">
      <div className="flex items-center gap-2 border-b pb-2 font-semibold"><FileText size={15} aria-hidden="true" />{data[0]}</div>
      <div className="flex flex-wrap items-center justify-between gap-2 pt-2"><span>{data[1]}</span><span className="ob-badge">{data[2]}</span></div>
    </div>
  );
}

function ResultTable({ scenario }: { scenario: (typeof scenarios)[number] }) {
  return (
    <div className="ob-result rounded-lg border">
      <div className="flex items-center gap-2 border-b px-3 py-2 text-sm font-semibold"><ListChecks size={16} aria-hidden="true" />{scenario.result}</div>
      <ul className="divide-y">
        {scenario.rows.map(([name, detail]) => <li key={name} className="flex flex-wrap justify-between gap-x-3 gap-y-1 px-3 py-2 text-sm"><span>{name}</span><span className="ob-muted">{detail}</span></li>)}
      </ul>
    </div>
  );
}

export function Workspace({ demoTo = '#openbot-demo' }: { demoTo?: string }) {
  const scenario = scenarios[0];
  return (
    <figure className="ob-workspace min-w-0">
      <div className="ob-stage">
        <div className="ob-window overflow-hidden rounded-xl bg-white">
          <div className="ob-window-bar flex items-center justify-between gap-2 border-b px-3 py-2.5 text-sm sm:px-4">
            <span className="flex gap-1.5" aria-hidden="true"><i/><i/><i/></span>
            <span className="flex items-center gap-1.5"><LockKeyhole size={13} aria-hidden="true" /> OpenBot workspace preview</span>
            <PanelLeft size={16} aria-hidden="true" />
          </div>
          <div className="ob-workgrid grid">
            <div className="ob-sidebar hidden border-r px-3 py-4 sm:block">
              <div className="mb-5 flex items-center gap-2 font-semibold"><span className="ob-app-icon"><LayoutGrid size={15} aria-hidden="true"/></span> OpenBot</div>
              <p className="ob-muted mb-2 text-sm font-semibold">AI coworkers</p>
              <ul className="grid gap-1">
                {coworkers.map(({ name, icon: Icon }) => <li key={name} className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-sm ${name === 'Sales' ? 'ob-selected' : ''}`}><Icon size={15} aria-hidden="true"/>{name}</li>)}
              </ul>
            </div>
            <div className="min-w-0 p-3 sm:p-4 xl:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-sm font-semibold"><span className="flex items-center gap-2"><Sparkles size={16} aria-hidden="true"/> Sales coworker</span><span className="ob-badge">Illustrative</span></div>
              <p className="ob-selected mb-3 rounded-lg px-3 py-2 text-sm">Review new leads and draft a follow-up.</p>
              <p className="ob-muted mb-3 text-sm">I prepared two follow-ups for your review.</p>
              <ResultTable scenario={scenario} />
              <div className="ob-review mt-3 flex flex-wrap items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold"><ShieldCheck size={17} aria-hidden="true"/> Approval required <span className="ml-auto font-normal">Nothing sent</span></div>
            </div>
          </div>
        </div>
        <div className="ob-float ob-float-task"><span><CircleCheck size={21} aria-hidden="true"/></span><div><strong>Two drafts ready</strong><small>Lead follow-ups</small></div></div>
        <div className="ob-float ob-float-review"><span><ShieldCheck size={21} aria-hidden="true"/></span><div><strong>Your approval, first</strong><small>No messages sent</small></div></div>
      </div>
      <figcaption className="ob-muted mt-2 flex flex-wrap items-center justify-between gap-x-3 text-sm">
        <span>AMO AI workspace concept · sample data</span>
        <Link to={demoTo} className="ob-text-link inline-flex min-h-11 items-center gap-1.5 font-semibold">Try the demo <ArrowRight size={15} aria-hidden="true"/></Link>
      </figcaption>
    </figure>
  );
}

type Decision = 'Approved' | 'Changes requested' | 'Pending';

export function ProductDemo() {
  const [decisions, setDecisions] = useState<Partial<Record<string, Decision>>>({});
  return (
    <Tabs defaultValue="sales" className="ob-demo mt-9 gap-0">
      <TabsList aria-label="Demo departments" className="ob-tablist grid h-auto w-full grid-cols-2 gap-1 p-1.5 sm:grid-cols-4">
        {scenarios.map(({ id, label }) => <TabsTrigger key={id} value={id} className="ob-tab h-auto min-h-11">{label}</TabsTrigger>)}
      </TabsList>
      {scenarios.map((scenario) => {
        const decision = decisions[scenario.id] ?? 'Pending';
        const setDecision = (value: Decision) => {
          document.getElementById(`ob-decision-${scenario.id}`)?.focus({ preventScroll: true });
          setDecisions((previous) => ({ ...previous, [scenario.id]: value }));
        };
        return (
          <TabsContent key={scenario.id} value={scenario.id} className="ob-demo-panel rounded-b-xl bg-white p-4 sm:p-7">
            <div className="ob-demo-grid grid gap-4 lg:grid-cols-3">
              <div className="ob-demo-column">
                <p className="ob-kicker mb-3">01 / Conversation</p>
                <p className="ob-selected rounded-lg p-3 text-sm">“{scenario.prompt}”</p>
                <p className="ob-muted mt-3 flex gap-2 text-sm"><Sparkles className="mt-0.5 shrink-0" size={17} aria-hidden="true"/>{scenario.response}</p>
              </div>
              <div className="ob-demo-column">
                <p className="ob-kicker mb-3">02 / Task progress</p>
                <ol className="grid gap-3 rounded-lg border p-3 text-sm">
                  {scenario.steps.map((step) => <li key={step} className="flex gap-2"><CircleCheck className="shrink-0" size={17} aria-hidden="true"/>{step}</li>)}
                  <li className="flex gap-2 font-semibold"><Clock3 className="shrink-0" size={17} aria-hidden="true"/>{decision === 'Pending' ? 'Waiting for human review' : decision}</li>
                </ol>
              </div>
              <div className="ob-demo-column">
                <p className="ob-kicker mb-3">03 / Result</p>
                <ResultTable scenario={scenario}/>
              </div>
            </div>
            <div className="ob-review mt-6 flex flex-wrap items-center justify-between gap-3 rounded-lg p-4">
              <div className="min-w-0 text-sm">
                <p id={`ob-decision-${scenario.id}`} tabIndex={-1} className="flex items-center gap-2 font-semibold" role="status"><ShieldCheck size={18} aria-hidden="true"/>{decision === 'Pending' ? 'Approval required' : `${decision} · simulation only`}</p>
                <p className="mt-1">{decision === 'Pending' ? scenario.action : 'No external action was taken.'}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {decision === 'Pending' ? <>
                  <Button type="button" variant="outline" className="ob-outline min-h-11" onClick={() => setDecision('Changes requested')}>Request changes</Button>
                  <Button type="button" className="ob-primary min-h-11" onClick={() => setDecision('Approved')}><Check aria-hidden="true"/> Approve sample</Button>
                </> : <Button type="button" variant="outline" className="ob-outline min-h-11" onClick={() => setDecision('Pending')}>Reset review</Button>}
              </div>
            </div>
          </TabsContent>
        );
      })}
    </Tabs>
  );
}
