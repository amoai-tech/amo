import {
  Bot, CalendarDays, ChartNoAxesColumn, ClipboardCheck, FileText, Globe2, Handshake,
  Layers3, LayoutGrid, MessageCircle, MessagesSquare, Search, Send, Settings2, Workflow,
} from 'lucide-react';

export const services = [
  { id: 'coworkers', title: 'AI Coworkers & Workspaces', description: 'Give your team specialized AI assistants for sales, marketing, research and operations.', example: 'Prepare weekly sales reports and draft customer follow-ups.', to: '/openbot', link: 'Explore AI Coworkers', alt: 'Two business owners reviewing work together on a laptop' },
  { id: 'chatbots', title: 'AI Chatbots', description: 'Answer customer questions, recommend products and capture new enquiries.', example: 'Help online shoppers find products and check their order status.', to: '/chatbots', link: 'Explore AI Chatbots', alt: 'An online shop owner packing an order' },
  { id: 'whatsapp', title: 'WhatsApp Automation', description: 'Respond to messages, arrange appointments and follow up on enquiries.', example: 'Ask property buyers what they’re looking for and help them request a viewing.', to: '/whatsapp-ai', link: 'Explore WhatsApp Automation', alt: 'A property agent using a smartphone at her desk' },
  { id: 'marketing', title: 'AI Sales & Marketing', description: 'Organize leads, prepare marketing content and improve customer follow-ups.', example: 'Draft personalized proposals for a consulting firm’s new prospects.', to: '/sales-crm', link: 'Explore AI Sales Tools', alt: 'A marketing team reviewing campaign materials' },
  { id: 'automation', title: 'Business Automation', description: 'Connect your existing tools and cut down on repetitive admin work.', example: 'Update customer records and send a confirmation when a new order comes in.', to: '/solutions', link: 'Explore Business Solutions', alt: 'An operations manager checking orders in a small warehouse' },
  { id: 'apps', title: 'Websites & Custom AI Apps', description: 'Build intelligent websites, customer portals, dashboards and custom software.', example: 'Launch a travel concierge that recommends activities based on a visitor’s plans.', to: '/web-apps', link: 'Explore Custom Apps', alt: 'A developer working with a desktop and phone in a studio' },
] as const;

export const challenges = [
  { problem: 'Too many customer messages', solution: 'AI chatbot', benefit: 'Respond faster', service: 'chatbots', icon: MessagesSquare },
  { problem: 'Missing potential customers', solution: 'WhatsApp automation', benefit: 'Capture more enquiries', service: 'whatsapp', icon: MessageCircle },
  { problem: 'Forgetting sales follow-ups', solution: 'AI sales assistant', benefit: 'Keep track of leads', service: 'marketing', icon: Send },
  { problem: 'Spending hours on reports', solution: 'AI coworker', benefit: 'Spend less time on admin', service: 'coworkers', icon: FileText },
  { problem: 'Using disconnected apps', solution: 'Business automation', benefit: 'Make fewer manual updates', service: 'automation', icon: Workflow },
  { problem: 'Managing everything in spreadsheets', solution: 'Custom business app', benefit: 'Keep information organized', service: 'apps', icon: LayoutGrid },
  { problem: 'Struggling to create content', solution: 'AI marketing assistant', benefit: 'Prepare content faster', service: 'marketing', icon: ChartNoAxesColumn },
  { problem: 'Losing time on bookings', solution: 'AI booking assistant', benefit: 'Simplify scheduling', service: 'chatbots', icon: CalendarDays },
] as const;

export const applications = [
  { sector: 'Real estate', title: 'AI Property Concierge', challenge: 'Buyers have the same questions about listings, and agents can’t always reply right away.', solution: 'Help buyers discover properties, compare prices and request a viewing.', photo: 'solutions-stack/condo.webp', alt: 'A sunny condo living room in an example property listing', label: 'Sample property search', sample: '2 bedrooms · Under $900,000', icon: Search },
  { sector: 'Fashion', title: 'AI Creative Workspace', challenge: 'Campaign research, product photos and creative briefs often live in different places.', solution: 'Research trends, organize creative assets and prepare campaign briefs in one workspace.', photo: 'openbot/fashion.webp', alt: 'Editorial fashion imagery for a sample creative workspace', label: 'Sample campaign board', sample: 'Spring collection · Shot list ready', icon: Layers3 },
  { sector: 'Startups', title: 'AI Business Planning', challenge: 'Founders need to test an idea before committing time and money to build it.', solution: 'Research the market, compare alternatives and turn your findings into a launch plan.', photo: 'services/hero.webp', alt: 'Two founders discussing a plan at a laptop', label: 'Sample launch plan', sample: 'Market notes · Next steps', icon: ClipboardCheck },
  { sector: 'E-commerce', title: 'AI Shopping Assistant', challenge: 'Shoppers leave when they can’t find the right product or get a quick answer.', solution: 'Help shoppers discover products, answer their questions and guide them to checkout.', photo: 'services/chatbots.webp', alt: 'An independent online retailer preparing a package', label: 'Sample shopping assistant', sample: 'Product match · Checkout guidance', icon: MessagesSquare },
  { sector: 'Professional services', title: 'AI Office Assistant', challenge: 'Preparing proposals and finding the right documents can eat into client time.', solution: 'Organize documents, draft proposals and make common admin tasks easier.', photo: 'services/marketing.webp', alt: 'A team reviewing work around a table', label: 'Sample proposal workflow', sample: 'Proposal draft · Ready for review', icon: FileText },
] as const;

export const projects = [
  { name: 'MDE AI', field: 'Real estate', status: 'Concept preview', description: 'Explore how a property concierge could help buyers shortlist listings and request a viewing.', label: 'Property shortlist', rows: [['West End Condo', '$849,000'], ['Kitsilano Townhome', '$899,000']], tone: 'bg-(--ob-sage)' },
  { name: 'iPix', field: 'Creative planning', status: 'Documented concept', description: 'A creative planning concept for organizing shoot ideas, shot lists and campaign materials.', label: 'Spring shoot plan', rows: [['Hero product photos', 'Shot list'], ['Launch campaign', 'Creative brief']], tone: 'bg-(--ob-sand)' },
  { name: 'StartupAI', field: 'Business planning', status: 'Portfolio example', description: 'A business planning project focused on helping founders research markets and develop a plan.', label: 'Founder planning board', rows: [['Compare competitors', 'Research'], ['Plan launch milestones', 'Next steps']], tone: 'bg-(--ob-citrus)', to: '/projects#startupai' },
] as const;

export const process = [
  { name: 'Discover', description: 'Understand your business, current tools and everyday challenges.', output: 'AI opportunity assessment', icon: Search },
  { name: 'Plan', description: 'Recommend a practical solution and agree on the scope and cost.', output: 'Project plan and proposal', icon: ClipboardCheck },
  { name: 'Build & Test', description: 'Develop your solution, connect your tools and test real business tasks.', output: 'Working application', icon: Settings2 },
  { name: 'Launch & Improve', description: 'Help your team get started and agree on ongoing support.', output: 'Launched solution and support plan', icon: Globe2 },
] as const;

export const technology = [
  { capability: 'Build intelligent assistants', tools: [['CopilotKit', 'copilotkit'], ['Mastra', 'mastra']] },
  { capability: 'Research, analyze and create', tools: [['OpenAI', 'openai'], ['Claude', 'claude'], ['Gemini', 'gemini']] },
  { capability: 'Manage business information', tools: [['Supabase', 'supabase'], ['Cloudinary', 'cloudinary']] },
  { capability: 'Communicate with customers', tools: [['WhatsApp', 'whatsapp'], ['Email', null]] },
  { capability: 'Accept payments', tools: [['Stripe', 'stripe']] },
  { capability: 'Launch business applications', tools: [['Vercel', 'vercel'], ['Railway', 'railway']] },
] as const;

export const packages = [
  { name: 'AI Starter', audience: 'Small businesses', description: 'Start with one assistant or automation.', example: 'A website chatbot or WhatsApp assistant.', quote: 'Project quote' },
  { name: 'AI Growth', audience: 'Growing teams', description: 'Connect multiple AI solutions and business tools.', example: 'A chatbot, customer records and automated follow-ups.', quote: 'Project quote' },
  { name: 'Custom AI', audience: 'Established companies', description: 'Develop your own intelligent application.', example: 'A branded AI workspace or customer platform.', quote: 'Custom proposal' },
] as const;

export const benefits = [
  { title: 'Start with a real problem', body: 'Pick a task worth improving before deciding what to build.', icon: Search },
  { title: 'Built around your team', body: 'Fit the solution to how you work and the tools you already use.', icon: Bot },
  { title: 'Know what you’re getting', body: 'Agree on deliverables, cost and what’s out of scope before work begins.', icon: ClipboardCheck },
  { title: 'A clear plan after launch', body: 'Agree on training, handoff and the level of ongoing support you need.', icon: Handshake },
] as const;

export const faqs = [
  ['How much does an AI project cost?', 'We quote projects after we understand the task, the tools involved and the level of support you need. We’ll explain what’s included and flag any ongoing software fees before you decide.'],
  ['How long does it take?', 'A focused assistant or automation usually takes less time than a custom application with several integrations. We’ll propose a schedule and review points once we know the scope.'],
  ['Can you connect it to the tools we already use?', 'That depends on what each tool supports and the permissions your business can grant. We check compatibility before committing to an integration and suggest alternatives when a direct connection isn’t practical.'],
  ['What happens after launch?', 'We agree on a handoff and training plan. If you need ongoing maintenance, changes or support, we’ll spell out what’s covered in your proposal.'],
  ['Can we keep a person in charge of important decisions?', 'Yes. We can plan review steps so your team approves things like customer messages or record changes before they happen. We agree on those safeguards during scoping.'],
] as const;
