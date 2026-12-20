export const industries = [
  ['fashion','Fashion & apparel','Style complete outfits, guide sizing and help shoppers find pieces for an occasion.','Shopper browsing a rail of cream and neutral clothes'],
  ['beauty','Beauty & cosmetics','Help customers compare products, build routines and reorder essentials.','Amber skincare bottles and cream jars on a sunlit stone surface'],
  ['interiors','Furniture & interiors','Find products by room, dimensions or materials and suggest complementary pieces.','Olive lounge chair and round oak table in a contemporary living room'],
  ['jewelry','Luxury & jewelry','Offer a digital concierge for gifting, clienteling and private appointments.','Gold jewelry arranged on dark green velvet display blocks'],
  ['electronics','Consumer electronics','Compare specifications and check compatibility before purchase.','Charcoal headphones on a sculptural cream display'],
  ['online','Online retailers','Connect order support, retention campaigns and inventory workflows.','A small retail team packing orders in a bright studio'],
] as const;

export const services = [
  ['AI Shopping Assistants','Guide discovery and comparisons with natural language.','Put together a dinner outfit within a shopper’s budget.','#commerce-shopper'],
  ['Intelligent Product Recommendations','Suggest relevant products and practical pairings.','Recommend complementary skincare products based on a shopper’s routine.','#commerce-discovery'],
  ['AI Product Content & Photography','Draft product copy and develop visual concepts for campaigns.','Create lifestyle treatments for one handbag before planning the shoot.','#commerce-content'],
  ['WhatsApp Commerce & Customer Support','Bring product questions and order assistance into messaging.','Share delivery status after verifying access to the order.','/whatsapp-ai'],
  ['AI Marketing & Sales Automation','Segment customers and coordinate consent-based follow-ups.','Send a relevant cart reminder only when the shopper has opted in.','/sales-crm'],
  ['Retail Intelligence & Operations','Connect sales and inventory data so teams can act sooner.','Flag fast-selling products that may need replenishment.','#commerce-analytics'],
] as const;

export const paths = [
  ['Hard-to-find products','Conversational product discovery'],
  ['Generic recommendations','Relevant suggestions and comparisons'],
  ['Abandoned carts','Permission-based follow-ups'],
  ['Repetitive customer enquiries','Fast answers with human handoff'],
  ['Manual marketing tasks','Reusable campaign workflows'],
  ['Disconnected customer information','Connected catalog, orders and CRM'],
] as const;

export const examples = [
  {id:'fashion', title:'Fashion', prompt:'Find me an elegant outfit for a dinner under $250.', reply:'A satin dress, leather handbag and gold earrings make a complete dinner look for $243.', products:[
    {id:'dress',name:'Evening dress',price:129,image:'fashion-editorial/dress.webp'},
    {id:'handbag',name:'Leather handbag',price:79,image:'fashion-editorial/original.webp'},
    {id:'earrings',name:'Gold earrings',price:35,image:'fashion-editorial/jewelry.webp'},
  ]},
  {id:'beauty', title:'Beauty', prompt:'Build a simple three-step morning routine under $75.', reply:'Start with a cleanser, then moisturize and finish with sunscreen. These three sample products total $72.', products:[
    {id:'cleanser',name:'Gentle cleanser',price:20,image:'commerce-editorial/cleanser.webp'},
    {id:'cream',name:'Daily moisturizer',price:27,image:'commerce-editorial/cream.webp'},
    {id:'sunscreen',name:'Daily sunscreen',price:25,image:'commerce-editorial/sunscreen.webp'},
  ]},
  {id:'furniture', title:'Furniture', prompt:'Help me furnish a small reading nook for under $300.', reply:'Try a compact oak table, a linen lamp and a sage cushion. The set totals $261 and fits a warm, neutral palette.', products:[
    {id:'table',name:'Round oak side table',price:148,image:'commerce-editorial/table.webp'},
    {id:'lamp',name:'Linen table lamp',price:79,image:'commerce-editorial/lamp.webp'},
    {id:'cushion',name:'Sage cushion',price:34,image:'commerce-editorial/cushion.webp'},
  ]},
] as const;

export const advanced = [
  ['Visual product search','Use a reference image to find visually similar products in an approved catalog.'],
  ['Intelligent merchandising','Suggest products to feature by season, availability and your merchandising rules.'],
  ['AI-assisted segmentation','Build customer groups using permitted purchase and engagement signals.'],
  ['Demand forecasting','Compare historic sales and seasonality to support planning; flag where the data is too thin.'],
  ['Automated customer support','Answer catalog and policy questions and hand exceptions to the team with context.'],
  ['Multilingual commerce','Offer localized assistance with reviewed terminology and product information.'],
  ['Product content generation','Draft descriptions and campaign variants from verified product attributes.'],
  ['Human approval workflows','Queue content and sensitive actions for team review before publication or execution.'],
  ['Conversation summaries','Give staff a concise summary of a conversation, with a link to the original record.'],
] as const;

export const collections = [
  ['Commerce platforms','Shopify, WooCommerce and custom storefronts'],
  ['AI intelligence','OpenAI, Claude, Gemini, Mastra and CopilotKit'],
  ['Data and automation','Supabase, PostgreSQL, n8n and WhatsApp Business'],
  ['Application infrastructure','React, Vite, Cloudinary, Stripe and Vercel'],
] as const;

export const process = [
  ['Discover','Review your store, customer journey, catalog and operational bottlenecks.'],
  ['Strategize','Choose a use case, define success and check data readiness.'],
  ['Design','Prototype the experience and test it with real product scenarios.'],
  ['Develop','Build the workflow and connect approved commerce systems.'],
  ['Launch','Test, deploy and train your team; then measure how the pilot performs.'],
] as const;

export const safeguards = [
  ['Privacy and consent','Collect only the data needed for the workflow. Respect opt-ins and opt-outs.'],
  ['Accurate product information','Ground recommendations in your catalog and disclose missing data.'],
  ['Controlled order access','Verify access before revealing order details and limit staff permissions.'],
  ['Human review','Have your team approve generated content and sensitive actions.'],
  ['Transparent recommendations','Explain why an item was suggested and offer alternatives.'],
  ['Reliable handoff','Escalate exceptions to support with conversation context.'],
] as const;

export const faq = [
  ['Can AI integrate with my existing Shopify store?','Often. We first check your Shopify setup, available APIs and the permissions needed for the use case.'],
  ['Do I need to rebuild my e-commerce website?','Not necessarily. A pilot can often be added to your current storefront or run in a channel such as WhatsApp.'],
  ['Can AI recommend products from my existing catalog?','Yes, when your catalog is accessible and reliable. Product details, variants, stock and pricing determine what recommendations can safely say.'],
  ['Can customers shop through WhatsApp?','They can discover products and receive a store checkout link where your platform and messaging permissions allow it.'],
  ['Can AI help create product images and descriptions?','Yes. It can draft copy and produce visual concepts. Your team should review product fidelity, claims and usage rights before publishing.'],
  ['How is customer information protected?','We define what data is necessary, limit access, verify permission for order lookup and agree retention rules before connecting systems.'],
  ['How much does implementation cost?','Cost depends on the scope, platforms and support required. Discovery helps define a pilot and its cost before work begins.'],
  ['How long does an AI commerce project take?','Timing depends on catalog readiness, integration complexity and review needs. We set milestones once the scope is clear.'],
] as const;
