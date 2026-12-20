// ============================================================
// REBRAND GUIDE: edit THIS file only.
// Change the brand name, contact details, prices, catalogue,
// packages and FAQs here — the whole site updates itself.
// ============================================================
export const brand = {
  name: "Velora", suffix: "Skin Lab",
  tagline: "Clinical skincare, calmly explained.", city: "Mumbai, India",
  email: "hello@veloraskin.example", phone: "+91 90000 10001",
  currency: "\u20b9", hero: "Skin first.\nHype never.", lede: "A complete skincare storefront with a guided routine quiz, ingredient transparency, bundle building and a working basket \u2014 ready for a buyer to rebrand in an afternoon.",
  calc: (a:number,b:number,money:(n:number)=>string)=>`A ${a}-product routine lasting about ${b} weeks costs roughly <strong>${money(Math.round(a*1050))}</strong> per cycle — about <strong>${money(Math.round(a*1050/Math.max(b,1)))}</strong> per week.`,
};
export const categories = ["Cleanse", "Treat", "Moisturise", "Protect"];
export const items = [{name:"Cloud Milk Cleanser",category:"Cleanse",price:890,blurb:"Oat and panthenol, pH 5.5, removes sunscreen without tightness.",detail:"Oat and panthenol, pH 5.5, removes sunscreen without tightness. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Azelaic 10% Serum",category:"Treat",price:1240,blurb:"For uneven tone and congestion, buffered for daily use.",detail:"For uneven tone and congestion, buffered for daily use. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Barrier Repair Cream",category:"Moisturise",price:1490,blurb:"Ceramides and squalane in a whipped, non-greasy base.",detail:"Ceramides and squalane in a whipped, non-greasy base. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Invisible SPF 50",category:"Protect",price:990,blurb:"No white cast, sits cleanly under makeup.",detail:"No white cast, sits cleanly under makeup. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Rice Enzyme Polish",category:"Cleanse",price:760,blurb:"Twice-weekly gentle resurfacing for dull days.",detail:"Twice-weekly gentle resurfacing for dull days. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Niacinamide 5% Toner",category:"Treat",price:840,blurb:"Layers under everything, calms visible redness.",detail:"Layers under everything, calms visible redness. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Overnight Recovery Mask",category:"Moisturise",price:1680,blurb:"Wake up to calmer, bouncier skin.",detail:"Wake up to calmer, bouncier skin. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."},
{name:"Tinted Mineral SPF 40",category:"Protect",price:1120,blurb:"Sheer tint, zinc-only filters, matte finish.",detail:"Sheer tint, zinc-only filters, matte finish. Includes clear next steps, honest scope and support details that a buyer can edit in this data file."}];
export const features = [
 {
  "title": "Ingredient transparency",
  "blurb": "Every active lists its percentage, source and what it actually does \u2014 no mystery blends."
 },
 {
  "title": "Routine quiz",
  "blurb": "A four-question flow that maps skin type and concern to a starter routine."
 },
 {
  "title": "Bundle builder",
  "blurb": "Add products to the basket and watch the bundle discount apply live."
 },
 {
  "title": "Refill reminders",
  "blurb": "A simple cadence planner so customers reorder before they run out."
 },
 {
  "title": "Shade & finish guide",
  "blurb": "Filters by finish and concern instead of overwhelming shade charts."
 },
 {
  "title": "Dermatologist-reviewed copy",
  "blurb": "Claims written to stay honest and advertising-safe."
 }
];
export const packages = [
 {
  "name": "Starter Routine",
  "price": 2490,
  "includes": [
   "Cleanser + moisturiser + SPF",
   "Free routine card",
   "Email support"
  ]
 },
 {
  "name": "Complete Ritual",
  "price": 4490,
  "includes": [
   "Full AM/PM routine",
   "Free shipping",
   "Quarterly skin check-in"
  ]
 },
 {
  "name": "Clinic Partner",
  "price": 9990,
  "includes": [
   "White-label packaging",
   "Staff training kit",
   "Priority restocking"
  ]
 }
];
export const faqs = [
 {
  "q": "Is Velora suitable for sensitive skin?",
  "a": "Formulas are fragrance-free and patch-test guidance is printed on every carton."
 },
 {
  "q": "How do I rebrand this store?",
  "a": "Edit src/data.ts \u2014 brand, prices, products and contact details live in one file."
 },
 {
  "q": "Do you ship internationally?",
  "a": "The checkout flow is ready; connect your courier account to enable live rates."
 },
 {
  "q": "Can I change the currency?",
  "a": "Yes \u2014 currency symbol and prices are data-driven throughout."
 },
 {
  "q": "Is the quiz medical advice?",
  "a": "No. It is a product-matching aid and says so clearly on screen."
 }
];
