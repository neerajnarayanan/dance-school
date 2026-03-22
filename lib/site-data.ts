export type DanceForm = {
  slug: string;
  name: string;
  origin: string;
  description: string;
  highlights: string[];
  imageUrl: string;
};

export type SiteContent = {
  schoolName: string;
  tagline: string;
  homeHeroTitle: string;
  homeIntro: string;
  schoolExperienceTitle: string;
  schoolExperienceDescription: string;
  schoolExperienceItems: string[];
  aboutPageTitle: string;
  aboutPageDescription: string;
  aboutPhilosophyTitle: string;
  aboutPhilosophyBody: string;
  aboutPoints: string[];
  contactPageTitle: string;
  contactPageDescription: string;
  contactInquiryTitle: string;
  contactInquiryBody: string;
  contactEmail: string;
  contactPhone: string;
  location: string;
  whatsappNumber: string;
};

export type GalleryPreviewItem = {
  title: string;
  category: string;
  description: string;
  tone: string;
};

export const danceForms: DanceForm[] = [
  {
    slug: "mohiniyattam",
    name: "Mohiniyattam",
    origin: "Kerala",
    description:
      "Mohiniyattam is presented as the graceful, lyrical soul of Samanvaya, with emphasis on fluid lines, expressive abhinaya, and measured rhythm.",
    highlights: ["Soft circular movement", "Expressive storytelling", "Classical Kerala heritage"],
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Mohiniyattam%20dance%20performance%20by%20Guru%20Jaya%20Prava%20Menon%27s%20disciples%20at%20Youth%20Festival%202012%20Delhi%20IMG%203064%2007.jpg"
  },
  {
    slug: "bharatanatyam",
    name: "Bharatanatyam",
    origin: "Tamil Nadu",
    description:
      "Bharatanatyam brings strong geometry, rhythmic precision, and devotional depth, balancing poise with dynamic footwork and sculptural form.",
    highlights: ["Strong adavus", "Temple-rooted tradition", "Powerful stage presence"],
    imageUrl:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Bharatanatyam%20danseuse.jpg"
  }
];

export const galleryPreview: GalleryPreviewItem[] = [
  {
    title: "Stage Presence",
    category: "",
    description: "A glimpse of costume, expression, and choreography that students can aspire toward.",
    tone: "from-[#6b8c6a] via-[#8eab8b] to-[#c6d4b8]"
  },
  {
    title: "Class Practice",
    category: "Student Journey",
    description: "Moments from guided practice, abhinaya work, and movement training.",
    tone: "from-[#557256] via-[#7d9478] to-[#bdcfb7]"
  },
  {
    title: "Cultural Detail",
    category: "Tradition",
    description: "The textures of jewellery, costume, and classical presentation that shape each recital.",
    tone: "from-[#637564] via-[#8fa78b] to-[#c8d6c0]"
  }
];

export const siteContent: SiteContent = {
  schoolName: "Samanvaya",
  tagline: "Classical dance training rooted in grace, discipline, and cultural continuity.",
  homeHeroTitle: "A classical performing centre shaped with devotion, discipline, and artistry.",
  homeIntro:
    "Samanvaya is imagined as a nurturing performing centre where tradition and expression meet. The site introduces the school, its dance forms, and a gallery that can be updated by the admin panel.",
  schoolExperienceTitle: "The Samanvaya Experience",
  schoolExperienceDescription:
    "At Samanvaya, students grow through disciplined training, expressive movement, and a deep connection to the cultural spirit of Mohiniyattam and Bharatanatyam.",
  schoolExperienceItems: [
    "Introduce Mohiniyattam through its flowing torso work, lyrical abhinaya, and Kerala-rooted elegance.",
    "Present Bharatanatyam with clarity around posture, rhythm, geometry, and devotional stage energy.",
    "Show new students how training, rehearsal, and performance come together in a disciplined learning space."
  ],
  aboutPageTitle: "A space where classical movement is taught with patience, rigor, and reverence.",
  aboutPageDescription:
    "This page shares the school story, teaching philosophy, faculty spirit, and the values new families can expect when they discover Samanvaya.",
  aboutPhilosophyTitle: "Teaching philosophy",
  aboutPhilosophyBody:
    "Samanvaya can present itself as a school that develops both technical grounding and expressive confidence. This section is designed to evolve over time from the admin panel.",
  aboutPoints: ["Structured training", "Performance preparation", "Cultural continuity"],
  contactPageTitle: "Keep inquiries simple and welcoming for new students and families.",
  contactPageDescription:
    "This section can be connected to your actual phone number, email, class location, and social links from the admin content settings.",
  contactInquiryTitle: "Inquiry flow",
  contactInquiryBody:
    "In the next stage, this page can connect to a WhatsApp inquiry CTA or direct contact workflow. For now, it gives the site a complete visitor journey while the content management system is in place.",
  contactEmail: "hello@samanvaya.example",
  contactPhone: "+91 7907709463",
  location: "Add your studio address here",
  whatsappNumber: "917907709463"
};
