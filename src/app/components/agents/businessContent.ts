export const roles = [
  ['sales', 'Sales Agent', 'Qualify leads, prepare proposals and follow up with customers.', 'Review new enquiries and draft personalized follow-ups.'],
  ['marketing', 'Marketing Agent', 'Research competitors, plan campaigns and draft content.', 'Prepare next month’s social media plan.'],
  ['support', 'Customer Support Agent', 'Organize customer requests and flag complicated issues for staff.', 'Check an order and draft a response using the store’s policy.'],
  ['research', 'Research Agent', 'Collect information, compare options and summarize what you find.', 'Compare ten competitors and identify gaps in their services.'],
  ['operations', 'Operations Agent', 'Keep routine tasks moving across your existing tools.', 'Flag delayed orders and prepare a notice for the team.'],
  ['finance', 'Finance Agent', 'Organize invoices, review expenses and prepare summaries.', 'Identify overdue invoices and draft reminders for approval.'],
  ['analytics', 'Reporting & Analytics Agent', 'Turn business data into useful reports, charts and insights.', 'Prepare a weekly summary of sales and enquiries.'],
  ['documents', 'Document Agent', 'Extract useful details from documents and organize records.', 'Prepare supplier invoice details for accounting review.'],
] as const;

export const demos = [
  { id: 'sales', name: 'Sales', prompt: 'Review new customer enquiries and prepare follow-ups.', steps: ['Read sample customer records', 'Identify leads that need attention', 'Prepare draft follow-up emails'], metrics: [['Leads reviewed', 24], ['Drafts prepared', 8]], rows: [['Website enquiries', 12], ['Referrals', 7], ['Direct emails', 5]], report: 'Eight follow-up drafts are ready. Review the wording and recipients before anything is sent.' },
  { id: 'marketing', name: 'Marketing', prompt: 'Prepare next month’s social media plan using our campaign brief.', steps: ['Read the approved campaign brief', 'Group ideas by campaign theme', 'Draft a publishing calendar'], metrics: [['Post ideas', 12], ['Campaign themes', 3]], rows: [['Product education', 5], ['Customer stories', 4], ['Behind the scenes', 3]], report: 'The calendar includes twelve draft ideas. A campaign owner can review the themes before scheduling.' },
  { id: 'research', name: 'Research', prompt: 'Compare ten competitors and identify gaps in their services.', steps: ['Open the sample source list', 'Compare service categories', 'Draft findings with source notes'], metrics: [['Profiles reviewed', 10], ['Gaps flagged', 3]], rows: [['Offer online booking', 6], ['List service prices', 4], ['Offer weekend support', 2]], report: 'Weekend support looks uncommon in this sample. Check source notes before treating it as an opportunity.' },
  { id: 'operations', name: 'Operations', prompt: 'Review outstanding orders and flag delays that need attention.', steps: ['Read the sample order export', 'Check dates against the dispatch rules', 'Draft an internal handoff note'], metrics: [['Orders reviewed', 18], ['Delays flagged', 4]], rows: [['On schedule', 10], ['Waiting on supplier', 4], ['Delayed', 4]], report: 'Four delayed orders are flagged for staff. The handoff includes order references and suggested next steps.' },
  { id: 'finance', name: 'Finance', prompt: 'Find overdue invoices and prepare reminders for review.', steps: ['Read the sample invoice register', 'Check due dates and payment status', 'Prepare reminder drafts'], metrics: [['Invoices reviewed', 16], ['Reminders drafted', 5]], rows: [['Current', 11], ['Overdue 1–30 days', 3], ['Overdue over 30 days', 2]], report: 'Five sample reminders are ready. Confirm payment status and recipients before sending.' },
] as const;

export const features = [
  ['Planning', 'Break a request into manageable steps.', 'Plan a product launch.'],
  ['Business knowledge', 'Search approved company information.', 'Find the current return policy.'],
  ['Connected tools', 'Use the business software you authorize.', 'Look up a customer record.'],
  ['Relevant context', 'Retain useful context when memory is configured.', 'Pick up where competitor research left off.'],
  ['Repeatable workflows', 'Follow consistent steps for routine tasks.', 'Process a new customer enquiry.'],
  ['Multiple agents', 'Combine specialized assistants only when it helps.', 'Research and prepare a proposal.'],
  ['Scheduled tasks', 'Run recurring work when configured.', 'Prepare Monday’s sales report.'],
  ['Document processing', 'Extract information and organize records.', 'Read supplier invoice details.'],
  ['Interactive results', 'Present useful charts, tables and forms.', 'Compare weekly sales performance.'],
  ['Human approvals', 'Ask a person before a sensitive action proceeds.', 'Review a refund before issuing it.'],
  ['Activity history', 'Review recorded steps and outcomes.', 'Check which follow-ups were sent.'],
  ['Flexible AI models', 'Choose a model to suit the task.', 'Use different models for research and analysis.'],
] as const;

export const industries = [
  ['Real estate', 'Qualify enquiries and prepare viewing requests.', 'estate'],
  ['Fashion', 'Plan campaigns and organize collection materials.', 'fashion'],
  ['E-commerce', 'Answer product questions and flag order exceptions.', 'retail'],
  ['Travel', 'Research experiences and prepare itineraries.', 'travel'],
  ['Finance', 'Organize invoice data and draft reports.', 'finance'],
  ['Professional services', 'Prepare client proposals and summarize documents.', 'professional'],
  ['Marketing agencies', 'Research competitors and prepare client reports.', 'professional'],
  ['Startups', 'Compare ideas and help new users get started.', 'startup'],
] as const;

export const tools = [
  ['Supabase', 'Customer records and business information', 'supabase'],
  ['Cloudinary', 'Images, videos and creative assets', 'cloudinary'],
  ['Stripe', 'Payment and subscription information', 'stripe'],
  ['WhatsApp', 'Customer messages in supported formats', 'whatsapp'],
  ['Email', 'Drafts, handoffs and approved communications', null],
] as const;

export const process = [
  ['Discover', 'Pick a real task your team does today.'],
  ['Plan', 'Agree on scope, approved sources and review rules.'],
  ['Build & Test', 'Test sample cases, exceptions and handoffs with your team.'],
  ['Launch', 'Train your team and agree on ongoing support.'],
] as const;

export const faqs = [
  ['Do I need more than one agent?', 'Usually one well-scoped task is the right starting point. We only introduce more agents if separate responsibilities make the work easier to manage.'],
  ['Can it work with the tools we already use?', 'We check compatibility, access permissions and data quality during discovery. Each connection is scoped and tested individually.'],
  ['Can I review actions before they happen?', 'Yes. We can configure approval checkpoints for sensitive actions and test what happens when a person approves, declines or asks for changes.'],
  ['What does a project cost, and how long does it take?', 'We propose a quote and schedule after we understand the work, the software involved and the review requirements.'],
  ['What support is available after launch?', 'We agree on training and handoff before launch. Ongoing monitoring, maintenance and improvements can be scoped separately.'],
] as const;
