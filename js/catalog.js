(function (global) {
  'use strict';

  function catMedia(id) {
    var base = 'assets/images/categories/' + id;
    return {
      img: base + '-880w.webp',
      imgMaster: base + '.webp',
      srcset: base + '-480w.webp 480w, ' + base + '-880w.webp 880w, ' + base + '.webp 1376w',
      w: 1376,
      h: 768
    };
  }

  function prodMedia(sku, widths, masterW, masterH, sourceType) {
    var slug = sku.toLowerCase();
    var base = 'assets/images/products/' + slug;
    var entries = widths.map(function (w) { return base + '-' + w + 'w.webp ' + w + 'w'; });
    entries.push(base + '.webp ' + masterW + 'w');
    var cardDefault = widths.indexOf(400) > -1 ? base + '-400w.webp' : base + '.webp';
    return {
      img: cardDefault,
      imgMaster: base + '.webp',
      srcset: entries.join(', '),
      w: masterW,
      h: masterH,
      sourceType: sourceType
    };
  }

  function assign(target, src) {
    for (var k in src) {
      if (Object.prototype.hasOwnProperty.call(src, k)) target[k] = src[k];
    }
    return target;
  }

  var CATS = [
    assign({ id: 'kitchen', name: 'Home & Kitchen', blurb: 'Cooking, prep and pantry essentials' }, catMedia('kitchen')),
    assign({ id: 'storage', name: 'Organisation & Storage', blurb: 'Boxes, bags and racks that tidy any space' }, catMedia('storage')),
    assign({ id: 'household', name: 'Household & Lifestyle', blurb: 'Cleaning and daily home care' }, catMedia('household')),
    assign({ id: 'garden', name: 'Garden & Outdoor', blurb: 'Tools and touches for outdoor living' }, catMedia('garden')),
    assign({ id: 'office', name: 'Office & Stationery', blurb: 'Notebooks, pens and desk order' }, catMedia('office')),
    assign({ id: 'electronics', name: 'Electronics & Accessories', blurb: 'Cables, stands and everyday tech helpers' }, catMedia('electronics')),
    assign({ id: 'personal', name: 'Personal & Everyday', blurb: 'Bottles, bags and carry essentials' }, catMedia('personal'))
  ];

  var PRODUCTS = [
    /* Home & Kitchen */
    assign({ id: 'hk1', sku: 'ALF-HK-001', cat: 'kitchen', title: 'Airtight Food Storage Container Set', desc: 'Clear containers with sealing lids to keep pasta, grains and dry foods organised and visible in the pantry.', feats: ['Airtight lids help keep dry foods fresher for longer', 'Clear bodies make contents easy to identify', 'Stackable shapes save cupboard space', 'Suitable for pasta, rice, flour, cereals and snacks'], added: 1 }, prodMedia('ALF-HK-001', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'hk2', sku: 'ALF-HK-002', cat: 'kitchen', title: 'Stainless Steel Cooking Utensil Set', desc: 'A core set of everyday cooking utensils in stainless steel for prep, serving and stovetop cooking.', feats: ['Everyday essentials for cooking and serving', 'Stainless steel — durable and easy to clean', 'Hanging loops for tidy storage', 'Suitable for daily home cooking'], added: 2 }, prodMedia('ALF-HK-002', [400], 800, 800, 'REFERENCE_PREVIEW')),
    assign({ id: 'hk3', sku: 'ALF-HK-003', cat: 'kitchen', title: 'Non-Slip Chopping Board Set', desc: 'A set of chopping boards for separating meat, vegetables and bread, with non-slip edges for safer prep.', feats: ['Multiple boards help separate food types', 'Non-slip edges keep boards steady', 'Easy-wipe surfaces', 'Slim profile for cupboard storage'], added: 3 }, prodMedia('ALF-HK-003', [400], 800, 800, 'REFERENCE_PREVIEW')),
    assign({ id: 'hk4', sku: 'ALF-HK-004', cat: 'kitchen', title: 'Reusable Silicone Food Storage Bags', desc: 'Washable, resealable silicone bags for leftovers, marinades and freezer storage — a reusable alternative to single-use bags.', feats: ['Reusable and washable', 'Resealable closure for fridge and freezer use', 'Flexible shape fits awkward spaces', 'Helps cut down on single-use plastic'], added: 4 }, prodMedia('ALF-HK-004', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'hk5', sku: 'ALF-HK-005', cat: 'kitchen', title: 'Digital Kitchen Measuring Scale', desc: 'A slim digital scale for weighing ingredients accurately when cooking and baking at home.', feats: ['Clear digital display', 'Tare function for weighing in bowls', 'Slim design stores in a drawer', 'Useful for baking and portioning'], added: 5 }, prodMedia('ALF-HK-005', [400, 800], 900, 900, 'REFERENCE_PREVIEW')),

    /* Organisation & Storage */
    assign({ id: 'st1', sku: 'ALF-ST-001', cat: 'storage', title: 'Stackable Clear Storage Boxes', desc: 'Transparent stackable boxes with lids for wardrobes, lofts and cupboards — see what is inside at a glance.', feats: ['Clear sides for quick identification', 'Stackable with secure lids', 'Suitable for clothes, toys and seasonal items', 'Wipe-clean surfaces'], added: 6 }, prodMedia('ALF-ST-001', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'st2', sku: 'ALF-ST-002', cat: 'storage', title: 'Under-Bed Storage Bags', desc: 'Low-profile storage bags that slide under the bed to keep spare bedding and out-of-season clothes dust-free.', feats: ['Designed to fit under most beds', 'Zip closure keeps dust out', 'Handles for easy pull-out', 'Ideal for bedding and seasonal clothing'], added: 7 }, prodMedia('ALF-ST-002', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'st3', sku: 'ALF-ST-003', cat: 'storage', title: 'Adjustable Drawer Organiser Dividers', desc: 'Spring-loaded dividers that adjust to your drawer size, keeping clothes, utensils and stationery separated.', feats: ['Adjustable length fits most drawers', 'No tools needed to install', 'Keeps drawers divided and tidy', 'Works in kitchen, bedroom and office drawers'], added: 8 }, prodMedia('ALF-ST-003', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'st4', sku: 'ALF-ST-004', cat: 'storage', title: 'Foldable Fabric Storage Baskets', desc: 'Soft fabric baskets for shelves and wardrobes that fold flat when not in use.', feats: ['Folds flat when empty', 'Sturdy handles for carrying', 'Neat look on open shelves', 'Suitable for clothes, toys and linens'], added: 9 }, prodMedia('ALF-ST-004', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'st5', sku: 'ALF-ST-005', cat: 'storage', title: 'Multi-Tier Shoe Storage Rack', desc: 'A tiered rack that keeps shoes paired, visible and off the hallway floor.', feats: ['Multiple tiers for family footwear', 'Slim footprint for hallways and wardrobes', 'Helps shoes air between wears', 'Simple self-assembly'], added: 10 }, prodMedia('ALF-ST-005', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),

    /* Household & Lifestyle */
    assign({ id: 'hl1', sku: 'ALF-HL-001', cat: 'household', title: 'Microfibre Cleaning Cloth Set', desc: 'A multipack of soft microfibre cloths for kitchens, bathrooms, glass and screens — washable and reusable.', feats: ['Soft, absorbent microfibre', 'Washable and reusable', 'Suitable for glass, counters and screens', 'Colour variety helps separate tasks'], added: 11 }, prodMedia('ALF-HL-001', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'hl2', sku: 'ALF-HL-002', cat: 'household', title: 'Extendable Floor Mop', desc: 'A flat mop with an extendable handle for hard floors, tiles and laminate — reaches under furniture with ease.', feats: ['Extendable handle suits different heights', 'Flat head reaches under furniture', 'Suitable for hard floors and tiles', 'Reusable mop pads'], added: 12 }, prodMedia('ALF-HL-002', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'hl3', sku: 'ALF-HL-003', cat: 'household', title: 'Collapsible Laundry Basket', desc: 'A space-saving laundry basket that folds down when empty — ideal for smaller homes and student rooms.', feats: ['Collapses flat for storage', 'Carry handles on both sides', 'Ventilated design', 'Suitable for laundry and general carrying'], added: 13 }, prodMedia('ALF-HL-003', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'hl4', sku: 'ALF-HL-004', cat: 'household', title: 'Reusable Lint Roller', desc: 'A washable, reusable lint roller for removing pet hair and fluff from clothes and upholstery.', feats: ['Reusable — no refill sheets to buy', 'Quick pick-up for pet hair and lint', 'Compact for drawers and travel', 'Easy to rinse clean'], added: 14 }, prodMedia('ALF-HL-004', [400, 800], 900, 900, 'REFERENCE_PREVIEW')),
    assign({ id: 'hl5', sku: 'ALF-HL-005', cat: 'household', title: 'Bathroom Soap Dispenser Set', desc: 'A matching dispenser set for hand wash and lotion that keeps the sink area looking calm and coordinated.', feats: ['Matching set for a tidy sink area', 'Pump action for controlled dispensing', 'Refillable — use your preferred soap', 'Suitable for bathroom or kitchen'], added: 15 }, prodMedia('ALF-HL-005', [400, 800], 828, 828, 'REFERENCE_PREVIEW')),

    /* Garden & Outdoor */
    assign({ id: 'go1', sku: 'ALF-GO-001', cat: 'garden', title: 'Garden Hand Tool Set', desc: 'The hand tools every gardener reaches for — trowel, fork and cultivator for beds, borders and pots.', feats: ['Core tools for planting and weeding', 'Comfortable handles for longer sessions', 'Suitable for beds, borders and containers', 'A practical starter or replacement set'], added: 16 }, prodMedia('ALF-GO-001', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'go2', sku: 'ALF-GO-002', cat: 'garden', title: 'Watering Can', desc: 'A classic watering can for beds and containers, with a rose head for a gentle, even flow.', feats: ['Rose head for gentle watering', 'Balanced handle for controlled pouring', 'Suitable for indoor plants and outdoor beds', 'Easy to fill from tap or water butt'], added: 17 }, prodMedia('ALF-GO-002', [400], 800, 800, 'REFERENCE_PREVIEW')),
    assign({ id: 'go3', sku: 'ALF-GO-003', cat: 'garden', title: 'Garden Hose Spray Nozzle', desc: 'An adjustable spray nozzle that switches from a soft shower for seedlings to a jet for cleaning paths.', feats: ['Adjustable spray patterns', 'Fits standard garden hoses', 'Useful for watering and cleaning', 'Trigger control helps save water'], added: 18 }, prodMedia('ALF-GO-003', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'go4', sku: 'ALF-GO-004', cat: 'garden', title: 'Solar Garden Path Lights', desc: 'Solar-powered stake lights that charge by day and light paths, borders and driveways after dark.', feats: ['Solar powered — no wiring needed', 'Automatic dusk-to-dawn glow', 'Stake design pushes into soil or lawn', 'For paths, borders and driveways'], added: 19 }, prodMedia('ALF-GO-004', [400], 800, 800, 'REFERENCE_PREVIEW')),
    assign({ id: 'go5', sku: 'ALF-GO-005', cat: 'garden', title: 'Outdoor Plant Pot Set', desc: 'A set of plant pots for herbs, flowers and shrubs on patios, balconies and doorsteps.', feats: ['Suitable for herbs, flowers and small shrubs', 'For patios, balconies and gardens', 'Classic look suits most outdoor spaces', 'Easy to move and replant'], added: 20 }, prodMedia('ALF-GO-005', [400], 800, 800, 'REFERENCE_PREVIEW')),

    /* Office & Stationery */
    assign({ id: 'of1', sku: 'ALF-OF-001', cat: 'office', title: 'A5 Hardcover Notebook Set', desc: 'Smart A5 hardcover notebooks for meetings, study and journaling — a desk and bag staple.', feats: ['A5 size — portable and practical', 'Hardcover protects pages in a bag', 'Suitable for notes, lists and journaling', 'Clean, professional look'], added: 21 }, prodMedia('ALF-OF-001', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'of2', sku: 'ALF-OF-002', cat: 'office', title: 'Ballpoint Pen Multipack', desc: 'A value multipack of smooth-writing ballpoint pens for home, school and office drawers.', feats: ['Smooth everyday writing', 'Multipack value for shared spaces', 'Comfortable grip for longer writing', 'Keep spares in every room'], added: 22 }, prodMedia('ALF-OF-002', [400, 800], 900, 900, 'REFERENCE_PREVIEW')),
    assign({ id: 'of3', sku: 'ALF-OF-003', cat: 'office', title: 'Desktop File Organiser', desc: 'An upright organiser that keeps letters, folders and notebooks visible and within reach on your desk.', feats: ['Multiple sections for files and post', 'Upright design saves desk space', 'Keeps paperwork visible, not buried', 'Suitable for home offices and reception desks'], added: 23 }, prodMedia('ALF-OF-003', [400, 800], 900, 900, 'REFERENCE_PREVIEW')),
    assign({ id: 'of4', sku: 'ALF-OF-004', cat: 'office', title: 'Sticky Note & Page Marker Set', desc: 'Sticky notes and page markers for reminders, revision and marking up documents without damage.', feats: ['Notes and markers in one set', 'Marks pages without damaging paper', 'Handy for study and office work', 'Bright colours stand out on the page'], added: 24 }, prodMedia('ALF-OF-004', [400], 800, 800, 'REFERENCE_PREVIEW')),
    assign({ id: 'of5', sku: 'ALF-OF-005', cat: 'office', title: 'Adjustable Desk Organiser', desc: 'A configurable desk organiser with compartments for pens, phone, notes and small accessories.', feats: ['Compartments for everyday desk items', 'Helps clear desk clutter', 'Suitable for home and office desks', 'Keeps essentials within reach'], added: 25 }, prodMedia('ALF-OF-005', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    /* Electronics & Accessories */
    assign({ id: 'el1', sku: 'ALF-EL-001', cat: 'electronics', title: 'Foldable Phone Stand', desc: 'A folding stand that holds your phone at a comfortable angle for video calls, recipes and watching — then slips into a pocket.', feats: ['Adjustable viewing angle', 'Folds flat for travel', 'For calls, video and kitchen recipes', 'Suitable for most smartphones'], added: 26 }, prodMedia('ALF-EL-001', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'el2', sku: 'ALF-EL-002', cat: 'electronics', title: 'USB-C Charging Cable', desc: 'A durable USB-C cable for charging and syncing phones, tablets and accessories at home or on the go.', feats: ['USB-C connectors for modern devices', 'For charging and data sync', 'Handy spare for home, office or car', 'Final specification confirmed at launch'], added: 27 }, prodMedia('ALF-EL-002', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'el3', sku: 'ALF-EL-003', cat: 'electronics', title: 'Cable Management Clips Set', desc: 'Self-adhesive clips that keep charging cables on the desk edge instead of the floor.', feats: ['Keeps cables tidy and reachable', 'Self-adhesive backing', 'Suitable for desks and bedside tables', 'A small fix for everyday cable chaos'], added: 28 }, prodMedia('ALF-EL-003', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'el4', sku: 'ALF-EL-004', cat: 'electronics', title: 'Wireless Mouse', desc: 'A comfortable wireless mouse with a USB receiver — no cable clutter on your desk.', feats: ['Wireless connection via USB receiver', 'Comfortable shape for daily use', 'Suitable for laptops and desktops', 'Final specification confirmed at launch'], added: 29 }, prodMedia('ALF-EL-004', [400, 800], 900, 900, 'REFERENCE_PREVIEW')),
    assign({ id: 'el5', sku: 'ALF-EL-005', cat: 'electronics', title: 'Multi-Port USB Hub', desc: 'Expand one USB port into several for keyboards, drives and accessories on laptops with limited ports.', feats: ['Multiple ports from a single connection', 'Useful for modern slim laptops', 'Connect drives, keyboards and more', 'Final specification confirmed at launch'], added: 30 }, prodMedia('ALF-EL-005', [400, 800], 900, 900, 'REFERENCE_PREVIEW')),

    /* Personal & Everyday */
    assign({ id: 'pe1', sku: 'ALF-PE-001', cat: 'personal', title: 'Insulated Reusable Water Bottle', desc: 'A reusable insulated bottle for the gym, desk and commute — ditch single-use plastic for good.', feats: ['Insulated wall helps keep drinks cooler or warmer for longer', 'Reusable alternative to single-use bottles', 'Leak-resistant lid for bags', 'Suitable for work, gym and travel'], added: 31 }, prodMedia('ALF-PE-001', [400], 800, 800, 'REFERENCE_PREVIEW')),
    assign({ id: 'pe2', sku: 'ALF-PE-002', cat: 'personal', title: 'Compact Travel Umbrella', desc: 'A small umbrella that lives in your bag or car door pocket, ready for British weather.', feats: ['Compact fold for bags and glove boxes', 'Quick open when the rain starts', 'Lightweight to carry daily', 'A British-weather essential'], added: 32 }, prodMedia('ALF-PE-002', [400, 800], 1024, 1024, 'CONCEPT_AI_GENERATED')),
    assign({ id: 'pe3', sku: 'ALF-PE-003', cat: 'personal', title: 'Everyday Canvas Tote Bag', desc: 'A sturdy canvas tote for shopping, books and daily carry — stronger than a bag for life.', feats: ['Durable canvas construction', 'Roomy main compartment', 'Comfortable shoulder straps', 'Reusable for shopping and everyday carry'], added: 33 }, prodMedia('ALF-PE-003', [400, 800], 863, 863, 'REFERENCE_PREVIEW')),
    assign({ id: 'pe4', sku: 'ALF-PE-004', cat: 'personal', title: 'Travel Toiletry Organiser', desc: 'A zip organiser that keeps toiletries together and protects the rest of your luggage from leaks.', feats: ['Multiple pockets for bottles and brushes', 'Hanging hook for hotel bathrooms', 'Wipe-clean lining', 'Fits neatly inside suitcases'], added: 34 }, prodMedia('ALF-PE-004', [400, 800], 900, 900, 'REFERENCE_PREVIEW')),
    assign({ id: 'pe5', sku: 'ALF-PE-005', cat: 'personal', title: 'Key & Everyday Carry Organiser', desc: 'A compact organiser that stops keys jangling and scratching your phone in your pocket or bag.', feats: ['Keeps keys compact and quiet', 'Helps protect phone screens from scratches', 'Slim enough for pockets and small bags', 'Quick access to house and car keys'], added: 35 }, prodMedia('ALF-PE-005', [400, 800], 900, 900, 'REFERENCE_PREVIEW'))
  ];

  var FAQS = [
    { q: 'When can I place an order?', a: 'ALFROR is in pre-launch. The catalogue you see is a preview: add items to your basket and submit an order enquiry, and we will reply by email with confirmed prices, delivery options and a secure payment link as soon as ordering opens for that product.' },
    { q: 'Why do products not show prices yet?', a: 'We only publish a price once the product, its specification and its stock are verified. Showing an invented price would be misleading, so every item is marked Coming Soon with “Price TBC” until launch confirmation.' },
    { q: 'How much is delivery?', a: 'Delivery areas, services and charges are being finalised and will be published in our Shipping & Delivery policy before ordering opens. Your order enquiry confirmation email will always state the delivery charge before any payment is taken.' },
    { q: 'What is your returns policy?', a: 'A draft Returns & Refunds policy is available in the footer. Final terms — including the returns address and time limits — will be confirmed before launch and will respect your UK consumer rights.' },
    { q: 'Which payment methods will you accept?', a: 'Card payments will be offered through a recognised payment provider once our merchant account is approved. We never ask for card details by email or phone, and this website does not collect card details in demo mode.' },
    { q: 'How do I contact ALFROR LTD?', a: 'Email alfrorltd@gmail.com or call +44 7482 789768. We reply to product questions, launch enquiries and wholesale questions directly.' }
  ];

  var POLICIES = {
    shipping: {
      title: 'Shipping & Delivery Policy',
      body: '<p>This policy is being finalised ahead of launch and will be confirmed before any order is accepted.</p><h2>What to expect</h2><p>Delivery regions, services, charges and dispatch times will be published here once our fulfilment arrangements are confirmed. Every order confirmation will state the delivery service and charge before payment is taken.</p><h2>Order enquiries</h2><p>While the store is in pre-launch demo mode, submitting checkout creates an enquiry only — nothing is dispatched and no payment is taken.</p><h2>Questions</h2><p>Email <a href="mailto:alfrorltd@gmail.com">alfrorltd@gmail.com</a> or call <a href="tel:+447482789768">+44 7482 789768</a>.</p>'
    },
    returns: {
      title: 'Returns & Refunds Policy',
      body: '<p>This policy is being finalised ahead of launch and will be confirmed before any order is accepted. Nothing in it removes your statutory rights as a UK consumer.</p><h2>Changing your mind</h2><p>Final return windows, conditions and the returns address will be published here before ordering opens. Under UK distance-selling rules, consumers generally have 14 days to cancel an online order — our confirmed policy will set out exactly how to do this with ALFROR LTD.</p><h2>Faulty items</h2><p>If an item arrives faulty or not as described, contact us promptly at <a href="mailto:alfrorltd@gmail.com">alfrorltd@gmail.com</a> with your order reference and we will arrange a repair, replacement or refund as required by law.</p>'
    },
    privacy: {
      title: 'Privacy Policy',
      body: '<p>ALFROR LTD respects your privacy. This page explains, in plain language, what happens to information connected with this website while we are in pre-launch.</p><h2>Information you send us</h2><p>When you email us, join the launch list or submit an order enquiry, the details you provide (such as your name, email address and message) are used only to respond to you and to manage your enquiry. Launch-list emails are used for the launch announcement only.</p><h2>This preview website</h2><p>This catalogue preview runs entirely in your browser. Your basket and wishlist are held only in this tab while you browse and are not sent to us unless you choose to email an enquiry.</p><h2>Your rights</h2><p>You can ask us at any time what personal information we hold about you, and ask for it to be corrected or deleted, by emailing <a href="mailto:alfrorltd@gmail.com">alfrorltd@gmail.com</a>. A full, reviewed privacy policy will be published before live ordering begins.</p>'
    },
    terms: {
      title: 'Terms & Conditions',
      body: '<p>These draft terms cover use of the ALFROR LTD catalogue preview at alfror.com and will be replaced with reviewed terms before live trading begins.</p><h2>Catalogue preview</h2><p>Products shown are launch candidates. Descriptions and images are illustrative of the intended product range; final specifications, prices and availability are confirmed by email before any contract is formed. A basket or order enquiry is not an order and does not oblige either party.</p><h2>Prices</h2><p>All prices, once published, will be in GBP (£). No price is shown — and no payment is taken — for any product until it is confirmed at launch.</p><h2>Contact</h2><p>ALFROR LTD · alfror.com · <a href="mailto:alfrorltd@gmail.com">alfrorltd@gmail.com</a> · <a href="tel:+447482789768">+44 7482 789768</a></p>'
    }
  };

  global.ALFROR_CATALOG = {
    email: 'alfrorltd@gmail.com',
    phone: '+44 7482 789768',
    siteOrigin: 'https://www.alfror.com',
    categories: CATS,
    products: PRODUCTS,
    faqs: FAQS,
    policies: POLICIES
  };
})(window);
