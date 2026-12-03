// Placeholder content. In the live site all of this comes from the CMS.
import I from './images.js';

// Featured collections, in the order they are walked through. Staff can reorder,
// hide or add collections, so nothing else may assume there are five.
// description: the longer text on the collection page (draft wording, for the client to replace).
// image: representative image, with focus as the part to keep in the emblem frame.
export const collections = [
  { name: 'Her Legacy', description: 'Each one is conceived with its own chapter in mind, and made to stay beautiful long after it is first worn.', focus: '50% 40%', intro: 'Creations conceived to endure across chapters and generations.', image: I.veil },
  { name: 'Her Power Stones', description: 'Each stone is chosen one by one and set so that it is the first thing you see.', focus: '50% 25%', intro: 'Stones selected for clarity, symbolism and permanence.', image: I.ruby },
  { name: 'Her Jewellery', description: 'Creations that speak softly together, or stand alone.', focus: '30% 50%', intro: 'The language of her identity, composed with balance and intention.', image: I.mono },
  { name: 'Her Symbols', description: 'Each symbol is drawn in gold and stone, for the one who wears it.', focus: '50% 30%', intro: 'Forms that carry meaning, chosen for what they say to the one who wears them.', image: I.column },
  { name: 'Her Crown', description: 'From the collar to the earring, each creation is made to be noticed without being loud.', focus: '50% 30%', intro: 'Presence, made visible. Creations that shape how she stands in the world.', image: I.crown },
];

// Selected creations. The second picture comes from the same product gallery.
export const creations = [
  { name: 'The Cascade Collar', house: 'The House of Her Crown', still: I['collar-card'], worn: I['collar-worn'] },
  { name: 'The Green Vow', house: 'The House of Her Power Stones', still: I.emerald, worn: I['emerald-worn'] },
  { name: 'The Fan Drops', house: 'The House of Her Legacy', still: I.drops, worn: I['drops-worn'] },
];

// The featured creation, one stop for each part of it. x, y and zoom frame the picture.
export const featureStops = [
  { title: 'The Sovereign Rings', text: 'Three rings, composed to be worn apart or together.', x: .5, y: .5, zoom: 1 },
  { title: 'The Band', text: 'Yellow gold set with three rows of round diamonds.', x: .31, y: .17, zoom: 1.85 },
  { title: 'The Dome', text: 'Rose gold, fluted with baguette and round diamonds.', x: .47, y: .45, zoom: 1.75 },
  { title: 'The Seal', text: 'An oval face of pavé diamonds on yellow gold.', x: .65, y: .79, zoom: 1.85 },
];

// Craft: where the light rests for each quality (x, y on the picture)
export const craftStops = [
  { title: 'Considered stones', text: 'Diamonds and precious stones selected for clarity, symbolism and permanence.', x: .5, y: .64, zoom: 1.35, light: .15 },
  { title: 'Precision', text: 'Craftsmanship led by precision, with considered material choices.', x: .29, y: .5, zoom: 1.35, light: .16 },
  { title: 'Balance', text: 'Design guided by balance, structure and enduring elegance.', x: .5, y: .37, zoom: .84, light: .9 },
];

// Contact details, edited in the CMS. Leave a field empty until the client supplies it.
// hours: { timeZone: 'Africa/Cairo', days: { 0: ['11:00', '19:00'], ... } }  (0 is Sunday)
// "Open now" appears only when real hours are given.
export const visit = { photo: '', address: '', hoursText: '', phone: '', email: '', hours: null };

// The first three published questions appear on the home page; all of them live on the FAQs page.
// group: the heading a question sits under on that page. Draft wording, for the client to approve.
export const faqs = [
  { group: 'The creations', q: 'Are prices shown on the website?', a: 'No. Prices are not published online. Send an inquiry about a creation and our team will be in touch.' },
  { group: 'The creations', q: 'Can I ask about a particular creation?', a: 'Yes. Send an inquiry or an appointment request and tell us which creation or collection interests you.' },
  { group: 'The website', q: 'Do I need an account to send a request?', a: 'No. You can explore the Maison and send a request without registering.' },
  { group: 'The creations', q: 'Can I buy a creation on the website?', a: 'No. The website presents the Maison and its collections. Creations are discussed with our team, by inquiry or at an appointment.' },
  { group: 'The creations', q: 'Where can I see the creations in person?', a: 'At the Maison, by appointment. Request one from the appointment page and tell us which collection you would like to see.' },
  { group: 'Appointments', q: 'How do I request an appointment?', a: 'Choose a day and a time on the appointment page, add your details and send the request. You can mention the creation or collection you are interested in.' },
  { group: 'Appointments', q: 'Is my appointment confirmed once I send the request?', a: 'Not yet. You will receive an email confirming that we received your request. Our team reviews it and confirms the appointment with you.' },
  { group: 'Appointments', q: 'Can I change or cancel a request?', a: 'Yes. Write to us through the contact page with your name and the date you asked for, and we will arrange it with you.' },
  { group: 'The website', q: 'How is the information I send used?', a: 'Only to answer your inquiry or arrange your visit. The Privacy Policy explains what we keep and how to ask us to remove it.' },
];

// The Privacy Policy and the Website Terms. Placeholder wording to show the layout, not legal advice:
// the client supplies and approves the final text (BRD-C1-050, BRD-C1-052). Each section: a heading and its paragraphs.
export const legal = {
  privacy: {
    title: 'Privacy Policy', lead: 'What we ask for, why we ask, and how you can have it removed.', updated: 'To be supplied',
    sections: [
      { h: 'Who we are', p: ['Maison de La Reine is a high jewellery Maison. This policy describes how the Maison handles the information you send through this website.'] },
      { h: 'What we collect', p: ['When you send an inquiry or request an appointment, we ask for your name and email address. You may add a phone number, a message, the creation or collection you are interested in and the day and time you would like to visit.', 'We do not ask you to create an account, and the website does not take payments.'] },
      { h: 'How we use it', p: ['We use your details to reply to your inquiry, to review your appointment request, and to send you an email confirming that we received it. We do not use them for anything else without asking you first.'] },
      { h: 'Who can see it', p: ['Your request is seen by the Maison team who answer it. It is stored with the service providers that host this website and send its email, who may process it only for those purposes.'] },
      { h: 'How long we keep it', p: ['We keep a request for as long as we need it to deal with it and to keep a record of our conversation with you. The exact period is to be supplied by the Maison.'] },
      { h: 'Your choices', p: ['You can ask us what we hold about you, ask us to correct it, or ask us to delete it. Write to us through the contact page and we will answer you.'] },
      { h: 'Changes to this policy', p: ['If this policy changes, the new version will appear on this page with its date.'] },
    ],
  },
  terms: {
    title: 'Website Terms', lead: 'The terms for using this website.', updated: 'To be supplied',
    sections: [
      { h: 'Using the website', p: ['By using this website you agree to these terms. If you do not agree, please do not use it.'] },
      { h: 'What the website offers', p: ['The website presents Maison de La Reine, its collections and its creations. It is not an online shop: it shows no prices and takes no orders or payments.', 'Pictures and descriptions are given to inform you. A creation may differ in small ways from how it appears on screen.'] },
      { h: 'Inquiries and appointments', p: ['Sending an inquiry or an appointment request does not create a booking. An appointment exists only once the Maison has confirmed it with you.'] },
      { h: 'Ownership of the content', p: ['The pictures, text, designs and marks on this website belong to Maison de La Reine or are used with permission. You may not copy, change or reuse them without written agreement from the Maison.'] },
      { h: 'Your use of the website', p: ['Please use the website lawfully and do not try to disturb it or reach parts that are not meant for you. Information you send us should be true and be yours to share.'] },
      { h: 'Links to other sites', p: ['The website may link to other sites. The Maison is not responsible for their content or their policies.'] },
      { h: 'Limits of liability', p: ['We take care over what this website says, but we cannot promise that it is always complete, current or free of interruption. The extent of the Maison’s liability is to be supplied.'] },
      { h: 'Changes and governing law', p: ['We may update these terms, and the new version will appear on this page. The law that applies to them is to be supplied by the Maison.'] },
    ],
  },
};

export const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Product pages. reference: leave empty where a creation has none, and the line is not shown.
// Descriptions and specifications are drafts written from the placeholder pictures, for the client to replace.
// The last eleven use pictures cropped from the brand guidelines, so they are low resolution and only stand in for real photography.
// bg: the colour behind a picture whose own background is not black.
export const products = [
  { name: 'The Cascade Collar', house: 'Her Crown', reference: 'To be supplied',
    description: 'Leaves of diamonds gather towards a central red stone, framed by two green drops.',
    materials: 'Rose gold', stones: 'Rubies, emeralds and diamonds',
    gallery: [
      { image: I['collar-card'], alt: 'The Cascade Collar against black' },
      { image: I['collar-worn'], alt: 'The Cascade Collar worn over a black high neckline' },
      { image: I['d-collar'], alt: 'The central stone of The Cascade Collar and its halo of diamonds' },
    ] },
  { name: 'The Green Vow', house: 'Her Power Stones', reference: 'To be supplied',
    description: 'A single emerald-cut stone held between tapered diamonds.',
    materials: 'Rose gold', stones: 'Emerald and tapered diamonds',
    gallery: [
      { image: I.emerald, alt: 'The Green Vow ring on black velvet' },
      { image: I['emerald-worn'], alt: 'The Green Vow ring worn on the hand' },
      { image: I['d-emerald'], alt: 'The emerald of The Green Vow, seen closely' },
    ] },
  { name: 'The Fan Drops', house: 'Her Legacy', reference: 'To be supplied',
    description: 'A fan of marquise diamonds opening above a pear-shaped red stone.',
    materials: 'Rose gold', stones: 'Rubies and diamonds',
    gallery: [
      { image: I.drops, alt: 'The Fan Drops earrings against black' },
      { image: I['drops-worn'], alt: 'One of The Fan Drops earrings worn in profile' },
      { image: I['d-drops'], alt: 'The drop of one earring, seen closely' },
    ] },
  { name: 'The Sovereign Rings', house: 'Her Jewellery', reference: 'To be supplied',
    description: 'Three rings, composed to be worn apart or together.',
    materials: 'Yellow gold and rose gold', stones: 'Round and baguette diamonds',
    gallery: [
      { bg: '#d8c4a6', image: I['rings-card'], alt: 'The Sovereign Rings resting on pale sand' },
      { bg: '#d8c4a6', image: I['d-band'], alt: 'The Band: three rows of round diamonds on yellow gold' },
      { bg: '#d8c4a6', image: I['d-dome'], alt: 'The Dome: fluted rose gold with baguette and round diamonds' },
      { bg: '#d8c4a6', image: I['d-seal'], alt: 'The Seal: an oval face of pavé diamonds' },
    ] },
  { name: 'The Onyx Cascade', house: 'Her Symbols', reference: 'To be supplied',
    description: 'Diamonds branch from the collarbone into a cluster that ends in two dark drops.',
    materials: 'To be supplied', stones: 'Diamonds and dark stones',
    gallery: [
      { image: I['onyx-cascade'], alt: 'The Onyx Cascade necklace worn, in black and white' },
      { image: I['d-onyx-cascade'], alt: 'The two dark drops of The Onyx Cascade, seen closely' },
    ] },
  { name: 'The Night Drops', house: 'Her Symbols', reference: 'To be supplied',
    description: 'Marquise diamonds gather above a single dark drop, worn with a matching necklace.',
    materials: 'To be supplied', stones: 'Diamonds and a dark stone',
    gallery: [
      { image: I['night-drops'], alt: 'The Night Drops earring and necklace worn in profile' },
      { image: I['d-night-drops'], alt: 'One of The Night Drops, seen closely' },
    ] },
  { name: 'The Ruby Drop', house: 'Her Power Stones', reference: 'To be supplied',
    description: 'A pear-shaped ruby hangs from a line of diamonds and emerald-cut green stones.',
    materials: 'To be supplied', stones: 'Ruby, emeralds and diamonds',
    gallery: [
      { image: I['ruby-drop'], alt: 'The Ruby Drop necklace worn against red' },
      { image: I['d-ruby-drop'], alt: 'The ruby of The Ruby Drop, seen closely' },
    ] },
  { name: 'The Emerald Pair', house: 'Her Power Stones', reference: 'To be supplied',
    description: 'Two rings, each holding a green stone, worn on either hand.',
    materials: 'To be supplied', stones: 'Emeralds and diamonds',
    gallery: [
      { image: I['emerald-pair'], alt: 'The Emerald Pair rings worn on both hands' },
      { image: I['d-emerald-pair'], alt: 'The emerald-cut ring of The Emerald Pair, seen closely' },
    ] },
  { name: 'The Stacked Rings', house: 'Her Jewellery', reference: 'To be supplied',
    description: 'Slim bands worn together on one hand, each with its own texture.',
    materials: 'To be supplied', stones: 'Diamonds',
    gallery: [
      { image: I['stacked-rings'], alt: 'The Stacked Rings worn on a raised hand' },
      { image: I['d-stacked-rings'], alt: 'The Stacked Rings, seen closely' },
    ] },
  { name: 'The Molten Ring', house: 'Her Legacy', reference: 'To be supplied',
    description: 'A band of gold shaped as if it had just been poured.',
    materials: 'Gold', stones: 'None',
    gallery: [
      { image: I['molten-ring'], alt: 'The Molten Ring worn, with a matching gold earring' },
      { image: I['d-molten-ring'], alt: 'The textured gold of The Molten Ring, seen closely' },
    ] },
  { name: 'The Regent Crown', house: 'Her Crown', reference: 'To be supplied',
    description: 'A crown of gold and set stones, raised above the head with both hands.',
    materials: 'Gold', stones: 'Set stones',
    gallery: [
      { image: I['regent-crown'], alt: 'The Regent Crown held above the head' },
      { image: I['d-regent-crown'], alt: 'The crown of The Regent Crown, seen closely' },
    ] },
  { name: 'The Ruby Tiara', house: 'Her Crown', reference: 'To be supplied',
    description: 'A band of gold set with red stones, worn high with a drop earring to match.',
    materials: 'Gold', stones: 'Rubies',
    gallery: [
      { image: I['ruby-tiara'], alt: 'The Ruby Tiara worn in profile with a drop earring' },
      { image: I['d-ruby-tiara'], alt: 'The Ruby Tiara and its red stones, seen closely' },
    ] },
  { name: 'The Verdant Collar', house: 'Her Symbols', reference: 'To be supplied',
    description: 'Rows of diamonds and pale green stones that follow the line of the neck.',
    materials: 'To be supplied', stones: 'Diamonds and green stones',
    gallery: [
      { image: I['verdant-collar'], alt: 'The Verdant Collar necklace worn with a black velvet neckline' },
      { image: I['d-verdant-collar'], alt: 'The rows of The Verdant Collar, seen closely' },
    ] },
  { name: 'The Spiral Pendant', house: 'Her Jewellery', reference: 'To be supplied',
    description: 'Fine gold lines wound into a single oval, worn on a long chain.',
    materials: 'Gold', stones: 'None',
    gallery: [
      { image: I['spiral-pendant'], alt: 'The Spiral Pendant worn at the collarbone' },
      { image: I['d-spiral-pendant'], alt: 'The Spiral Pendant, seen closely' },
    ] },
  { name: 'The Veil Ring', house: 'Her Legacy', reference: 'To be supplied',
    description: 'An oval red stone in a halo of diamonds, worn on one finger and held close.',
    materials: 'To be supplied', stones: 'Ruby and diamonds',
    gallery: [
      { image: I['veil-ring'], alt: 'The Veil Ring worn on a hand held to the chest' },
      { image: I['d-veil-ring'], alt: 'The ruby of The Veil Ring, seen closely' },
    ] },
];

// The creations that belong to a collection, in the order staff arrange them
export const piecesOf = (collection) => products.filter((p) => p.house === collection.name);
