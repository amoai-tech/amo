import { ArrowUpRight, BookOpen, Check, FileText, Folder, Layers3, Link2, Mail, Palette, Search, ShieldCheck, Workflow } from 'lucide-react';
import { MiniResult } from './Workspace';

const samples = [
  { labels: ['Company', 'Next step'], rows: [['Northline Studio', 'Draft ready'], ['Fern & Field', 'Review'], ['Marin Works', 'Qualify']] },
  { labels: ['Mon', 'Wed', 'Fri'], rows: [['Product spotlight', 'Behind the scenes', 'Email launch']] },
  { labels: ['Inbox', 'Draft reply'], rows: [['Delivery question', 'Reply drafted'], ['Return request', 'Policy matched']] },
  { labels: ['Order', 'Status'], rows: [['#1042 · Studio order', 'Check stock'], ['#1048 · Retail order', 'Confirm date'], ['#1051 · Web order', 'On track']] },
  { labels: ['Source', 'Finding'], rows: [['Harbor & Co.', 'Setup and training'], ['Juniper Works', 'Monthly support'], ['Source notes', 'Attached']] },
  { labels: ['Invoice', 'Status'], rows: [['#2068 · Northline', 'Overdue'], ['#2071 · Fern & Field', 'Due soon'], ['#2075 · Marin', 'Paid']] },
];

export function RoleVisual({ index, title }: { index: number; title: string }) {
  const sample = samples[index];
  return (
    <div className={`ob-role-art ob-tone-${index}`}>
      <div className={`ob-art-window ob-role-ui ob-role-ui-${index}`}>
        <div className="ob-art-bar"><span aria-hidden="true"><i/><i/><i/></span><strong>{title}</strong></div>
        <div className="ob-art-data">
          <div className="ob-art-cols">{sample.labels.map(label => <span key={label}>{label}</span>)}</div>
          {sample.rows.map(row => <div className="ob-art-row" key={row[0]}>{row.map((cell, i) => <span key={cell} className={i ? 'ob-art-tag' : ''}>{cell}</span>)}</div>)}
        </div>
      </div>
    </div>
  );
}

const panels = {
  knowledge: { icon: BookOpen, title: 'Company library', entries: ['Brand guidelines', 'Service playbook', 'Team onboarding'], detail: 'Approved sources' },
  tools: { icon: Link2, title: 'Connected tools', entries: ['CRM · Lead records', 'Email · Drafts', 'Calendar · Availability'], detail: 'Example connections' },
  results: { icon: FileText, title: 'Lead follow-up drafts', entries: ['Northline Studio', 'Fern & Field'], detail: 'Ready for review' },
  customize: { icon: Palette, title: 'Studio workspace', entries: ['Workspace identity', 'Coworker roles', 'Custom review screen'], detail: 'Branded for your team' },
  automate: { icon: Workflow, title: 'Order exception workflow', entries: ['Check outstanding orders', 'Draft team handoff', 'Wait for human approval'], detail: 'Nothing shared yet' },
} as const;

export function EditorialPanel({ kind }: { kind: keyof typeof panels }) {
  const { icon: Icon, title, entries, detail } = panels[kind];
  const RowIcon = kind === 'knowledge' ? Folder : kind === 'tools' ? Link2 : kind === 'automate' ? Check : FileText;
  return (
    <div className={`ob-editorial-art ob-art-${kind}`}>
      <div className="ob-art-window ob-editorial-window">
        <div className="ob-art-bar"><span aria-hidden="true"><i/><i/><i/></span><strong>{title}</strong></div>
        <div className="ob-editorial-ui">
          <span className="ob-icon"><Icon size={23} aria-hidden="true"/></span>
          <ul className="ob-editorial-rows">{entries.map(entry => <li key={entry}><RowIcon size={16} aria-hidden="true"/>{entry}<ArrowUpRight size={14} className="ml-auto shrink-0" aria-hidden="true"/></li>)}</ul>
          <span className="ob-badge">{detail}</span>
        </div>
      </div>
    </div>
  );
}

export function ApprovalVisual() {
  return (
    <figure className="ob-editorial-art ob-approval-art">
      <div className="ob-art-window ob-approval-window">
        <div className="ob-art-bar"><span aria-hidden="true"><i/><i/><i/></span><strong>Review queue</strong></div>
        <div className="p-4 sm:p-6">
          <p className="ob-kicker mb-3"><ShieldCheck size={17} aria-hidden="true"/> Approval workflow</p>
          <h3 className="ob-subheading">Review lead follow-ups</h3>
          <p className="ob-muted my-4 text-sm">The sales coworker prepared two drafts. A reviewer decides whether they can be sent.</p>
          <div className="grid gap-2">
            <MiniResult data={['Follow-up email', 'Northline Studio', 'Draft']}/>
            <MiniResult data={['Follow-up email', 'Fern & Field', 'Draft']}/>
          </div>
          <p className="ob-review mt-4 flex items-center gap-2 rounded-lg p-3 text-sm font-semibold"><Mail size={17} className="shrink-0" aria-hidden="true"/> Awaiting approval · nothing sent</p>
        </div>
      </div>
      <figcaption className="mt-3 text-sm">Illustrative approval screen</figcaption>
    </figure>
  );
}

export function PackageVisual({ count }: { count: number }) {
  return <div className="ob-package-art" aria-hidden="true">{Array.from({ length: count }, (_, index) => <span key={index}><Layers3 size={24}/></span>)}</div>;
}
