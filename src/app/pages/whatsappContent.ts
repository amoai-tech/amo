export const conversations = [
  { id: 'estate', tab: 'Real estate', name: 'Property Concierge', industry: 'Real Estate', photo: 'whatsapp/apartment.webp', title: 'Garden Residence — $750/month', detail: '2 bedrooms · Balcony · Laureles', question: 'Hi! I’m looking for a two-bedroom apartment under $800.', reply: 'I found a property in Laureles that matches your preferences.', followup: 'I’d like to see it on Friday.', next: 'Here are two sample viewing times. Which works for you?', choices: ['Friday · 10:30 AM', 'Friday · 3:00 PM'], action: 'Request a viewing', outcome: 'Viewing request drafted', note: 'Garden views, a covered balcony and two bedrooms. Fictional listing.', use: 'Qualify enquiries, share suitable properties and prepare viewing requests.' },
  { id: 'fashion', tab: 'Fashion', name: 'Style Assistant', industry: 'Fashion & Retail', photo: 'whatsapp/fashion.webp', title: 'Olive Occasion Dress — $115', detail: 'Sizes XS–XL · Lightweight fabric', question: 'Do you have a dress for a wedding under $150?', reply: 'This olive dress fits your budget. I can show two sample sizes.', followup: 'Could you check the fit for me?', next: 'Choose a sample size to prepare a product enquiry.', choices: ['Size small', 'Size medium'], action: 'Ask about this dress', outcome: 'Product enquiry drafted', note: 'A relaxed silhouette in a lightweight fabric. Fictional inventory.', use: 'Recommend outfits, share product information and guide customers toward a purchase.' },
  { id: 'shop', tab: 'E-commerce', name: 'Order Assistant', industry: 'E-commerce', photo: 'industries/retail.webp', title: 'Order #2048 — Weekend Tote', detail: 'Sample order · Dispatched', question: 'Hi! Where is my order #2048?', reply: 'The sample order was dispatched yesterday. What would you like to check?', followup: 'I’d like an update on my delivery.', next: 'Choose a sample request. Nothing will be sent.', choices: ['Delivery update', 'Return instructions'], action: 'Review order options', outcome: 'Support request drafted', note: 'A sample order summary, not real tracking information.', use: 'Answer product questions, check sample order status and organize return requests.' },
  { id: 'hotel', tab: 'Hospitality', name: 'Guest Concierge', industry: 'Travel & Hospitality', photo: 'whatsapp/hotel.webp', title: 'Courtyard Stay — Boutique Room', detail: 'Breakfast available · Garden access', question: 'Can you recommend somewhere quiet for a weekend stay?', reply: 'Here’s a sample room with garden access. I can help you prepare a request.', followup: 'Can I ask about availability for this weekend?', next: 'Pick a sample arrival day for your enquiry.', choices: ['Friday arrival', 'Saturday arrival'], action: 'Ask about availability', outcome: 'Reservation enquiry drafted', note: 'Fictional hotel listing. No dates or rates have been checked.', use: 'Answer guest questions, suggest local experiences and assist with reservations.' },
  { id: 'salon', tab: 'Appointments', name: 'Booking Assistant', industry: 'Salons & Services', photo: 'whatsapp/salon.webp', title: 'Cut & Style — 45 minutes', detail: 'Sample service · Two afternoon options', question: 'Do you have a haircut appointment on Thursday?', reply: 'Here are two sample options for a cut and style.', followup: 'An afternoon appointment would be great.', next: 'Pick a sample time to prepare a request for the salon.', choices: ['Thursday · 1:00 PM', 'Thursday · 4:15 PM'], action: 'Choose a time', outcome: 'Appointment request drafted', note: 'These are fictional time slots. A real calendar is not connected.', use: 'Explain services, prepare bookings and support deposits or reminders where configured.' },
] as const;
export type Conversation = (typeof conversations)[number];

export const features = [
  ['Intelligent conversations', 'Answer everyday questions from approved business information.', '“What time do you close today?”', '“Our posted hours are 9 a.m.–6 p.m.”', 'whatsapp/salon.webp'],
  ['Shopping assistant', 'Recommend products and guide shoppers to the next step.', '“A wedding outfit under $150?”', 'Olive Occasion Dress · $115', 'whatsapp/fashion.webp'],
  ['Smart bookings', 'Collect a preferred service and time without a long back-and-forth.', '“Can I come in Thursday?”', 'Sample slots · 1:00 PM or 4:15 PM', 'whatsapp/salon.webp'],
  ['Lead management', 'Turn a conversation into a useful record for your team.', '“Two bedrooms in Laureles, under $800.”', 'Sample lead · Budget and area captured', 'whatsapp/apartment.webp'],
  ['Automated updates', 'Prepare permitted updates triggered by a business event.', '“Is my order on the way?”', 'Order #2048 · Dispatched in sample data', 'industries/retail.webp'],
  ['Human handoff', 'Pass complex requests to staff with the relevant context.', '“I need help with a refund.”', 'Sample queue · Staff review needed', 'industries/professional.webp'],
] as const;

export const samples = [
  { id: 'a', title: 'Sample week A', enquiries: [24, 32, 26, 38, 48, 40, 32], response: [9, 8, 7, 6, 5, 6, 8], qualified: 120, requests: 60, confirmed: 42 },
  { id: 'b', title: 'Sample week B', enquiries: [20, 28, 31, 35, 41, 36, 29], response: [7, 8, 6, 6, 5, 7, 9], qualified: 104, requests: 48, confirmed: 33 },
] as const;

export const tools = [
  ['WhatsApp Business API', 'Customer messaging', 'whatsapp'], ['Mastra', 'Agent logic and workflows', 'mastra'],
  ['CopilotKit', 'Web dashboards and approvals', 'copilotkit'], ['Supabase', 'Customer records and history', 'supabase'],
  ['Stripe', 'Payment links and deposits', 'stripe'], ['Cloudinary', 'Product images and media', 'cloudinary'],
  ['OpenAI', 'AI intelligence', 'openai'], ['Claude', 'AI intelligence', 'claude'], ['Gemini', 'AI intelligence', 'gemini'],
  ['Vercel', 'Application hosting', 'vercel'], ['Railway', 'Application hosting', 'railway'],
] as const;

export const faqs = [
  ['Do I need a WhatsApp Business account?', 'A live deployment needs a WhatsApp Business Platform setup and an eligible phone number. We review your existing setup and migration options before recommending a plan.'],
  ['What does a project cost?', 'We quote after learning which conversations you want to handle, which tools need to connect and how much ongoing support you need. Platform and messaging charges are separate considerations.'],
  ['Can it work with my calendar, store or CRM?', 'Often, but it depends on the connections and permissions each tool offers. We verify those before committing to an integration.'],
  ['Can I send reminders or promotions?', 'Only where permitted. We scope customer opt-ins, message purpose, opt-outs and approved templates. Outside the customer service window, business-initiated messages generally require an approved template.'],
  ['What happens if someone needs a person?', 'We can route the conversation and relevant context to your team. We agree on who owns the queue, when to escalate and what the assistant should stop doing after handoff.'],
  ['What support is available after launch?', 'We agree on a handoff and training plan. Monitoring, maintenance and changes can be included in a separately scoped support arrangement.'],
] as const;
