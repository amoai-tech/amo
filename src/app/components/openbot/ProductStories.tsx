import { useState, type ReactNode } from 'react';
import {
  Apple, ArrowDownToLine, Bot, CalendarDays, ChartNoAxesColumn, Check, Circle,
  FileText, Folder, Globe, Hash, Headphones, Layers3, Link2, Mail, MessageSquare, Mic,
  Monitor, Package, PanelLeft, ReceiptText, Search, ShieldCheck, Smartphone, Users,
} from 'lucide-react';
import { Button } from '../ui/button';
import './product-stories.css';

const roles = [
  { title: 'Sales Assistant', icon: Users, tone: 'sage', copy: 'Find new opportunities, organize leads and prepare personalized follow-ups.', prompt: 'Review this week’s new leads and draft follow-up emails.', reply: 'Two leads are ready for a follow-up.', progress: 'CRM records reviewed' },
  { title: 'Marketing Assistant', icon: CalendarDays, tone: 'peach', copy: 'Research competitors, plan campaigns and prepare marketing content.', prompt: 'Create a marketing plan for our new product launch.', reply: 'I drafted a three-part launch plan.', progress: 'Brand brief reviewed' },
  { title: 'Customer Support Assistant', icon: Headphones, tone: 'lavender', copy: 'Find answers, organize enquiries and prepare helpful customer responses.', prompt: 'Review unanswered support requests and draft replies.', reply: 'I checked our returns policy and drafted a reply.', progress: 'Knowledge source matched' },
  { title: 'Operations Assistant', icon: Package, tone: 'blue', copy: 'Simplify routine work and keep everyday business operations organized.', prompt: 'Check outstanding orders and prepare today’s operations report.', reply: 'I found an order that needs a stock check.', progress: 'Order portal checked' },
  { title: 'Research Assistant', icon: Search, tone: 'sand', copy: 'Research markets, compare options and turn information into useful insights.', prompt: 'Compare five competitors and identify opportunities.', reply: 'Here’s how the five providers compare.', progress: 'Five sources reviewed' },
  { title: 'Finance Assistant', icon: ReceiptText, tone: 'yellow', copy: 'Organize invoices, review expenses and prepare financial summaries.', prompt: 'Review outstanding invoices and prepare payment reminders.', reply: 'One invoice has an expense receipt that needs review.', progress: 'Receipt checked against policy' },
] as const;

function StoryTitle({ id, label, children, intro }: { id: string; label: string; children: ReactNode; intro: string }) {
  return <div className="ob-section-title ob-story-heading"><p className="ob-kicker mb-3">{label}</p><h2 id={id} className="ob-heading">{children}</h2><p className="ob-muted mt-4 max-w-2xl leading-relaxed">{intro}</p></div>;
}

function Frame({ title, label, children }: { title: string; label?: string; children: ReactNode }) {
  return <div className="ob-product-frame"><div className="ob-product-bar"><PanelLeft size={16} aria-hidden="true"/><strong>{title}</strong>{label && <span className="ob-badge">{label}</span>}</div>{children}</div>;
}

function Reply({ children }: { children: ReactNode }) {
  return <p className="ob-product-reply"><Bot size={17} aria-hidden="true"/><span>{children}</span></p>;
}

function ActivityLine({ children }: { children: ReactNode }) {
  return <p className="ob-product-activity"><Check size={16} aria-hidden="true"/>{children}</p>;
}

function FileLine({ children, label }: { children: ReactNode; label?: string }) {
  return <div className="ob-product-file"><FileText size={17} aria-hidden="true"/><span>{children}</span>{label && <span className="ob-badge">{label}</span>}</div>;
}

function ReviewLabel({ children }: { children: ReactNode }) {
  return <div className="ob-product-review"><ShieldCheck size={17} aria-hidden="true"/>{children}</div>;
}

function Chart({ small = false }: { small?: boolean }) {
  const labels = small ? ['A', 'B', 'C', 'D', 'E'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const values = small ? [3, 5, 2, 4, 3] : [4, 7, 5, 8, 6];
  return (
    <div className="ob-story-chart">
      <p className="flex items-center gap-2 font-semibold"><ChartNoAxesColumn size={16} aria-hidden="true"/>{small ? 'Service coverage' : 'Orders by day'}</p>
      <ul aria-label={small ? 'Sample competitors and services offered' : 'Sample order counts by day'}>
        {labels.map((label, index) => <li key={label}><strong>{values[index]}</strong><span className="ob-story-chart-bar" aria-hidden="true" style={{ height: `${values[index] * 0.38}rem` }}/><span>{label}</span></li>)}
      </ul>
    </div>
  );
}

function RoleResult({ index }: { index: number }) {
  switch (index) {
    case 0: return <><div className="ob-role-data"><span className="ob-person-mark">N</span><span><strong>Northline Studio</strong><br/>New CRM lead</span><span className="ob-badge">Qualified</span></div><FileLine label="Draft">Follow-up email</FileLine></>;
    case 1: return <><div className="ob-story-calendar">{[['Mon', 'Teaser'], ['Wed', 'Launch'], ['Fri', 'Recap']].map(([day, item]) => <div key={day}><strong>{day}</strong><span>{item}</span></div>)}</div><FileLine label="Creative">Launch assets brief</FileLine></>;
    case 2: return <><FileLine label="Returns">Ticket #184</FileLine><ReviewLabel>Reply awaiting approval</ReviewLabel></>;
    case 3: return <><div className="ob-product-browser"><Globe size={16} aria-hidden="true"/> Order portal <span className="ob-badge">#1042</span></div><FileLine label="Saved">Operations summary</FileLine></>;
    case 4: return <Chart small/>;
    default: return <><div className="ob-role-data"><ReceiptText size={24} aria-hidden="true"/><span><strong>Harbor Hotel</strong><br/>Receipt · $289.00</span></div><ReviewLabel>Expense needs review</ReviewLabel></>;
  }
}

export function CoworkerStories() {
  return (
    <section className="ob-section ob-warm border-y ob-coworker-stories" aria-labelledby="ob-coworker-title">
      <div className="ob-wrap">
        <StoryTitle id="ob-coworker-title" label="Meet your AI coworkers" intro="Specialized AI assistants that help your team research, create, organize and complete everyday business tasks.">Meet the team behind your team’s <em>next breakthrough.</em></StoryTitle>
        <div className="ob-grid mt-9">
          {roles.map(({ title, icon: Icon, tone, copy, prompt, reply, progress }, index) => (
            <article className="ob-story-role" key={title}>
              <figure className={`ob-story-role-media ob-story-${tone}`} aria-label={`Illustrative ${title.toLowerCase()} workspace`}>
                <Frame title={title}>
                  <div className="ob-role-thread"><p className="ob-product-prompt">“{prompt}”</p><ActivityLine>{progress}</ActivityLine><Reply>{reply}</Reply><RoleResult index={index}/></div>
                </Frame>
              </figure>
              <div className="ob-story-role-copy">
                <p className="ob-kicker"><Icon size={17} aria-hidden="true"/> 0{index + 1}</p>
                <h3 className="ob-subheading mt-2">{title}</h3>
                <p className="ob-muted mt-2 leading-relaxed">{copy}</p>
              </div>
            </article>
          ))}
        </div>
        <p className="ob-muted mt-5 text-sm">Illustrative AMO AI workflows, reconstructed with fictional data. Not customer screenshots.</p>
      </div>
    </section>
  );
}

const capabilities = [
  ['Teach your AI coworker', 'Show it once. Use it again.', 'Demonstrate a business task in your browser and turn the steps into a reusable skill that you can review.'],
  ['AI that works with your tools', 'More than a conversation.', 'Give your assistants access to approved websites, files and connected business applications.'],
  ['Company knowledge', 'Answers from your business.', 'Connect company documents, policies and product information so assistants can find relevant answers.'],
  ['Interactive results', 'See results you can actually use.', 'Review charts, reports, comparisons, forms and recommendations directly inside your workspace.'],
  ['Scheduled tasks & check-ins', 'Stay ahead of everyday work.', 'Schedule recurring reports, check for updates and receive notifications when something needs attention.'],
  ['Connected business tools', 'Keep the tools you already use.', 'Connect approved applications, calendars, documents and customer information.'],
  ['Human approvals', 'AI does the work. You make the decisions.', 'Review sensitive actions before your assistant sends messages, shares information or makes important changes.'],
  ['Work wherever you are', 'Your AI team, wherever work happens.', 'Access your workspace through desktop and web where supported. Mobile and messaging channels are subject to availability.'],
] as const;

function FeatureCopy({ index }: { index: number }) {
  const [label, title, copy] = capabilities[index];
  return <div className="ob-capability-copy"><p className="ob-kicker mb-3">0{index + 1} / {label}</p><h3 className="ob-story-title">{title}</h3><p className="ob-muted mt-3 leading-relaxed">{copy}</p></div>;
}

function TeachVisual() {
  return (
    <figure className="ob-teach-figure">
      <Frame title="Teach a Bot" label="Product concept">
        <div className="ob-teach-toolbar"><strong>Download an expense receipt</strong><span><Mic size={16} aria-hidden="true"/> Narration on</span><span className="ob-recording"><Circle size={12} fill="currentColor" aria-hidden="true"/> Recording</span></div>
        <div className="ob-teach-workspace">
          <aside className="ob-teach-nav"><strong><Layers3 size={17} aria-hidden="true"/> OpenBot</strong><span><MessageSquare size={16} aria-hidden="true"/> Chats</span><span><Link2 size={16} aria-hidden="true"/> Connections</span><span className="ob-selected"><Monitor size={16} aria-hidden="true"/> Teach a Bot</span></aside>
          <div className="ob-teach-browser">
            <div className="ob-product-browser"><Globe size={16} aria-hidden="true"/> Expense portal · example</div>
            <p className="ob-muted text-sm">Claims / Receipt review</p><strong className="text-lg">Harbor Hotel</strong>
            <div className="ob-teach-receipt"><ReceiptText size={27} aria-hidden="true"/><span><strong>Itemized hotel receipt</strong><br/>Team trip · $289.00</span></div>
            <FileLine label="Downloaded">Hotel receipt.pdf</FileLine>
          </div>
          <div className="ob-teach-notes">
            <p className="font-semibold">Captured steps</p>
            <ol><li>Open the expense claim.</li><li>Check for an itemized receipt.</li><li>Download the receipt for review.</li></ol>
            <ReviewLabel>Review skill before reuse</ReviewLabel>
          </div>
        </div>
      </Frame>
      <figcaption className="ob-teach-annotations">{['Name the task you’re demonstrating.', 'Narrate why you take each step.', 'Review the skill before reusing it.'].map((text, index) => <span key={text}><b>0{index + 1}</b>{text}</span>)}</figcaption>
    </figure>
  );
}

function BrowserVisual() {
  return <Frame title="Research coworker"><div className="ob-feature-browser"><div><p className="ob-product-prompt">Find the supplier’s delivery terms.</p><ActivityLine>Approved site opened</ActivityLine><Reply>I found the delivery window and saved the source.</Reply></div><div><p className="ob-product-browser"><Globe size={16} aria-hidden="true"/> Supplier portal · example</p><p className="my-3 font-semibold">Shipping & delivery</p><p className="ob-muted mb-3 text-sm">Standard delivery: 3–5 business days.</p><FileLine>Delivery terms.pdf</FileLine></div></div></Frame>;
}

function KnowledgeVisual() {
  return <Frame title="Company knowledge"><div className="ob-capability-ui"><p className="ob-product-prompt">Can a customer return an opened item?</p><Reply>Opened items can be returned within 30 days if all parts are included.</Reply><p className="ob-product-activity"><Folder size={16} aria-hidden="true"/> Approved sources</p><FileLine label="Page 3">Returns policy.pdf</FileLine><FileLine label="Section 2">Support handbook</FileLine></div></Frame>;
}

const ordersReport = 'data:text/csv;charset=utf-8,' + encodeURIComponent('Day,Orders\nMonday,4\nTuesday,7\nWednesday,5\nThursday,8\nFriday,6\n');

function ResultsVisual() {
  return <Frame title="Weekly orders report" label="Sample data"><div className="ob-capability-ui"><Chart/><table className="ob-results-data"><caption className="sr-only">Weekly order totals</caption><tbody><tr><th scope="row">Total orders</th><td>30</td></tr><tr><th scope="row">Busiest day</th><td>Thursday</td></tr></tbody></table><Button asChild variant="outline" className="ob-outline min-h-11"><a href={ordersReport} download="openbot-sample-orders.csv"><ArrowDownToLine aria-hidden="true"/> Download sample CSV</a></Button></div></Frame>;
}

function ScheduleVisual() {
  return <Frame title="Routines"><div className="ob-capability-ui"><p className="ob-product-feature-line"><CalendarDays size={21} aria-hidden="true"/><strong>Weekly order summary</strong></p><p className="ob-product-prompt">Every Monday at 9:00 a.m.</p><ActivityLine>Last run completed</ActivityLine><FileLine label="History">Order summary · Monday</FileLine><ReviewLabel>Notify team if an order is delayed</ReviewLabel></div></Frame>;
}

const sampleConnections = [
  ['Shared calendar', 'Read availability', CalendarDays],
  ['Company Drive', 'Read selected documents', Folder],
  ['Sales CRM', 'Read authorized lead records', Users],
] as const;

function ConnectionsVisual() {
  return <Frame title="Connections" label="Example accounts"><div className="ob-capability-ui">{sampleConnections.map(([name, permission, Icon]) => <div className="ob-connection-row" key={name}><span className="ob-icon"><Icon size={19} aria-hidden="true"/></span><div><strong>{name}</strong><p className="ob-muted">{permission}</p></div><span className="ob-badge">Connected</span></div>)}</div></Frame>;
}

function ApprovalsVisual() {
  const [status, setStatus] = useState<'pending' | 'approved' | 'rejected'>('pending');
  return (
    <Frame title="Approval request" label="Local simulation">
      <div className="ob-capability-ui">
        <p className="ob-product-feature-line"><Mail size={20} aria-hidden="true"/><strong>Send a follow-up to Northline Studio</strong></p>
        <details className="ob-review-details"><summary>Review draft</summary><p>Thanks for your enquiry. Would Thursday work for a short introductory call?</p></details>
        <p className="ob-product-review" role="status"><ShieldCheck size={17} aria-hidden="true"/>{status === 'pending' ? 'Awaiting approval. Nothing sent.' : `${status === 'approved' ? 'Approved' : 'Rejected'} in the demo. Nothing sent.`}</p>
        <div className="flex flex-wrap gap-2">
          <Button type="button" className="ob-primary min-h-11" aria-disabled={status !== 'pending'} onClick={() => { if (status === 'pending') setStatus('approved'); }}>Approve</Button>
          <Button type="button" className="ob-outline min-h-11" variant="outline" aria-disabled={status !== 'pending'} onClick={() => { if (status === 'pending') setStatus('rejected'); }}>Reject</Button>
          <Button type="button" className="ob-outline min-h-11" variant="outline" aria-disabled={status === 'pending'} onClick={() => setStatus('pending')}>Reset</Button>
        </div>
      </div>
    </Frame>
  );
}

const channels = [
  ['iOS', 'Review a draft', 'Draft ready for review.', Apple],
  ['Android', 'Check task status', 'Order summary complete.', Smartphone],
  ['Slack', 'Ask from a channel', 'I found two order exceptions.', Hash],
  ['Microsoft Teams', 'Get a team update', 'The weekly brief is ready.', Users],
] as const;

function ChannelsVisual() {
  return <div className="ob-channel-grid">{channels.map(([name, task, response, Icon], index) => <div key={name} className={`ob-channel-card ob-story-${roles[index].tone}`}><p><Icon size={21} aria-hidden="true"/><strong>{name}</strong></p><span className="ob-badge">Early Access</span><div className={`ob-channel-screen ${index < 2 ? 'ob-channel-phone' : ''}`}><p className="font-semibold">{task}</p><Reply>{response}</Reply></div></div>)}</div>;
}

export function WorkspaceStories() {
  return (
    <section className="ob-section ob-workspace-stories" aria-labelledby="ob-capability-title">
      <div className="ob-wrap">
        <StoryTitle id="ob-capability-title" label="Your AI workspace" intro="Give your AI coworkers the tools, knowledge and capabilities they need to complete useful work.">One workspace. <em>Endless possibilities.</em></StoryTitle>
        <article className="ob-capability-teach"><FeatureCopy index={0}/><TeachVisual/></article>
        <article className="ob-capability-split"><FeatureCopy index={1}/><div className="ob-feature-stage ob-story-blue"><BrowserVisual/></div></article>
        <div className="ob-capability-grid">
          {[KnowledgeVisual, ResultsVisual, ScheduleVisual, ConnectionsVisual].map((Visual, index) => <article className={`ob-capability-card ob-capability-card-${index}`} key={capabilities[index + 2][0]}><FeatureCopy index={index + 2}/><Visual/></article>)}
        </div>
        <article className="ob-capability-split ob-capability-approval"><FeatureCopy index={6}/><div className="ob-feature-stage ob-story-sand"><ApprovalsVisual/></div></article>
        <article className="ob-capability-channels"><FeatureCopy index={7}/><ChannelsVisual/></article>
        <p className="ob-muted mt-6 max-w-3xl text-sm leading-relaxed">These AMO AI concepts are based on OpenBot product examples. Features, channels, licensing and permissions depend on the deployment. Early Access channels aren’t included by default.</p>
      </div>
    </section>
  );
}
