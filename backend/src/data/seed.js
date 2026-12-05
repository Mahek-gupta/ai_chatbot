import PageInfo from "../models/PageInfo.js";

const pages = [
  {
    slug: "menu",
    title: "A little something for every moment",
    subtitle: "Thoughtfully sourced, freshly prepared, and ready when you are.",
    sections: [
      { heading: "Made with care", body: "Seasonal ingredients, familiar favourites, and a few delightful surprises." },
      { heading: "Good to know", body: "Availability may change through the day. Please tell our team about any allergies before ordering." },
    ],
    items: [
      { name: "Masala Paneer Bowl", category: "Mains", price: 289, description: "Char-grilled paneer, fragrant rice, pickled onion, and mint yoghurt.", available: true },
      { name: "Crispy Corn Chaat", category: "Small plates", price: 169, description: "Golden sweet corn, lime, coriander, and a lively house masala.", available: true },
      { name: "Roasted Tomato Pasta", category: "Mains", price: 329, description: "Slow-roasted tomato sauce, basil, parmesan, and handmade pasta.", available: true },
      { name: "Mango Coconut Pudding", category: "Desserts", price: 149, description: "Alphonso mango, silky coconut, and toasted pistachio.", available: false },
      { name: "Cold Brew Tonic", category: "Drinks", price: 139, description: "Slow-steeped coffee with citrus tonic and a hint of orange.", available: true },
      { name: "Garden Greens Salad", category: "Small plates", price: 219, description: "Crunchy seasonal greens, avocado, seeds, and lemon dressing.", available: true },
    ],
  },
  {
    slug: "payment",
    title: "Payments made simple",
    subtitle: "Choose how you pay, with clear fees and secure checkout at every step.",
    sections: [
      { heading: "Your security matters", body: "Card and UPI payments are processed through encrypted, PCI-compliant payment partners. We never store your complete card number or UPI PIN." },
      { heading: "Refunds, without the guesswork", body: "Approved refunds are initiated within 24 hours. UPI usually reflects in 2–5 business days; cards and net banking typically take 5–7 business days, depending on your bank." },
    ],
    items: [
      { name: "UPI", description: "Pay instantly using any UPI-enabled app.", feePercent: 0, icon: "upi" },
      { name: "Credit & debit cards", description: "Visa, Mastercard, RuPay, and American Express.", feePercent: 1.5, icon: "card" },
      { name: "Net banking", description: "Securely pay through your bank.", feePercent: 0, icon: "bank" },
    ],
  },
  {
    slug: "career",
    title: "Do work that feels good",
    subtitle: "Bring your curiosity, your craft, and your whole self. There's room to grow here.",
    sections: [
      { heading: "Life at Meridian", body: "We're a people-first team that believes good work comes from trust, thoughtful collaboration, and room to learn." },
      { heading: "Our hiring promise", body: "Every application is read by a real person. We aim to get back to shortlisted candidates within five business days." },
    ],
    items: [
      { title: "Product Designer", department: "Product", location: "Bengaluru · Hybrid", experience: "3–5 years", skills: ["Figma", "Prototyping", "Design systems"], description: "Shape clear, accessible experiences across our digital products." },
      { title: "Customer Experience Associate", department: "People", location: "Mumbai · On-site", experience: "1–3 years", skills: ["Communication", "Problem solving", "Empathy"], description: "Help customers feel heard and turn tricky moments into great ones." },
      { title: "Full-stack Engineer", department: "Engineering", location: "Remote · India", experience: "4–7 years", skills: ["React", "Node.js", "MongoDB"], description: "Build reliable, useful features from interface to API." },
    ],
  },
  {
    slug: "contact",
    title: "We're right here",
    subtitle: "Questions, ideas, or just want to say hello? Our team would love to hear from you.",
    sections: [
      { heading: "Support hours", body: "Monday–Saturday, 9:00 AM–6:00 PM IST. We usually reply to email within one business day." },
      { heading: "Visit our studio", body: "Drop by for a conversation. Please contact us in advance so we can make sure someone is available." },
    ],
    items: [
      { label: "Email", value: "hello@meridian.example", href: "mailto:hello@meridian.example" },
      { label: "Phone", value: "+91 80 4567 8900", href: "tel:+918045678900" },
      { label: "Office", value: "42 Residency Road, Ashok Nagar, Bengaluru, Karnataka 560025" },
      { label: "Hours", value: "Monday–Saturday · 9:00 AM–6:00 PM IST" },
    ],
  },
];

export async function seedPages() {
  await Promise.all(
    pages.map(({ slug, ...page }) =>
      PageInfo.updateOne({ slug }, { $set: { slug, ...page } }, { upsert: true })
    )
  );
  console.log("Page content seeded.");
}
