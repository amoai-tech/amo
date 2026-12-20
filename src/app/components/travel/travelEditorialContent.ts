export const report = 'https://news.booking.com/bookingcom-releases-the-global-ai-sentiment-report/';
export const reportPdf = 'https://content.presspage.com/uploads/685/f7f5bfb0-55d7-464e-b4f3-6793df36e43b/booking.com-theglobalaisentimentreport2025-final.pdf?10000';
export const baymard = 'https://baymard.com/research-articles/travel-site-ux-best-practices';

export const services = [
  ['AI Travel Planner & Itineraries','Build trip plans around interests, dates and budgets.','Turn a five-day brief into a stay, activities and dining suggestions.','Map-based discovery, editable day plans and a clear cost breakdown.','#travel-planner','cartagena'],
  ['AI Concierge & Guest Experience','Assist guests before, during and after their stay.','Prepare an airport pickup request and suggest anniversary experiences.','Multilingual assistance, approved property knowledge and staff handoff.','#travel-concierge','hotel'],
  ['WhatsApp & Booking Automation','Turn room enquiries into opportunities to book direct.','Check room availability through an approved source and share the hotel’s checkout link.','Date and guest capture, verified rates, secure checkout and exception routing.','#travel-bookings','suite'],
  ['AI Travel Websites & Applications','Make destinations and stays easier to discover.','Find boutique hotels and local experiences through natural-language search.','Interactive maps, relevant listing details and personalized discovery.','/web-apps','island'],
  ['AI Marketing & Guest Retention','Give guests a reason to return with timely, relevant campaigns.','Offer a return-stay package to previous guests who opted in.','Guest segmentation, campaign drafts and consent-aware follow-ups.','/sales-crm','dinner'],
  ['Travel Intelligence & Operations','Bring bookings, occupancy and guest feedback into one view.','Spot a quiet weekday period and review a targeted offer.','Forecasts, channel reporting, review summaries and team workflows.','#travel-intelligence','rental'],
] as const;

export const audiences = [
  ['hotel','Hotels & resorts','Connect direct booking enquiries with guest support and front-desk workflows.','Natural stone hotel lobby open to tropical trees'],
  ['agency','Travel agencies','Turn a traveler’s brief into a tailored itinerary for an advisor to refine.','Travel advisor working with a folded paper map'],
  ['tour','Tour operators','Help visitors discover the right experience and understand what is included.','A guide leading a small group through a colorful colonial street'],
  ['rental','Vacation rentals','Answer pre-arrival questions and route service requests to the right person.','Coastal villa terrace with a shaded private pool'],
  ['tourism','Tourism organizations','Make visitor information easier to find in different languages.','Flowering balconies along a warm, narrow street'],
  ['dinner','Luxury travel brands','Support high-touch planning with thoughtful recommendations and personal service.','A private table overlooking the water at sunset'],
] as const;

export const journey = [
  ['Discover','Find destinations and stays that match the traveler’s interests.','cartagena'],
  ['Plan','Shape an itinerary with maps, experiences and budget guidance.','craft'],
  ['Book','Check availability and send the guest to verified checkout.','suite'],
  ['Experience','Answer practical questions and route requests during the stay.','spa'],
  ['Return','Collect feedback and share relevant offers with permission.','dinner'],
] as const;
export const process = [
  ['Discover','Map the guest journey, booking channels and operational friction.'],
  ['Design','Choose a focused opportunity and prototype it against real staff and guest needs.'],
  ['Build','Connect approved systems, verify rules and test the handoff to staff.'],
  ['Optimize','Track quality and business outcomes, then improve or expand the pilot.'],
] as const;

export const faq = [
  ['How can AI help my travel business?','Start with one practical task: answering routine questions, preparing itineraries, handling booking enquiries or routing guest requests.'],
  ['Can AI increase direct hotel bookings?','It can make it easier for guests to get answers and reach your direct checkout. Conversion depends on availability, pricing, demand and the quality of the overall booking experience.'],
  ['Can you integrate with our existing reservation system?','Often, yes. We assess your booking engine, property management system, API access and permissions before proposing a connection.'],
  ['Can the AI concierge support multiple languages?','Yes. We can scope the languages you need, review translations of hotel policies and route uncertain or sensitive requests to staff.'],
  ['How does AI verify availability and prices?','It should retrieve fresh rates and inventory from an approved booking source. Without verified data, it should say so rather than guessing or promising a reservation.'],
  ['Can we start with WhatsApp automation?','Yes. A pilot can begin with common questions and booking enquiry capture, then add availability checks and checkout links if your systems support them.'],
  ['How do you protect guest information?','We define what data is essential, verify access before sharing reservation details, limit permissions and agree retention and escalation rules.'],
  ['How much does a travel AI project cost?','It depends on the use case, system access, languages and support needs. Discovery helps define a pilot scope and estimate before work starts.'],
] as const;

export type Place = { name:string; detail:string; image:string; cost:number; point:[number,number] };
const places = {
  city:{name:'Explore the historic city',detail:'A slow walk through shaded plazas, colorful streets and local food stops.',image:'cartagena',cost:45,point:[35,34]},
  craft:{name:'Art and local culture',detail:'Build in time for an artist’s studio and a ceramics workshop.',image:'craft',cost:65,point:[54,43]},
  shore:{name:'Coastal discovery',detail:'Leave room for a relaxed afternoon by the water.',image:'island',cost:80,point:[26,69]},
  dinner:{name:'Sunset tasting menu',detail:'Reserve time for a sunset dinner concept overlooking the bay.',image:'dinner',cost:135,point:[42,62]},
  spa:{name:'Slow morning and spa',detail:'Consider a couples treatment and a quiet afternoon at the property.',image:'spa',cost:145,point:[68,43]},
  island:{name:'Private island day concept',detail:'Explore a private boat day and a quiet beach lunch, subject to availability.',image:'island',cost:190,point:[19,82]},
  kayak:{name:'Sunrise paddle',detail:'Explore a guided paddle in sheltered waters, weather and conditions permitting.',image:'kayak',cost:85,point:[29,79]},
  walk:{name:'Explore on foot',detail:'Plan a guided walk with time for local markets and a shaded lunch stop.',image:'tour',cost:55,point:[59,50]},
  coast:{name:'Caribbean nature day',detail:'Leave time for a guided mangrove and coast excursion.',image:'island',cost:95,point:[22,60]},
  flavors:{name:'Caribbean food traditions',detail:'Try a sample market and cooking experience with a local guide.',image:'tourism',cost:70,point:[70,66]},
  harbor:{name:'Harbor and heritage',detail:'Close the trip with an easy waterfront walk and a heritage stop.',image:'cartagena',cost:35,point:[54,77]},
} satisfies Record<string,Place>;
export const plans = [
  {id:'culture',title:'Culture', stay:'Heritage guesthouse concept', nightly:90, days:[places.city,places.craft,places.shore,places.flavors,places.harbor,places.walk,places.coast]},
  {id:'luxury',title:'Luxury',stay:'Boutique courtyard suite concept',nightly:190,days:[places.city,places.dinner,places.spa,places.island,places.flavors,places.craft,places.harbor]},
  {id:'adventure',title:'Adventure',stay:'Coastal lodge concept',nightly:105,days:[places.kayak,places.walk,places.coast,places.shore,places.craft,places.flavors,places.harbor]},
] as const;

export const bookingSteps = [
  ['Guest inquiry','Capture dates and party size.'],
  ['AI conversation','Clarify needs and preferences.'],
  ['Availability check','Use approved rates and inventory.'],
  ['Recommendation','Share relevant rooms and terms.'],
  ['Guest approval','Confirm the selected option.'],
  ['Secure checkout','Open the hotel’s booking engine.'],
  ['Confirmation','The booking engine confirms the stay.'],
] as const;
