export type Result = { name: string; detail: string; price?: string; photo?: string };
export type Scenario = { id: string; label: string; title: string; question: string; answer: string; results: Result[]; steps: string[]; action: string; choices: string[] };

export const scenarios: Scenario[] = [
  { id: 'estate', label: 'Real estate', title: 'AI Property Assistant', question: 'Find me a two-bedroom apartment under $800/month.', answer: 'Here are two properties that match your preferences.', results: [
    { name: 'Garden Apartment', detail: '2 bedrooms · Balcony', price: '$750/mo', photo: 'chatbot/garden.webp' },
    { name: 'City Residence', detail: '2 bedrooms · City view', price: '$690/mo', photo: 'chatbot/city.webp' },
  ], steps: ['Understand budget and preferences', 'Find matches in the sample listings', 'Show property details and viewing options'], action: 'Request a viewing', choices: ['Thursday · 2:00 PM', 'Friday · 11:30 AM'] },
  { id: 'retail', label: 'E-commerce', title: 'AI Shopping Assistant', question: 'I need a carry-on for a weekend trip for under $150.', answer: 'Both of these options fit your budget. Choose one to see the details.', results: [
    { name: 'Weekender Carry-on', detail: 'Sage · Hard shell', price: '$129', photo: 'chatbot/travel-gear.webp' },
    { name: 'Canvas Overnight Tote', detail: 'Natural canvas · Soft-sided', price: '$68', photo: 'industries/retail.webp' },
  ], steps: ['Read the budget and trip length', 'Check the sample catalog', 'Show a shortlist and help the shopper choose'], action: 'Save a sample item', choices: ['Standard option', 'Gift option'] },
  { id: 'fashion', label: 'Fashion', title: 'AI Styling Assistant', question: 'Find a black dress under $150 and suggest something to wear with it.', answer: 'This dress fits your budget. A neutral layer would work well for cooler evenings.', results: [
    { name: 'Black Midi Dress', detail: 'Sleeveless · Evening wear', price: '$128', photo: 'chatbot/dress.webp' },
    { name: 'Linen Blazer', detail: 'Oatmeal · Relaxed fit', price: '$110', photo: 'solutions-stack/blazer.webp' },
  ], steps: ['Identify the style and budget', 'Find a dress and a coordinating layer', 'Show the pieces and ask about fit'], action: 'Save a sample look', choices: ['Size small', 'Size medium'] },
  { id: 'travel', label: 'Travel', title: 'AI Travel Concierge', question: 'What can we do near our hotel without renting a car?', answer: 'Here are two ideas for a relaxed afternoon. Both are walkable from the sample hotel.', results: [
    { name: 'Garden Courtyard', detail: '8-minute walk · Café nearby', photo: 'industries/travel.webp' },
    { name: 'Local Market Walk', detail: '15-minute walk · Local food stalls', photo: 'industries/retail.webp' },
  ], steps: ['Understand the transport preference', 'Find ideas near the sample hotel', 'Show options and help plan the visit'], action: 'Plan a sample visit', choices: ['Early afternoon', 'Late afternoon'] },
  { id: 'office', label: 'Professional services', title: 'AI Booking Assistant', question: 'Can I book a consultation for Thursday afternoon?', answer: 'Here are two sample consultations. Pick the one that suits you.', results: [
    { name: 'Intro Consultation', detail: '30 minutes · Video call', photo: 'industries/professional.webp' },
    { name: 'Project Planning Session', detail: '45 minutes · Video call', photo: 'services/hero.webp' },
  ], steps: ['Understand the kind of appointment', 'Check sample times', 'Prepare the request for review'], action: 'Prepare a consultation request', choices: ['Thursday · 1:00 PM', 'Thursday · 3:30 PM'] },
];
