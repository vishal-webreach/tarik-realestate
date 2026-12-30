// ============================================================================
// SITE CONFIG — centralizes values the reference design repeated inline
// (nav links appeared in both Header and Footer; contact info is still
// unconfirmed). Update the PRE-LAUNCH fields below before going live.
//   [x] contact.phone — confirmed from client-supplied profile poster
//   [x] contact.email — confirmed
//   [ ] agent.licenseNumber — not yet supplied
//   [x] forms.endpoint — pointed at tarikrealestate.com; still assumes the
//       PHP backend is hosted on that same domain — confirm and adjust if
//       /server actually lives on a different host (see /server/README.md)
//   [x] astro.config.mjs `site`/`base` — set to tarikrealestate.com / '/'
//   [ ] seoConfig.twitterHandle — add if/when a social handle exists
//   [x] BaseLayout.astro robots meta — now "index, follow" site-wide
// ============================================================================

export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Recent Sales", href: "#properties" },
  { label: "About", href: "#about" },
  { label: "Areas", href: "#areas" },
  { label: "Resources", href: "#insights" },
  { label: "Contact", href: "#contact" },
];

export const siteConfig = {
  business: {
    name: "Tarik Real Estate",
    tagline: "Northern Virginia · DMV",
  },
  agent: {
    name: "Tarik",
    fullName: "Tarik Jabrane",
    title: "REALTOR®",
    // Client's own wording — confirm the exact registered brokerage name.
    broker: "Keller Williams / KW United",
    // Tarik's Keller Williams profile page. Every KW logo and mention on the
    // site links here; leave undefined to show them unlinked.
    brokerUrl: "https://tjabrane.kw.com/" as string | undefined,
    licenseNumber: "VA License #000000", // TODO: CLIENT TO CONFIRM
  },
  contact: {
    phone: "703-862-1119",
    phoneHref: "tel:+17038621119",
    smsHref: "sms:+17038621119",
    // Same number as phone/phoneHref above — wa.me needs it digits-only, no "+".
    whatsappHref: `https://wa.me/17038621119?text=${encodeURIComponent("Hi Tarik, let's talk!")}`,
    email: "tjabrane@kw.com",
    location: "Northern Virginia",
    serviceArea: "Serving the Northern Virginia & DMV area",
  },
  areasServed: ["Alexandria", "Fairfax County", "Arlington", "Loudoun County", "Prince William County"],
  socialLinks: {
    facebook: "https://www.facebook.com/share/1JFwnksybs/?mibextid=wwXIfr",
    instagram: "https://www.instagram.com/jabrane_real_estate_group?stkn=bW1zdXpvZGgwNHk4&utm_source=qr",
    tiktok: "https://www.tiktok.com/@tarikjabranerealtor?_r=1&_t=ZT-99scq4MAaC5",
  },
} as const;

export const formsConfig = {
  // PHP + SendGrid form handler (source in /server). Assumes /server is
  // deployed at this same domain — update if it ends up hosted elsewhere.
  endpoint: "https://tarikrealestate.com/server/enquiry.php",
} as const;

export const seoConfig = {
  defaultDescription:
    "Tarik Real Estate offers expert buying and selling guidance across Northern Virginia: Alexandria, Fairfax, Arlington, Loudoun and Prince William. Local knowledge, personal service, and strategic real estate expertise.",
  keywords: [
    "Northern Virginia real estate",
    "Northern Virginia realtor",
    "DMV homes for sale",
    "Alexandria VA REALTOR",
    "Fairfax County real estate",
    "Arlington VA homes",
    "Loudoun County real estate",
    "Prince William County real estate",
  ],
  twitterHandle: undefined as string | undefined, // TODO: CLIENT TO CONFIRM — social handles, if any
} as const;
