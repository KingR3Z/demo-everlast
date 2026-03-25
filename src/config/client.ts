export const client = {
  // Business Details
  name: "Everlast",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in Canterbury.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "01227 375275",
  email: "",
  website: "",

  // Location
  address: "Canterbury",
  city: "Canterbury",
  county: "",
  postcode: "",
  basedIn: "Canterbury",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "7",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "Sam Hitchcock", rating: 5, text: "The majority of staff are friendly, the steam room and pool are nice. The gym has a nice variety of machines, some are in need of repair on the padding but overall good. If joining i highly recommend recording the interaction as they can be …  ", date: "6 months ago" },
    { name: "Veijo Sinerva", rating: 5, text: "Been a member nearly a year. Pretty good gym with swimming pool and a steam room. Overall good vibes nice staff for sure! Would be 5 stars but equipment is outdated. ", date: "3 months ago" },
    { name: "Lawrence Clark", rating: 5, text: "DONT GO TO THIS GYM  There was no air con for months. Every other week a new machine breaks. There is …  ", date: "5 months ago" },
    { name: "Andrew AST", rating: 5, text: "5 Stars – Great Experience at Everlast Gym Canterbury  I visited Everlast Gym in Canterbury on a bank holiday Monday using their free …  ", date: "9 months ago" },
    { name: "beth fuller", rating: 5, text: "Really loved my time at this gym. However it was cancelling my membership that was the issue. …  ", date: "7 months ago" },
    { name: "Hakan OZLU", rating: 5, text: "It was extremely hot in the gym today and they didn’t turn on the air conditioning. It was really uncomfortable to work out in this heat. For a gym of this size and brand, you would expect proper ventilation and climate control, especially during hot", date: "8 months ago" },
    { name: "xValkyriee v", rating: 5, text: "If I could rate this gym zero stars, I would. I’ve been to a few amount of gyms, and by far this is the worst one I have ever signed up to. To begin with, the gym is absolutely vile with the toilets being clogged up by human faeces or the …  ", date: "8 months ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Everlast | Landscaper in Canterbury",
    description: "Professional landscaper in Canterbury. 5.0-star rated on Google. Call for a free quote.",
  },
};
