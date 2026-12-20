export const applicationTypes = [
  { id: 'saas', category: 'Software products', title: 'AI SaaS Platforms', copy: 'Build a product customers can sign up for and use through a subscription.', features: 'Accounts · Subscriptions · AI assistants', example: 'A business planning tool for entrepreneurs.', screen: 'Founder workspace', rows: [['Market research', 'Completed'], ['Business plan', 'In review'], ['Launch checklist', 'Next up']] },
  { id: 'portal', category: 'Customer experience', title: 'Customer & Client Portals', copy: 'Give customers one place for documents, updates and decisions.', features: 'Documents · Messages · Approvals', example: 'A creative agency lets clients review and approve designs online.', screen: 'Client portal', rows: [['Brand guidelines', 'Approved'], ['Homepage designs', 'In review'], ['Next milestone', 'Friday']] },
  { id: 'crm', category: 'Sales & marketing', title: 'AI CRM & Sales Applications', copy: 'Organize customer records and keep opportunities from slipping through the cracks.', features: 'Lead records · Pipeline · Email drafts', example: 'A property agency tracks enquiries and prepares follow-ups.', screen: 'Sales pipeline', rows: [['Northline Studio', 'New enquiry'], ['Harbor Group', 'Proposal requested'], ['Fern & Field', 'Follow-up needed']] },
  { id: 'booking', category: 'Reservations', title: 'Booking & Scheduling Platforms', copy: 'Make it easier to reserve services, appointments and experiences.', features: 'Calendars · Reminders · Deposits', example: 'A salon manages appointments and collects a deposit.', screen: 'Appointment calendar', rows: [['10:30 AM', 'Consultation'], ['1:00 PM', 'Available'], ['3:30 PM', 'Available']] },
  { id: 'market', category: 'Digital marketplaces', title: 'Marketplaces & Discovery Apps', copy: 'Connect people to products, properties or experiences that fit their needs.', features: 'Listings · Search · Maps', example: 'Renters describe what they want and get a property shortlist.', screen: 'Property discovery', rows: [['Garden Residence', '$750/mo'], ['City Apartment', '$690/mo']], photo: 'whatsapp/apartment.webp' },
  { id: 'shop', category: 'Online shopping', title: 'Intelligent E-commerce Apps', copy: 'Help customers find the right items and complete a purchase.', features: 'Catalogs · Recommendations · Checkout', example: 'A fashion store suggests outfits based on shopper preferences.', screen: 'Style finder', rows: [['Linen blazer', '$110'], ['Black midi dress', '$128']], photo: 'solutions-stack/blazer.webp' },
  { id: 'operations', category: 'Business operations', title: 'Internal Business Applications', copy: 'Replace disconnected spreadsheets with one place to do the work.', features: 'Records · Tasks · Workflow approvals', example: 'A distributor tracks inventory, orders and delivery issues.', screen: 'Fulfilment queue', rows: [['Order #1048', 'Ready'], ['Order #1052', 'Needs review'], ['Order #1064', 'Open']] },
  { id: 'analytics', category: 'Business intelligence', title: 'Analytics & Reporting Apps', copy: 'Turn business activity into readable reports and useful decisions.', features: 'Dashboards · Analysis · Scheduled reports', example: 'An owner asks which products performed best this month.', screen: 'Operations overview', rows: [['Completed', '256'], ['Awaiting review', '40'], ['Open requests', '24']] },
  { id: 'research', category: 'Knowledge & research', title: 'AI Research & Document Apps', copy: 'Search documents and extract the information your team needs.', features: 'Document search · Citations · Extraction', example: 'A consultancy compares competitors and prepares a client brief.', screen: 'Research library', rows: [['Market overview', 'Source 01'], ['Pricing comparison', 'Source 02'], ['Summary draft', 'For review']] },
  { id: 'workspace', category: 'Digital coworkers', title: 'Custom AI Workspaces', copy: 'Bring specialized assistants, business tools and shared knowledge together.', features: 'AI agents · Workflows · Human approvals', example: 'An agency builds a workspace for research and content planning.', screen: 'AI team workspace', rows: [['Research assistant', 'Sources ready'], ['Content assistant', 'Draft ready'], ['Approval queue', '1 item']] },
] as const;

export const studio = [
  { id: 'crm', label: 'CRM', prompt: 'Show me the sales opportunities that need attention.', title: 'Prioritized customer enquiries', rows: [['Northline Studio', 'New enquiry'], ['Harbor Group', 'Proposal requested'], ['Fern & Field', 'Follow-up needed']], action: 'Review a sample follow-up', answer: 'The assistant sorted the sample enquiries by next step. Select a customer to see a draft.' },
  { id: 'market', label: 'Marketplace', prompt: 'Find a two-bedroom rental near the park for under $800.', title: 'Two matching properties', rows: [['Garden Residence', '$750/mo · Near the park'], ['City Apartment', '$690/mo · Near transit']], action: 'Review a sample viewing request', answer: 'The shortlist matches the sample budget. Select a listing or map pin.' },
  { id: 'booking', label: 'Booking', prompt: 'Show me consultation times for next week.', title: 'Sample calendar availability', rows: [['Tuesday · 10:30 AM', '30-minute consultation'], ['Thursday · 1:00 PM', '30-minute consultation'], ['Friday · 3:30 PM', '30-minute consultation']], action: 'Review a sample booking request', answer: 'Choose a fictional time. No calendar is connected.' },
  { id: 'analytics', label: 'Analytics', prompt: 'Which requests still need attention?', title: 'Request status breakdown', rows: [['Completed', '256 requests'], ['Awaiting review', '40 requests'], ['Open', '24 requests']], action: 'Review a sample report', answer: 'Select a status to focus the sample report on that group.' },
  { id: 'research', label: 'Research', prompt: 'Summarize our approved competitor notes and include the sources.', title: 'Competitor research sources', rows: [['Market overview', 'Source 01 · Internal brief'], ['Pricing comparison', 'Source 02 · Sample notes'], ['Service coverage', 'Source 03 · Research memo']], action: 'Review a sample research brief', answer: 'Select a fictional source to see how a report could cite it.' },
] as const;

export const capabilities = [
  ['Interactive AI assistant', 'Ask the app to prepare a sales report.'], ['Intelligent search', 'Find products using everyday language.'],
  ['Recommendations', 'Shortlist suitable properties or travel experiences.'], ['User accounts', 'Let customers manage their own profiles and orders.'],
  ['Payments', 'Accept subscriptions, deposits or purchases.'], ['Interactive maps', 'Explore properties and nearby places.'],
  ['Smart forms', 'Ask follow-up questions based on previous answers.'], ['Document processing', 'Extract invoice details for a person to review.'],
  ['Business dashboards', 'See how sales or requests are changing.'], ['Automated workflows', 'Prepare reminders or send confirmed booking updates.'],
  ['Human approvals', 'Review sensitive changes before they happen.'], ['Team permissions', 'Choose which records each role can access.'],
] as const;

export const reports = [
  { label: 'Sample month A', weeks: [48, 60, 68, 80], review: 40, open: 24 },
  { label: 'Sample month B', weeks: [41, 54, 61, 72], review: 32, open: 20 },
] as const;

export const development = [
  ['Discover', 'A brief that defines the problem, users and first release.'],
  ['Design', 'A prototype your team can review before we build.'],
  ['Build', 'Working software and the integrations agreed in scope.'],
  ['Test', 'User feedback, permission checks and fixes before release.'],
  ['Launch', 'Deployment, handoff and an agreed support plan.'],
] as const;

export const packages = [
  ['AI MVP', 'Validate a new product idea with a focused first release.', 'A founder tests a research assistant with pilot users.'],
  ['Business Application', 'Replace manual work with a tool that fits your team.', 'An agency gives clients a portal for reviews and approvals.'],
  ['Custom AI Platform', 'Build a product or workspace around multiple connected workflows.', 'A team launches a branded workspace with several assistants and review steps.'],
] as const;

export const faqs = [
  ['What’s the difference between a website and a web app?', 'A website usually explains what you offer. A web app lets customers or staff do something, such as book an appointment, review documents or manage a project.'],
  ['Can you add AI to our existing software?', 'Possibly. We review how your software handles data, permissions and integrations before recommending an extension or a new build.'],
  ['How much does a project cost, and how long does it take?', 'We quote by project. The schedule and cost depend on the first release, integrations and testing, and are agreed before development.'],
  ['Who can access our information?', 'We define roles and approved data sources with your team. Access and approval rules have to be configured and tested for each deployment.'],
  ['Can you support the app after launch?', 'We agree on training, handoff and support during planning. Ongoing monitoring, maintenance and improvements can be scoped separately.'],
] as const;
