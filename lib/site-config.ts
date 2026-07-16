export const siteConfig = {
  name: "Green Campus Initiative",
  acronym: "GCI",
  tagline: "Empowering Youth. Greening Campuses. Transforming Africa.",
  description:
    "A youth-led environmental sustainability platform promoting green campuses, climate action, environmental education, and sustainable development across tertiary institutions in Africa.",
  email: "greencampusinitiatives@gmail.com",
  phone: "",
  address: "Obafemi Awolowo University, Ile-Ife, Osun State, Nigeria",
  url: "https://greencampusinitiative.org",
  logo: "/assets/logo/gci-official-logo.png",
  ogImage: "/og-image.png",
  socials: {
    facebook: "https://web.facebook.com/profile.php?id=61587728591119",
    instagram: "https://www.instagram.com/p/thim_bright/",
    linkedin: "https://www.linkedin.com/in/timothy-akinola-72b003281/",
    twitter: "https://twitter.com/greencampusinit",
    youtube: "https://youtube.com/greencampusinit",
  },
  newsletterEndpoint: process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT || "",
  paypal: {
    clientId: process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "",
  },
  stripe: {
    paymentLink: process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK || "",
  },
};
