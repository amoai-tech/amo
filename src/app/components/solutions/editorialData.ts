import { BarChart3, Bot, BriefcaseBusiness, LayoutGrid, MessageCircle, Network } from 'lucide-react';

export const solutions = [
  { name: 'AI Agents & Business Automation', short: 'AI agents', icon: Bot, tone: '#dce5dd', route: '/ai-agents', description: 'Give routine work to digital workers that can act across your tools.', example: 'Research an inquiry, qualify the lead and draft a proposal for approval.', tags: 'AI agents · Workflow automation · Human approval', window: 'Proposal workflow', rows: ['New inquiry captured', 'Company research complete', 'Proposal ready for review'] },
  { name: 'AI Assistants & Customer Experience', short: 'Customer service', icon: MessageCircle, tone: '#e8e4ee', route: '/chatbots', description: 'Help customers find the right products, services or answers faster.', example: 'Recommend apartments based on location, budget and preferences.', tags: 'AI chatbots · Copilots · Smart search', window: 'Property concierge', rows: ['Find a bright two-bedroom', '2 matching properties', 'Request a viewing'] },
  { name: 'WhatsApp & Conversational Commerce', short: 'Automation', icon: Network, tone: '#d9e9e0', route: '/whatsapp-ai', description: 'Turn everyday conversations into sales, appointments and bookings.', example: 'Answer a hotel inquiry and share available rooms for the requested dates.', tags: 'WhatsApp · Reservations · Payments', window: 'Guest reservations', rows: ['Do you have a room this weekend?', 'Garden Suite · 2 nights', 'Review booking options'] },
  { name: 'AI Sales, Marketing & CRM', short: 'Sales & CRM', icon: BriefcaseBusiness, tone: '#eee4d4', route: '/sales-crm', description: 'Keep sales opportunities organized and follow up with the right message.', example: 'Qualify inbound leads and prepare personalized outreach for a team to review.', tags: 'Lead qualification · CRM · Marketing automation', window: 'Sales pipeline', rows: ['New inquiries', 'Qualified opportunities', 'Follow-up drafted'] },
  { name: 'AI Business Intelligence & Knowledge', short: 'Business intelligence', icon: BarChart3, tone: '#dde7e8', route: null, description: 'Turn business data and documents into useful answers and reports.', example: 'Identify underperforming product categories using company sales data.', tags: 'Knowledge assistants · Analytics · Document intelligence', window: 'Business intelligence', rows: ['Sales by product category', 'Two categories below target', 'View supporting data'] },
  { name: 'Custom AI Applications & MVPs', short: 'Applications', icon: LayoutGrid, tone: '#eaded5', route: '/mvp-v2', description: 'Build intelligent websites, SaaS products and internal applications.', example: 'Launch a travel planner with personalized itineraries and interactive maps.', tags: 'AI websites · SaaS · MVPs · E-commerce', window: 'Travel planner', rows: ['Your weekend itinerary', 'Explore the waterfront', 'Save your route'] },
] as const;

export const workflows = [
  { name: 'Sales', request: 'Find new leads and prepare follow-up messages.', steps: ['Capture new inquiries', 'Qualify potential customers', 'Draft personalized follow-ups', 'Update the CRM after approval'], tools: ['Web forms', 'CRM', 'Email'], benefit: 'More organized sales opportunities', metric: 'Leads qualified', review: 'A salesperson reviews the drafts before anything goes out.' },
  { name: 'Customer support', request: 'Help customers get answers without waiting for a support rep.', steps: ['Read the customer’s question', 'Find the relevant policy', 'Answer routine questions', 'Escalate sensitive cases with context'], tools: ['Help center', 'Shared inbox', 'Ticketing'], benefit: 'Faster answers for routine questions', metric: 'Routine inquiries resolved', review: 'A support rep handles exceptions, refunds and sensitive requests.' },
  { name: 'Operations', request: 'Process supplier invoices without retyping the details.', steps: ['Collect incoming invoices', 'Extract amounts and due dates', 'Flag duplicates and exceptions', 'Send approved records to accounting'], tools: ['Email', 'Document storage', 'Accounting'], benefit: 'Less manual data entry', metric: 'Invoices processed', review: 'Finance approves flagged records. The workflow does not initiate payments.' },
  { name: 'Company knowledge', request: 'Find the current onboarding policy and summarize it for a new hire.', steps: ['Search permitted company documents', 'Retrieve the latest policy', 'Summarize it with source links', 'Flag any gaps for the document owner'], tools: ['Shared drive', 'Knowledge base', 'Internal chat'], benefit: 'Answers grounded in company information', metric: 'Questions answered with sources', review: 'Document owners control access and review gaps in the source material.' },
] as const;

export const industries = [
  ['fashion', 'Fashion & luxury', 'Guide shoppers to pieces that match their style.', '/industries/fashion', 'A designer adjusting a tailored coat in a fashion atelier'],
  ['travel', 'Travel & hospitality', 'Answer guest questions and automate bookings.', '/industries/travel', 'A coastal hotel terrace overlooking the Mediterranean'],
  ['real-estate', 'Real estate', 'Match buyers to properties and qualify inquiries.', null, 'A warm modern living room overlooking green hills'],
  ['commerce', 'E-commerce', 'Recommend products and answer buying questions.', '/industries/e-commerce', 'Glass skincare products on a limestone tabletop'],
  ['services', 'Professional services', 'Help teams find knowledge and prepare client work.', null, 'Two professionals reviewing a document together'],
  ['startups', 'Startups & SaaS', 'Prototype an intelligent feature before scaling it.', null, 'A startup team working on a product prototype'],
] as const;

export const process = [
  ['Discover', 'Understand your business, customers and current bottlenecks.', 'Prioritized opportunity brief'],
  ['Design', 'Define the workflow, approval points and what success looks like.', 'Workflow prototype and success measures'],
  ['Build', 'Develop, integrate and test the solution with your team.', 'Tested implementation and rollout plan'],
  ['Optimize', 'Track the results and improve what’s working.', 'Performance review and improvement plan'],
] as const;

export const externalStories = [
  ['Synthesia', 'Customer support automation', 'Managed a 690% spike in customer contact without increasing headcount.', 'Intercom', 'https://www.intercom.com/customers/synthesia'],
  ['Reckitt', 'AI tools for marketing and innovation', 'Cut time spent on everyday marketing tasks by up to 70%.', 'BCG', 'https://www.bcg.com/x/mark-your-moment/global-consumer-goods-leader-finds-efficiency-gains-with-genai-platform'],
  ['Rio Tinto', 'AI scheduling', 'More than doubled scheduler productivity.', 'BCG', 'https://www.bcg.com/x/mark-your-moment/how-an-iron-ore-producer-modernized-mining-operations-with-ai'],
  ['PHOENIX Group', 'AI for wholesale operations', 'Improved service across 29 countries.', 'BCG', 'https://www.bcg.com/about/client-impact/how-gen-ai-transformed-operations-for-pharma-wholesale-leader'],
  ['Anthropic', 'AI customer support', 'Reached a 50.8% Fin resolution rate in just over a month.', 'Intercom', 'https://www.intercom.com/customers/anthropic'],
] as const;

export const faq = [
  ['What AI solutions does AMO AI build?', 'We build AI agents, customer assistants, workflow automations, knowledge tools and custom applications. We start with the task you need to improve, then pick the right approach.'],
  ['What is the difference between an AI agent and a chatbot?', 'A chatbot primarily answers questions. An agent can carry out a sequence of tasks, such as qualifying a lead and drafting a follow-up, with human approval wherever it matters.'],
  ['Can AI connect to my existing business software?', 'Often, yes. We check which APIs and permissions your tools offer before proposing an integration.'],
  ['Can we start with one workflow?', 'Yes. A single, measurable workflow is a useful way to test value and learn before expanding to other parts of the business.'],
  ['How long does an AI project take?', 'Timing depends on the scope, data readiness, integrations and testing requirements. During discovery, we identify what can be piloted first and agree on milestones.'],
  ['How much does an AI solution cost?', 'Cost depends on the work involved and how the system will be operated. Discovery separates implementation costs from ongoing software and support costs.'],
  ['How do you protect company and customer information?', 'We plan around access controls, data minimization, retention and approval requirements. Specific safeguards and vendor choices depend on the project and the data involved.'],
  ['Do you provide ongoing support?', 'We can scope monitoring, maintenance and improvements as part of the project. We agree on who owns each responsibility before launch.'],
] as const;

export const catalog = {
  Core: [
    ['AI customer service', 'Answer routine customer questions.'], ['AI sales agents', 'Qualify leads and draft follow-ups.'],
    ['AI website assistants', 'Help visitors find relevant services.'], ['WhatsApp automation', 'Manage inquiries, bookings and orders.'],
    ['AI CRM', 'Organize customers and sales opportunities.'], ['Workflow automation', 'Connect repetitive business tasks.'],
    ['AI knowledge assistants', 'Search company documents conversationally.'], ['AI document processing', 'Extract details from invoices and forms.'],
    ['AI appointment booking', 'Schedule appointments and reminders.'], ['AI e-commerce assistants', 'Recommend products and answer questions.'],
    ['AI MVP development', 'Build and validate a new business idea.'], ['AI-powered websites', 'Add intelligent features to existing sites.'],
    ['AI marketing automation', 'Personalize campaigns and outreach.'], ['AI content production', 'Prepare drafts for product and marketing content.'],
  ],
  Advanced: [
    ['AI voice agents', 'Handle telephone inquiries.'], ['Multi-agent systems', 'Coordinate specialized digital workers.'],
    ['Generative UI', 'Display interactive cards, maps and forms.'], ['Predictive analytics', 'Forecast sales or customer demand.'],
    ['AI reporting', 'Summarize business performance.'], ['AI recommendation engines', 'Personalize customer experiences.'],
    ['AI search optimization', 'Improve discoverability in AI search.'], ['AI operational dashboards', 'Monitor workflows and performance.'],
    ['Human approval workflows', 'Review sensitive actions before execution.'], ['AI integrations', 'Connect existing business software.'],
  ],
} as const;
