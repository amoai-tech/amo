export const scenarios = [
  { id:'estate', label:'Real estate', name:'Maya Chen', channel:'Website chat', company:'Residential enquiry', inquiry:'I’m looking for a two-bedroom apartment under $1,000 per month.', question:'I can help narrow the search. Which area works for you, and when do you need to move?', reply:'Northside, ideally within the next 30 days.', fields:[['Budget','Up to $1,000 / month'],['Location','Northside'],['Requirement','Two bedrooms'],['Timeline','Within 30 days']], recommendation:'Prepare a shortlist of matching apartments and offer a viewing after availability is confirmed.', owner:'Property advisor', task:'Review shortlist and confirm viewing availability.' },
  { id:'fashion', label:'Fashion & luxury', name:'Jordan Ellis', channel:'WhatsApp', company:'Private styling enquiry', inquiry:'Do you have something for an evening event next month?', question:'I can suggest a few options. Do you have a budget, a preferred fit, or a date in mind?', reply:'Up to $750, relaxed tailoring, for an event in three weeks.', fields:[['Budget','Up to $750'],['Preference','Relaxed tailoring'],['Requirement','Evening outfit'],['Timeline','Within three weeks']], recommendation:'Suggest a private styling appointment with pieces selected in advance.', owner:'Client advisor', task:'Check stock and review the styling invitation.' },
  { id:'b2b', label:'B2B services', name:'Sam Rivera', channel:'Lead form', company:'Alder Studio', inquiry:'Can you help our team streamline client intake?', question:'What is slowing you down, and what would you like to improve first?', reply:'Six people copy enquiries into spreadsheets. We want to start with intake and handoffs this quarter.', fields:[['Team','6 people'],['Current tools','Spreadsheets'],['Requirement','Intake and handoffs'],['Timeline','This quarter']], recommendation:'Draft a discovery agenda covering current intake, ownership, and handoff rules.', owner:'Solutions consultant', task:'Review the draft agenda before offering a discovery call.' },
] as const;

export const steps = ['Inquiry', 'AI response', 'CRM update', 'Next action', 'Human review'];
export const actions = ['Start AI conversation', 'Capture requirements', 'Recommend next action', 'Assign for review'];

export const services = [
  ['AI Lead Generation', 'Capture inquiries, qualify prospects and identify promising sales opportunities.', 'A property agency checks budget, location and move-in dates before assigning a lead.'],
  ['AI Sales Agents', 'Answer questions, recommend products and help customers take the next step.', 'A retailer suggests pieces and prepares a private styling appointment.'],
  ['Intelligent CRM', 'Manage customers, conversations, opportunities and sales activities in one workspace.', 'A consultancy tracks each prospect from initial enquiry to signed contract.'],
  ['WhatsApp & Multichannel Sales', 'Connect website chat, WhatsApp and email into a single customer journey.', 'A hotel answers availability questions and routes guests to reservations.'],
  ['Sales Automation', 'Automate follow-ups, scheduling, reminders and repetitive sales tasks.', 'A software team prepares personalized follow-up drafts after demos.'],
  ['Sales Intelligence', 'Understand lead sources, conversion rates and sales performance.', 'A sales manager compares which channels bring qualified customers.'],
];
export const industries = [
  ['Real Estate','Qualify buyers, recommend properties and schedule viewings.','estate','A property advisor and buyer walk through an apartment courtyard'],
  ['Fashion & Luxury','Personalize shopping, clienteling and product recommendations.','fashion','A stylist shows a garment to a customer in a fashion boutique'],
  ['E-commerce','Guide product discovery, follow up on carts and encourage repeat purchases.','commerce','A shop team packs customer orders at a wooden counter'],
  ['Travel & Hospitality','Answer guest enquiries, recommend experiences and assist with reservations.','hotel','A concierge talks with a guest in a limestone hotel lobby'],
  ['Startups & SaaS','Qualify inbound leads, schedule demos and support onboarding.','startup','Two founders review their work together at a studio table'],
  ['Professional Services','Capture client requirements, book consultations and prepare proposals.','consulting','A consultant greets a client in a meeting room'],
];
export const advanced = [
  ['Lead scoring & segmentation','Use agreed fit criteria to flag priority leads and route enquiries by intent, region or buying stage.','Priority lead','Budget and timeline align with the current offer. Route to the Northside property team.'],
  ['Follow-up drafts & conversation summaries','Give the next person context and draft a reply using what the customer actually said.','Draft ready','Maya needs two bedrooms in Northside within 30 days. Draft a reply with a shortlist after checking availability.'],
  ['Next actions & meeting scheduling','Suggest a sensible next step and check approved calendars before presenting available times.','Suggested next step','Check the advisor’s calendar and offer two viewing slots after confirming the property is available.'],
  ['Sales forecasting','Model potential revenue from deal values, stage probabilities and expected close dates.','Weighted forecast','A $20,000 opportunity at a 40% stage probability contributes $8,000 to the illustrative forecast.'],
  ['Human approval workflows','Route drafts and sensitive commitments to the right person before anything is sent or confirmed.','Approval required','A property advisor checks availability and reviews the shortlist. No message has been sent.'],
];
export const stack = [
  ['AI intelligence','OpenAI · Claude · Gemini · Mastra · CopilotKit','Understand enquiries and draft useful next steps.'],
  ['CRM & data','Supabase · PostgreSQL · Existing CRM platforms','Keep company, customer and deal records together.'],
  ['Automation & communication','n8n · WhatsApp Business · Email integrations','Connect messages, tasks and handoffs.'],
  ['Application infrastructure','React · Vite · Vercel · Railway · Cloudinary','Build and deploy a workspace your team can use.'],
];
export const process = [
  ['Discover','Map your sales process, customers and goals.','Sales journey map'],
  ['Strategize','Choose what to automate and what people should review.','Prioritized scope'],
  ['Design','Prototype the CRM, AI agent and customer experience.','Clickable prototype'],
  ['Develop','Build and test integrations, workflows and permissions.','Tested implementation'],
  ['Launch','Roll out, train your team and refine the workflow.','Training & handover'],
];
export const faqs = [
  ['Can AI connect to our existing CRM?','Often, yes. We check your CRM’s APIs, subscription limits and permission model before committing to an integration.'],
  ['Do we need to replace our current sales software?','Not necessarily. We start by identifying what can stay and where a new workflow or interface would solve a specific problem.'],
  ['Can AI respond to WhatsApp inquiries?','Yes, where the WhatsApp Business setup, customer consent and messaging rules allow it. We agree when the agent should hand off to a person.'],
  ['Can our sales team review AI-generated responses?','Yes. We can route drafts, pricing exceptions and booking requests to your team before they’re sent or confirmed.'],
  ['How is customer information protected?','We scope access by role, minimize the data each tool receives and define retention, logging and vendor requirements before launch. Specific controls depend on the project.'],
  ['How much does an AI sales system cost?','It depends on the channels, integrations, workflows and support required. We scope those with you before pricing the work.'],
  ['How long does implementation take?','A focused pilot and a multi-channel rollout have different timelines. We can estimate both once we’ve reviewed your systems and agreed the scope.'],
];
