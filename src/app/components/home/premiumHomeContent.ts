export const services = [
  { title: 'AI Agents & Digital Workers', category: 'Intelligent workforce', copy: 'Give your team assistants that research, analyze and prepare work for review.', example: 'A sales agent researches prospects and prepares personalized proposals.', tags: 'Research · Workflows · Approvals', to: '/agents', visual: 'agents' },
  { title: 'AI Web Applications', category: 'Custom software', copy: 'Build the software your business needs, from customer portals to SaaS products.', example: 'A property marketplace matches renters to listings and prepares viewing requests.', tags: 'Dashboards · SaaS · Portals', to: '/web-apps', visual: 'app' },
  { title: 'AI Chatbots & Copilots', category: 'Customer experience', copy: 'Help customers find answers, compare options and take the next step.', example: 'A fashion store helps a shopper find an outfit through conversation.', tags: 'Search · Support · Recommendations', to: '/services/chatbot', visual: 'chat' },
  { title: 'WhatsApp AI Automation', category: 'Connected communication', copy: 'Handle routine messages, booking requests and follow-ups in WhatsApp.', example: 'A boutique hotel collects a reservation request from a guest.', tags: 'Messaging · Booking · Lead capture', to: '/whatsapp-ai', visual: 'phone' },
  { title: 'AI Sales & Workflow Automation', category: 'Business growth', copy: 'Connect your tools so routine work doesn’t have to move by hand.', example: 'Route a new enquiry to the sales pipeline and draft a follow-up.', tags: 'CRM · n8n · Reporting', to: '/sales-crm', visual: 'crm' },
  { title: 'AI Website Design', category: 'Digital experiences', copy: 'Create a polished website that helps visitors find the right service.', example: 'A consultancy guides visitors to a service based on what they need.', tags: 'Web design · UX · AI integration', to: '/web-design', visual: 'site' },
] as const;

export const industries = [
  ['Fashion & Luxury', 'Build a creative workspace for campaign research and assets.', 'fashion', '/industries/fashion'],
  ['Real Estate', 'Help property seekers shortlist listings and request viewings.', 'estate', '/whatsapp-ai'],
  ['E-commerce', 'Help shoppers compare products and check on orders.', 'retail', '/industries/e-commerce'],
  ['Travel & Hospitality', 'Answer guest questions and prepare reservations.', 'travel', '/industries/travel'],
  ['Startups & SaaS', 'Test an idea with a focused first release.', 'startup', '/mvp-builder'],
  ['Professional Services', 'Make client reviews and document handoffs easier.', 'professional', '/web-apps'],
] as const;

export const projects = [
  { title: 'MDE AI', field: 'Real estate & discovery', status: 'Concept', visual: 'estate', problem: 'Property seekers often search across disconnected listings.', solution: 'Explore how conversational search, a property shortlist and a map could work in one interface.', to: '#home-workspace' },
  { title: 'iPix', field: 'Fashion & creative planning', status: 'Documented concept', visual: 'fashion', problem: 'Creative planning gets scattered across briefs, folders and messages.', solution: 'A documented concept for organizing brand direction, shoot ideas and creative assets.', to: '#home-workspace' },
  { title: 'StartupAI', field: 'Business strategy', status: 'Portfolio project', visual: 'startup', problem: 'Founders need to turn scattered research into an actionable plan.', solution: 'A portfolio project focused on market research, strategy and founder workflows.', to: '/projects#startupai' },
] as const;

export const scenarios = [
  { id: 'sales', tab: 'Sales', prompt: 'Which customers should I follow up with today?', title: 'Sales opportunities', metrics: [['New enquiries', 12], ['Follow-ups due', 5], ['Proposals to review', 3]], rows: [['Northline Studio', 'New enquiry'], ['Harbor Group', 'Proposal requested'], ['Fern & Field', 'Follow-up due']], action: 'Prepare follow-up drafts', result: 'Sample follow-up drafts are ready for review.' },
  { id: 'estate', tab: 'Real Estate', prompt: 'Find two-bedroom homes under $800 near transit.', title: 'Property shortlist', metrics: [['Sample listings', 2], ['Bedrooms', 2], ['Max budget', 800]], rows: [['Garden Residence', '$750/mo · Near the park'], ['City Apartment', '$690/mo · Near transit']], action: 'Prepare a viewing request', result: 'Sample viewing request drafted. No booking was made.' },
  { id: 'support', tab: 'Customer Support', prompt: 'Check order #2048 and prepare a reply about delivery.', title: 'Customer support desk', metrics: [['Sample open cases', 9], ['Need a person', 2], ['Draft responses', 4]], rows: [['Order #2048', 'Dispatched in sample data'], ['Return #1057', 'Staff review needed']], action: 'Prepare a support reply', result: 'A sample reply based on the fictional order is ready.' },
  { id: 'research', tab: 'Research', prompt: 'Summarize our competitor notes and show your sources.', title: 'Competitor research brief', metrics: [['Profiles reviewed', 10], ['Themes found', 3], ['Source notes', 6]], rows: [['Market overview', 'Internal brief'], ['Pricing comparison', 'Sample source notes'], ['Service coverage', 'Research memo']], action: 'Prepare a research brief', result: 'A sample brief with source notes is ready for review.' },
  { id: 'operations', tab: 'Operations', prompt: 'Which orders need attention before Friday?', title: 'Operations queue', metrics: [['Orders checked', 18], ['Delayed', 4], ['Ready', 10]], rows: [['Order #1048', 'Ready for dispatch'], ['Order #1052', 'Waiting on supplier'], ['Order #1064', 'Review delay']], action: 'Prepare an operations handoff', result: 'A sample handoff with the affected orders is ready.' },
] as const;

export const stages = [
  ['Discover', 'Understand your business and identify the first problem to solve.', 'Business assessment'],
  ['Strategize', 'Choose what to build first and agree on the scope.', 'Implementation roadmap'],
  ['Design', 'Review how the application will look and work.', 'Designs and interactive prototype'],
  ['Develop', 'Build and test the application and agreed integrations.', 'Working software'],
  ['Launch', 'Deploy, train your team and agree on support.', 'Production application and handoff'],
] as const;

export const faqs = [
  ['What types of AI solutions do you build?', 'We build custom applications, task-focused AI agents, chatbots, WhatsApp tools, connected workflows and intelligent websites. We can start with one customer or staff task.'],
  ['Can AI be added to our existing website?', 'Often, yes. We check what your website supports and recommend a practical way to add a feature such as search, a guided form or a customer assistant.'],
  ['How much does a custom AI project cost?', 'We quote each project after understanding scope, integrations, testing and support. We’ll explain what is included and flag likely recurring costs.'],
  ['How long does development take?', 'A focused prototype takes less work than a platform with multiple user roles and integrations. We agree on milestones and a schedule before development.'],
  ['Can you connect our existing business tools?', 'We review the tools, available interfaces, permissions and data quality before committing to any integration.'],
  ['Who owns the application and data?', 'We spell out application ownership, access to your data and any third-party licensing in the proposal before work begins.'],
  ['Do you provide ongoing support?', 'We plan training and handoff with you. Maintenance, monitoring and improvements can be scoped separately.'],
] as const;
