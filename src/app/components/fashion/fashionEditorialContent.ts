export const audiences = [
  ['atelier', 'Fashion brands', 'Build campaign variations without losing the collection’s point of view.', 'Designer fitting a sculptural garment on a dress form'],
  ['boutique', 'Luxury boutiques', 'Bring thoughtful clienteling to digital enquiries and private appointments.', 'Olive seating and a curated rail in a luxury boutique'],
  ['retail', 'Online fashion retailers', 'Help shoppers discover products, choose sizes and get answers before checkout.', 'Retail team member wrapping an order in tissue'],
  ['jewelry', 'Jewelry brands', 'Create detailed visual stories and help customers choose the right piece.', 'Gold jewelry resting on textured limestone'],
  ['accessories', 'Accessories brands', 'Turn a hero product into a campaign and make it easier to shop.', 'Hand lifting an oxblood handbag from an atelier shelf'],
  ['agency', 'Fashion & creative agencies', 'Prototype more creative directions with fewer production bottlenecks.', 'Two art directors reviewing printed campaign references'],
] as const;

export const campaigns = [
  ['campaign', 'Campaign concept', 'The oxblood bag on a cream plinth in directional light'],
  ['lifestyle', 'Editorial lifestyle', 'The oxblood bag on a café table beside a model'],
  ['social', 'Social campaign', 'The oxblood bag styled with folds of cream wool'],
  ['catalog', 'E-commerce', 'Three-quarter catalog view of the oxblood bag'],
  ['advert', 'Digital advertising', 'The oxblood bag sitting on polished green marble'],
] as const;

export const services = [
  ['AI Creative Studio', 'Create campaign imagery, lookbooks and social content from the products you already shoot.', 'Turn one handbag photograph into a seasonal campaign.', '#fashion-studio', 'campaign'],
  ['AI Personal Shopper & Stylist', 'Help customers find outfits based on occasion, preferences and budget.', 'Style a summer wedding look within a $300 budget.', '#fashion-stylist', 'dress'],
  ['WhatsApp & Social Commerce', 'Connect product questions on social and messaging channels to your catalog.', 'Check dress availability and share a secure checkout link when appropriate.', '#fashion-commerce', 'social'],
  ['Virtual Try-On & Smart Sizing', 'Give shoppers a visual preview alongside verified garment measurements.', 'Preview a jacket and compare its measurements before buying.', '/web-apps', 'blazer'],
  ['AI Marketing & Customer Growth', 'Segment customers and prepare timely, brand-appropriate follow-ups.', 'Invite opted-in repeat customers to preview a new collection.', '/sales-crm', 'agency'],
  ['Fashion Intelligence & Automation', 'Bring sales, stock and returns together so teams can spot what needs attention.', 'Flag popular outerwear for a replenishment review.', '#fashion-intelligence', 'retail'],
] as const;

export const occasions = ['Evening', 'Work', 'Weekend'] as const;
export const styles = ['Classic', 'Minimal', 'Statement'] as const;
export type Occasion = typeof occasions[number];
export type Style = typeof styles[number];

// Prices are fixed fictional catalog values, not generated from the visitor's budget.
export const products = {
  dress: { name: 'Satin evening dress', price: 150, color: 'Black', sizes: 'XS–XL' },
  clutch: { name: 'Structured clutch', price: 60, color: 'Black', sizes: 'One size' },
  heels: { name: 'Classic heels', price: 90, color: 'Black', sizes: 'EU 36–42' },
  blazer: { name: 'Tailored blazer', price: 115, color: 'Sand', sizes: 'XS–XL' },
  shirt: { name: 'Cotton poplin shirt', price: 55, color: 'Ivory', sizes: 'XS–XL' },
  loafers: { name: 'Leather loafers', price: 80, color: 'Espresso', sizes: 'EU 36–42' },
  original: { name: 'Atelier top-handle bag', price: 195, color: 'Oxblood', sizes: 'One size' },
  jewelry: { name: 'Sculptural gold earrings', price: 45, color: 'Gold tone', sizes: 'One size' },
};
type Product = keyof typeof products;
export const looks: Record<Occasion, Record<Style, { edit: string; items: Product[] }>> = {
  Evening: {
    Classic: { edit: 'a black satin dress with a structured clutch and classic heels', items: ['dress', 'clutch', 'heels'] },
    Minimal: { edit: 'a clean satin silhouette with understated gold earrings and heels', items: ['dress', 'jewelry', 'heels'] },
    Statement: { edit: 'a satin dress with sculptural earrings and an oxblood accent', items: ['dress', 'jewelry', 'original'] },
  },
  Work: {
    Classic: { edit: 'soft tailoring, a crisp cotton shirt and leather loafers', items: ['blazer', 'shirt', 'loafers'] },
    Minimal: { edit: 'an ivory shirt, espresso loafers and a compact clutch', items: ['shirt', 'loafers', 'clutch'] },
    Statement: { edit: 'a sand blazer, sculptural earrings and a rich oxblood bag', items: ['blazer', 'jewelry', 'original'] },
  },
  Weekend: {
    Classic: { edit: 'an easy cotton shirt, leather loafers and a structured bag', items: ['shirt', 'loafers', 'original'] },
    Minimal: { edit: 'clean cotton, simple gold earrings and understated loafers', items: ['shirt', 'jewelry', 'loafers'] },
    Statement: { edit: 'a satin dress dressed down with loafers and sculptural earrings', items: ['dress', 'loafers', 'jewelry'] },
  },
};

export const commerce = [
  ['Discover', 'A shopper finds the collection in an Instagram post or story.'],
  ['Start a conversation', 'A shopper asks about fit, price or availability on Instagram or WhatsApp.'],
  ['Recommend a product', 'The assistant checks the catalog and suggests relevant options.'],
  ['Share checkout', 'The shopper receives a secure link to the existing store checkout.'],
  ['Follow up with consent', 'Record permitted preferences and route sensitive requests to the team.'],
] as const;

export const stages = [
  ['Discover', 'Map your brand, customer journey and operational bottlenecks.', 'Opportunity map'],
  ['Design', 'Select one high-value workflow and prototype it around your brand.', 'Pilot plan and prototype'],
  ['Build', 'Connect approved data, content and business tools, then test with your team.', 'Tested workflow and handover'],
  ['Optimize', 'Review quality and outcomes, refine the workflow, and decide where to expand.', 'Measurement and improvement plan'],
] as const;

export const faq = [
  ['How can AI help my fashion brand?', 'Start with a specific job: producing campaign variations, answering catalog questions, improving fit guidance or freeing your team from repetitive work.'],
  ['Can you integrate with my existing online store?', 'Often, yes. We check your platform, API permissions, catalog quality and checkout flow before we propose an integration.'],
  ['Will AI-generated images match my brand identity?', 'We work from your art direction and product references. Your team reviews product fidelity, styling and usage rights before assets are approved for publication.'],
  ['Can AI recommend products using my existing catalog?', 'Yes, where catalog data is available. Recommendations can use your prices, stock and size information, with a fallback when something is missing or uncertain.'],
  ['How do you protect customer information?', 'We agree which data is necessary, restrict who can access it, and define consent and retention rules. A try-on pilot should make it clear how uploaded photos are handled.'],
  ['How much does an AI project cost?', 'Pricing depends on the workflow, integrations, asset volume and ongoing support. Discovery helps define a pilot and its costs before you commit.'],
  ['Can we start with one solution and expand later?', 'Yes. A focused pilot makes it easier to assess quality and value before adding channels, tools or automations.'],
] as const;
