import {
  BarChart3, BriefcaseBusiness, CalendarDays, ChartNoAxesCombined, CircleDollarSign,
  ClipboardCheck, Database, FileText, Globe2, Headphones, House, Layers3, Mail,
  Megaphone, MessagesSquare, Package, Search, Shirt, ShoppingBag, Users,
} from 'lucide-react';

export const coworkers = [
  { name: 'Sales', icon: ChartNoAxesCombined, benefit: 'Organize leads and prepare follow-ups.', example: 'Review new enquiries and draft personalized emails for approval.', preview: ['Lead pipeline', 'Northline Studio', 'Follow-up drafted'] },
  { name: 'Marketing', icon: Megaphone, benefit: 'Research competitors and plan campaigns.', example: 'Prepare a monthly content calendar for your products.', preview: ['Campaign calendar', 'Product spotlight', 'Week 2'] },
  { name: 'Support', icon: Headphones, benefit: 'Find answers and draft replies.', example: 'Summarize unanswered support tickets for staff review.', preview: ['Support inbox', 'Delivery question', 'Reply drafted'] },
  { name: 'Operations', icon: Package, benefit: 'Organize documents, orders and tasks.', example: 'Prepare a daily summary of outstanding orders.', preview: ['Order overview', 'Order #1042', 'Needs attention'] },
  { name: 'Research', icon: Search, benefit: 'Compare information and prepare reports.', example: 'Compare ten competitors and summarize their services.', preview: ['Market comparison', 'Service coverage', 'Sources attached'] },
  { name: 'Finance', icon: CircleDollarSign, benefit: 'Organize invoices and prepare summaries.', example: 'Identify overdue invoices and draft reminders for review.', preview: ['Invoice tracker', 'Invoice #2068', 'Overdue'] },
];

export const scenarios = [
  { id: 'sales', label: 'Sales', prompt: 'Review new leads and draft follow-ups for the most promising ones.', response: 'I found two leads that match your criteria and drafted a follow-up for each.', steps: ['Checked sample CRM records', 'Prioritized the leads', 'Prepared email drafts'], result: 'Lead follow-ups', rows: [['Northline Studio', 'Introductory call'], ['Fern & Field', 'Product walkthrough']], action: 'Send follow-up emails' },
  { id: 'marketing', label: 'Marketing', prompt: 'Create a two-week content plan for our spring collection.', response: 'I prepared two campaign ideas using the sample brand guide.', steps: ['Reviewed the brand guide', 'Mapped campaign topics', 'Prepared the calendar'], result: 'Spring content plan', rows: [['Week 1', 'Behind the collection'], ['Week 2', 'Product spotlight']], action: 'Add drafts to the content calendar' },
  { id: 'operations', label: 'Operations', prompt: 'Summarize outstanding orders and flag any that need attention.', response: 'Two orders need a closer look. I drafted a handoff for the operations team.', steps: ['Checked sample order records', 'Grouped exceptions', 'Drafted the handoff'], result: 'Outstanding order summary', rows: [['Order #1042', 'Confirm inventory'], ['Order #1048', 'Check shipping date']], action: 'Share the handoff with operations' },
  { id: 'research', label: 'Research', prompt: 'Compare sample competitors and summarize their service offerings.', response: 'I compared two fictional providers and noted what to verify next.', steps: ['Reviewed the sample source notes', 'Compared offerings', 'Prepared a research summary'], result: 'Competitor comparison', rows: [['Harbor & Co.', 'Setup and training'], ['Juniper Works', 'Monthly support']], action: 'Share the comparison with the team' },
];

export const industries = [
  { id: 'estate', label: 'Real estate', icon: House, title: 'Property concierge', problem: 'Teams spend time rechecking listings and answering similar enquiries.', solution: 'Give staff a single place to find and compare suitable properties.', prompt: 'Find two-bedroom apartments within my budget and compare the best options.', result: 'A shortlist with prices and trade-offs, plus an option to request a viewing if scheduling is connected.', preview: ['Property shortlist', 'Maple Court · 2 bedrooms', 'Viewing to confirm'] },
  { id: 'fashion', label: 'Fashion', icon: Shirt, title: 'Creative workspace', problem: 'Campaign direction and asset requirements get scattered across tools.', solution: 'Turn collection notes into a brief the creative team can review together.', prompt: 'Prepare a launch brief, moodboard and asset checklist for our spring collection.', result: 'A campaign brief, visual references and an asset checklist ready for feedback.', preview: ['Spring collection', 'Campaign moodboard', 'Ready for feedback'] },
  { id: 'tourism', label: 'Tourism', icon: Globe2, title: 'Travel concierge', problem: 'It takes time to turn guest preferences into a realistic itinerary.', solution: 'Help staff plan trips using approved places and up-to-date local information.', prompt: 'Plan three days in Lisbon with walkable routes and time for local markets.', result: 'A three-day itinerary with selected places grouped by neighborhood.', preview: ['Lisbon itinerary', 'Day 1 · Alfama', 'Selected places'] },
  { id: 'commerce', label: 'E-commerce', icon: ShoppingBag, title: 'Shopping assistant', problem: 'Shoppers have to read multiple product pages to see what fits.', solution: 'Compare products using approved catalog and inventory data.', prompt: 'Compare in-stock carry-on bags under $200 for a weekend trip.', result: 'A side-by-side comparison of size, price and availability.', preview: ['Carry-on comparison', 'Weekend Carryall', 'In stock · sample'] },
  { id: 'professional', label: 'Professional services', icon: BriefcaseBusiness, title: 'Office assistant', problem: 'Creating proposals means finding templates and re-entering project notes.', solution: 'Draft proposals from approved templates and discovery notes.', prompt: 'Draft a proposal for a three-month advisory engagement.', result: 'An editable scope, deliverables and next steps for the account lead to review.', preview: ['Advisory proposal', 'Scope & deliverables', 'Draft for review'] },
];

export const tools = [
  ['Email', Mail], ['Calendar', CalendarDays], ['CRM', Users], ['Documents', FileText],
  ['Database', Database], ['Messaging', MessagesSquare], ['Commerce', ShoppingBag], ['Analytics', BarChart3],
] as const;

export const packages = [
  { title: 'AI Starter', icon: ClipboardCheck, copy: 'Start with one assistant for a clearly defined task.', items: ['One role-based assistant', 'One focused workflow', 'Setup and team walkthrough'] },
  { title: 'AI Team', icon: Users, copy: 'Bring several assistants and shared workflows into one workspace.', items: ['Multiple specialized assistants', 'Shared knowledge and connected tools', 'Team permissions and review rules'] },
  { title: 'AI Platform', icon: Layers3, copy: 'Build a custom application around how your business operates.', items: ['Custom interfaces and workflows', 'Scoped integrations and deployment', 'Launch and support planning'] },
];

export const faqs = [
  ['Do I need technical expertise?', 'No. We help scope and set up the workspace and explain how to use it.'],
  ['Can I start with one assistant?', 'Yes. Start with a focused use case and expand after evaluating it.'],
  ['Will it work with my software?', 'We assess available APIs, permissions and integration options during discovery.'],
  ['Can I customize the branding?', 'The MIT-licensed OpenBot application template supports customization. We confirm branding and commercial deployment terms for your setup before implementation. CopilotKit Intelligence is licensed separately.'],
  ['How much does it cost?', 'We quote based on scope, integrations and deployment. Licensing, hosting and model usage may be additional.'],
  ['Can AI take actions without my approval?', 'We configure permitted actions and review rules based on the agreed workflow.'],
];
