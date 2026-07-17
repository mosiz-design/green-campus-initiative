import {
  TreePine,
  Users,
  HeartHandshake,
  Building2,
  type LucideIcon,
} from "lucide-react";

export interface Program {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  color: string;
  date: string;
  venue: string;
  isUpcoming: boolean;
  registrationLink?: string;
  gallery?: string[];
  recap?: string;
  agenda?: string[];
  speakers?: string[];
}

export const programs: Program[] = [
  {
    id: "green-campus-summit",
    title: "Green Campus Summit",
    description:
      "Our flagship annual convergence of student sustainability leaders, academics, and policymakers sharing ideas, building networks, and shaping green campus agendas across Africa.",
    icon: "Building2",
    image: "/assets/events/green-campus-summit-2025-flyer.jpg",
    color: "#166534",
    date: "2025-11-12T09:00:00",
    venue: "Obafemi Awolowo University, Ile-Ife, Nigeria",
    isUpcoming: true,
    registrationLink: "/contact/",
    agenda: [
      "Opening keynote: State of Green Campuses",
      "Student-led climate innovation showcase",
      "Workshop: Building sustainable campuses",
      "Panel: Partnerships for impact",
      "Awards and closing ceremony",
    ],
    speakers: ["Dr. Adaobi Nwosu", "Chidi Okonkwo", "Fatima Bello"],
    gallery: [
      "https://images.pexels.com/photos/16629768/pexels-photo-16629768.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/17893014/pexels-photo-17893014.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: "climate-campaigns",
    title: "Climate Campaigns",
    description:
      "Awareness and advocacy drives that mobilize students around climate justice, carbon literacy, and local environmental policy action.",
    icon: "Globe2",
    image: "https://images.pexels.com/photos/35704910/pexels-photo-35704910.jpeg?auto=compress&cs=tinysrgb&w=800",
    color: "#10b981",
    date: "2025-09-20T10:00:00",
    venue: "Universities across Nigeria",
    isUpcoming: true,
    registrationLink: "/volunteer/",
    gallery: [
      "https://images.pexels.com/photos/7683887/pexels-photo-7683887.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: "tree-planting",
    title: "Tree Planting",
    description:
      "Campus-wide afforestation and reforestation exercises that restore biodiversity, create shade, and offset carbon footprints one tree at a time.",
    icon: "TreePine",
    image: "/assets/events/tree-planting-campaign-2026-flyer.jpg",
    color: "#84cc16",
    date: "2026-06-05T08:00:00",
    venue: "Multiple Campuses across Africa",
    isUpcoming: true,
    registrationLink: "/volunteer/",
    agenda: ["Opening assembly", "Tree planting sessions", "Environmental pledge", "Community dialogue"],
    speakers: ["Amina Yusuf", "Emeka Okafor"],
    gallery: [
      "https://images.pexels.com/photos/8543586/pexels-photo-8543586.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/9324333/pexels-photo-9324333.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: "recycling-initiatives",
    title: "Recycling Initiatives",
    description:
      "Waste sorting, collection, and upcycling programs that turn campus refuse into resources while promoting a circular economy mindset.",
    icon: "Recycle",
    image: "https://images.pexels.com/photos/9543732/pexels-photo-9543732.jpeg?auto=compress&cs=tinysrgb&w=800",
    color: "#0f766e",
    date: "2025-04-18T10:00:00",
    venue: "Ahmadu Bello University, Zaria",
    isUpcoming: true,
    registrationLink: "/contact/",
    agenda: ["Waste audit tutorial", "Recycling station setup", "Upcycling competition", "Action plan development"],
    speakers: ["Prof. Usman Aliyu"],
  },
  {
    id: "sustainability-workshops",
    title: "Sustainability Workshops",
    description:
      "Hands-on training sessions on eco-friendly practices, renewable energy, water conservation, and sustainable consumption.",
    icon: "GraduationCap",
    image: "/assets/events/sustainability-workshop-flyer.jpg",
    color: "#166534",
    date: "2025-08-15T10:00:00",
    venue: "Obafemi Awolowo University, Ile-Ife",
    isUpcoming: true,
    registrationLink: "/contact/",
    gallery: [
      "https://images.pexels.com/photos/16629768/pexels-photo-16629768.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: "green-leadership-academy",
    title: "Green Leadership Academy",
    description:
      "A leadership incubator equipping young environmental champions with skills in project management, advocacy, and community organizing.",
    icon: "Trophy",
    image: "https://images.pexels.com/photos/6281733/pexels-photo-6281733.jpeg?auto=compress&cs=tinysrgb&w=800",
    color: "#10b981",
    date: "2025-07-01T09:00:00",
    venue: "Online & selected campuses",
    isUpcoming: true,
    registrationLink: "/contact/",
  },
  {
    id: "campus-clean-up",
    title: "Campus Clean-up",
    description:
      "Student volunteer drives that keep campuses clean, raise environmental awareness, and foster collective responsibility for shared spaces.",
    icon: "HeartHandshake",
    image: "https://images.pexels.com/photos/36713460/pexels-photo-36713460.jpeg?auto=compress&cs=tinysrgb&w=800",
    color: "#84cc16",
    date: "2025-05-24T07:00:00",
    venue: "GCI campus chapters nationwide",
    isUpcoming: true,
    registrationLink: "/volunteer/",
    gallery: [
      "https://images.pexels.com/photos/36713504/pexels-photo-36713504.jpeg?auto=compress&cs=tinysrgb&w=800",
      "https://images.pexels.com/photos/36713456/pexels-photo-36713456.jpeg?auto=compress&cs=tinysrgb&w=800",
    ],
  },
  {
    id: "research-innovation",
    title: "Research & Innovation",
    description:
      "Supporting student-led research, green tech prototypes, and data-driven solutions to campus and community environmental challenges.",
    icon: "Lightbulb",
    image: "https://images.pexels.com/photos/16810769/pexels-photo-16810769.jpeg?auto=compress&cs=tinysrgb&w=800",
    color: "#0f766e",
    date: "2025-10-10T09:00:00",
    venue: "Partner universities & innovation hubs",
    isUpcoming: true,
    registrationLink: "/contact/",
  },
];

export interface Event {
  id: string;
  title: string;
  date: string;
  location: string;
  description: string;
  image: string;
  isUpcoming: boolean;
  agenda?: string[];
  speakers?: string[];
  registrationLink?: string;
}

export const events: Event[] = [
  {
    id: "green-campus-summit-2025",
    title: "Green Campus Summit 2025",
    date: "2025-11-12T09:00:00",
    location: "Obafemi Awolowo University, Ile-Ife, Nigeria",
    description:
      "Our flagship annual summit brings together sustainability champions from across Africa for learning, networking, and action planning.",
    image: "/assets/events/green-campus-summit-2025-flyer.jpg",
    isUpcoming: true,
    agenda: [
      "Opening keynote: State of Green Campuses",
      "Student-led climate innovation showcase",
      "Workshop: Building sustainable campuses",
      "Panel: Partnerships for impact",
      "Awards and closing ceremony",
    ],
    speakers: ["Dr. Adaobi Nwosu", "Chidi Okonkwo", "Fatima Bello"],
    registrationLink: "/contact/",
  },
  {
    id: "tree-planting-2026",
    title: "National Tree Planting Campaign 2026",
    date: "2026-06-05T08:00:00",
    location: "Multiple Campuses across Africa",
    description:
      "Join thousands of students as we plant trees across tertiary institutions in celebration of World Environment Day.",
    image: "/assets/events/tree-planting-campaign-2026-flyer.jpg",
    isUpcoming: true,
    agenda: ["Opening assembly", "Tree planting sessions", "Environmental pledge", "Community dialogue"],
    speakers: ["Amina Yusuf", "Emeka Okafor"],
    registrationLink: "/volunteer/",
  },
  {
    id: "sustainability-workshop-2025",
    title: "Sustainability Workshop 2025",
    date: "2025-08-15T10:00:00",
    location: "Obafemi Awolowo University, Ile-Ife",
    description:
      "A hands-on workshop on eco-friendly practices, renewable energy, water conservation, and sustainable consumption for campus leaders.",
    image: "/assets/events/sustainability-workshop-flyer.jpg",
    isUpcoming: true,
    agenda: ["Waste audit tutorial", "Recycling station setup", "Upcycling competition", "Action plan development"],
    speakers: ["Prof. Usman Aliyu"],
    registrationLink: "/contact/",
  },
  {
    id: "climate-campaign-2024",
    title: "Climate Action Campus Tour 2024",
    date: "2024-09-20T10:00:00",
    location: "Universities across Nigeria",
    description:
      "A nationwide awareness campaign that reached over 50,000 students with climate education and advocacy training.",
    image: "https://images.pexels.com/photos/7683887/pexels-photo-7683887.jpeg?auto=compress&cs=tinysrgb&w=800",
    isUpcoming: false,
  },
  {
    id: "campus-clean-up-2024",
    title: "Campus Clean-up Marathon 2024",
    date: "2024-03-15T07:00:00",
    location: "Campuses across Lagos and Ile-Ife",
    description:
      "Volunteers removed over 5 tonnes of waste from campus communities and installed recycling bins in public spaces.",
    image: "https://images.pexels.com/photos/36713460/pexels-photo-36713460.jpeg?auto=compress&cs=tinysrgb&w=800",
    isUpcoming: false,
  },
];

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  date: string;
  image: string;
  category: string;
  author: { name: string; role: string; image?: string };
  related?: string[];
  featured?: boolean;
}

export const news: NewsItem[] = [
  {
    id: "gci-launches-2025-roadmap",
    title: "GCI Launches 2025 Green Campus Roadmap",
    excerpt:
      "The new roadmap focuses on scaling climate education, strengthening institutional partnerships, and launching innovation grants.",
    content: [
      "Green Campus Initiative has unveiled its 2025 roadmap, a bold plan to deepen climate literacy and expand green campus networks across Africa. The roadmap prioritizes youth leadership, institutional partnerships, and research grants that turn student ideas into measurable environmental action.",
      "Over the coming year, GCI will launch new campus chapters in Nigeria, Ghana, Kenya, and Uganda, train 1,000 youth leaders, and plant 100,000 trees through coordinated campus drives.",
      "Institutions and sponsors interested in supporting the roadmap can reach out through the Partners or Donate pages.",
    ],
    date: "2025-01-15",
    image: "https://images.pexels.com/photos/16629768/pexels-photo-16629768.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Announcement",
    author: { name: "GCI Communications", role: "Editor" },
    featured: true,
    related: ["university-partners-join", "youth-leaders-award"],
  },
  {
    id: "university-partners-join",
    title: "New University Partners Join the Movement",
    excerpt:
      "Five leading African universities have committed to campus sustainability targets and student-led green committees.",
    content: [
      "Five universities across West and East Africa have signed partnership agreements with Green Campus Initiative, committing to campus sustainability targets, green committees, and joint climate action programs.",
      "The partnerships will support recycling infrastructure, tree planting, and student-led research on renewable energy and waste management.",
      "GCI welcomes institutions that share its vision of environmentally responsible campuses.",
    ],
    date: "2024-12-10",
    image: "https://images.pexels.com/photos/17893014/pexels-photo-17893014.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Partnerships",
    author: { name: "GCI Partnerships", role: "Editor" },
    related: ["gci-launches-2025-roadmap"],
  },
  {
    id: "youth-leaders-award",
    title: "GCI Youth Leaders Receive Sustainability Award",
    excerpt:
      "Three campus ambassadors were honored for their outstanding contribution to climate advocacy and community engagement.",
    content: [
      "Three GCI campus ambassadors have received a regional sustainability award for their work in climate education, tree planting, and community clean-ups.",
      "The award recognizes young leaders who translate environmental knowledge into local action and inspire their peers to live more sustainably.",
      "GCI is proud of its ambassadors and invites more students to join the movement through the Volunteer page.",
    ],
    date: "2024-11-05",
    image: "https://images.pexels.com/photos/6281733/pexels-photo-6281733.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Recognition",
    author: { name: "GCI Programs", role: "Editor" },
    related: ["gci-launches-2025-roadmap"],
  },
  {
    id: "campus-recycling-rollout",
    title: "Campus Recycling Stations Roll Out Across Nigeria",
    excerpt:
      "New recycling hubs are helping students sort waste and turn plastics into resources on campuses.",
    content: [
      "GCI has installed recycling stations at partner campuses, making it easier for students to separate plastics, paper, and organic waste.",
      "The rollout includes training for green committee members and a competition between halls of residence to reduce waste.",
    ],
    date: "2024-10-22",
    image: "https://images.pexels.com/photos/9543732/pexels-photo-9543732.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Programs",
    author: { name: "GCI Programs", role: "Editor" },
    related: ["university-partners-join"],
  },
  {
    id: "tree-planting-milestone",
    title: "GCI Passes 100,000 Trees Planted Milestone",
    excerpt:
      "Thanks to volunteers and partners, GCI has planted more than 100,000 trees across African campuses.",
    content: [
      "In just a few years, GCI volunteers have planted over 100,000 trees, restoring shade, improving air quality, and offsetting carbon on campuses.",
      "The milestone was celebrated at a recent campus clean-up event and reflects the dedication of student chapters across the continent.",
    ],
    date: "2024-09-08",
    image: "https://images.pexels.com/photos/8543586/pexels-photo-8543586.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Impact",
    author: { name: "GCI Impact", role: "Editor" },
    related: ["youth-leaders-award"],
  },
  {
    id: "climate-literacy-week",
    title: "Climate Literacy Week Reaches 20,000 Students",
    excerpt:
      "A week of workshops and dialogues brought climate science and action to students across partner institutions.",
    content: [
      "Climate Literacy Week featured workshops, panel discussions, and film screenings that engaged more than 20,000 students.",
      "Participants learned about carbon footprints, renewable energy, and how to advocate for sustainable campus policies.",
    ],
    date: "2024-08-15",
    image: "https://images.pexels.com/photos/32213304/pexels-photo-32213304.jpeg?auto=compress&cs=tinysrgb&w=800",
    category: "Education",
    author: { name: "GCI Education", role: "Editor" },
    related: ["campus-recycling-rollout"],
  },
];

export interface Stat {
  value: string;
  label: string;
  icon: LucideIcon;
}

export const stats: Stat[] = [
  { value: "50+", label: "Campus Chapters", icon: Building2 },
  { value: "20,000+", label: "Student Volunteers", icon: Users },
  { value: "150,000", label: "Trees Planted", icon: TreePine },
  { value: "100+", label: "Institutional Partners", icon: HeartHandshake },
];

export const coreValues = [
  "Sustainability",
  "Environmental Responsibility",
  "Innovation",
  "Leadership",
  "Collaboration",
  "Inclusiveness",
  "Integrity",
  "Service",
  "Accountability",
  "Excellence",
];

export const objectives = [
  "Create a network of environmentally conscious students and institutions.",
  "Promote climate awareness and sustainable practices on campuses.",
  "Support youth-led environmental research and green innovation.",
  "Build partnerships for institutional sustainability.",
  "Empower young leaders to drive ecological transformation.",
];

export interface Leader {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  social?: { twitter?: string; linkedin?: string };
}

export const leaders: Leader[] = [
  {
    id: "president",
    name: "Timothy Olusegun",
    role: "President",
    image: "/assets/leadership/president-timothy-olusegun.jpg",
    bio: "Timothy provides strategic leadership for GCI, steering the organization's mission to transform African campuses through youth-led sustainability.",
  },
  {
    id: "vice-president",
    name: "Jack Smith",
    role: "Vice President",
    image: "/assets/leadership/vice-president-jack-smith.jpg",
    bio: "Jack supports the president and oversees program coordination, ensuring GCI initiatives are delivered effectively across campuses.",
  },
  {
    id: "executive-director",
    name: "Moses Solaru",
    role: "Executive Director",
    image: "/assets/leadership/executive-director-moses-solaru.jpg",
    bio: "Moses manages day-to-day operations, partnerships, and strategy execution, helping GCI scale its impact across Africa.",
  },
  {
    id: "coordinator",
    name: "Grace Oluwaseun",
    role: "Coordinator",
    image: "/assets/leadership/coordinator-grace-oluwaseun.jpg",
    bio: "Grace coordinates campus chapters and volunteer networks, building vibrant student communities committed to environmental action.",
  },
  {
    id: "secretary",
    name: "Mary Adebayo",
    role: "Secretary",
    image: "/assets/leadership/secretary-mary-adebayo.jpg",
    bio: "Mary keeps the team organized, manages records, and ensures transparent communication between leadership and campus chapters.",
  },
  {
    id: "treasurer",
    name: "Samson Adeyemi",
    role: "Treasurer",
    image: "/assets/leadership/treasurer-samson-adeyemi.jpg",
    bio: "Samson oversees the organization's finances, accountability, and resource allocation for programs and operations.",
  },
];

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export const timeline: TimelineItem[] = [
  {
    year: "2019",
    title: "The Seed is Planted",
    description:
      "Green Campus Initiative is founded by a group of students committed to sustainability at Obafemi Awolowo University.",
  },
  {
    year: "2020",
    title: "First Campus Clean-up",
    description:
      "GCI mobilizes 500 students for the first campus-wide clean-up and recycling sensitization campaign.",
  },
  {
    year: "2021",
    title: "Green Leadership Academy",
    description:
      "Launch of the academy to train youth environmental leaders across Nigerian tertiary institutions.",
  },
  {
    year: "2022",
    title: "National Tree Planting Drive",
    description:
      "Expansion beyond Lagos with the first national tree planting drive reaching 20 campuses.",
  },
  {
    year: "2023",
    title: "Pan-African Expansion",
    description:
      "GCI establishes chapters in Ghana, Kenya, and Uganda, building a continental sustainability network.",
  },
  {
    year: "2024",
    title: "Green Campus Summit",
    description:
      "The inaugural summit convenes over 1,000 delegates to shape a shared green campus agenda for Africa.",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  category?: string;
}

export const faqs: FaqItem[] = [
  {
    question: "What is Green Campus Initiative?",
    answer:
      "Green Campus Initiative (GCI) is a youth-led sustainability platform that promotes environmental consciousness, green campuses, and climate action across tertiary institutions in Africa.",
    category: "GCI",
  },
  {
    question: "How can I join as a volunteer?",
    answer:
      "You can sign up through our Volunteer page. Once registered, you will be connected to a campus chapter or regional coordinator near you.",
    category: "Volunteering",
  },
  {
    question: "What does a campus ambassador do?",
    answer:
      "Campus ambassadors lead environmental awareness, organize events, recruit volunteers, and serve as the link between GCI and their institution.",
    category: "Campus Ambassadors",
  },
  {
    question: "Can my institution partner with GCI?",
    answer:
      "Yes. We welcome partnerships with universities, colleges, NGOs, government agencies, and corporate sponsors. Visit the Partners page to express interest.",
    category: "Partnerships",
  },
  {
    question: "Are GCI programs only in Nigeria?",
    answer:
      "While GCI began in Nigeria, we are expanding across Africa and welcome campus chapters from any tertiary institution on the continent.",
    category: "GCI",
  },
  {
    question: "How are donations used?",
    answer:
      "Donations fund tree planting, workshops, research grants, summit logistics, and the operational support of campus chapters.",
    category: "Donations",
  },
  {
    question: "How can I donate?",
    answer:
      "Visit the Donate page to contribute securely via PayPal or debit/credit card through Stripe. You can choose a suggested amount or enter a custom donation.",
    category: "Donations",
  },
  {
    question: "What programs does GCI run?",
    answer:
      "GCI runs the Green Campus Summit, climate campaigns, tree planting, recycling initiatives, sustainability workshops, the Green Leadership Academy, campus clean-ups, and research programs.",
    category: "Programs",
  },
  {
    question: "How can I attend an event?",
    answer:
      "Browse upcoming events on the Events page and use the registration button on each event or program page to reserve your spot.",
    category: "Events",
  },
  {
    question: "How do I become a member?",
    answer:
      "Membership is open to students and young professionals committed to sustainability. Complete the volunteer or contact form and a coordinator will guide you.",
    category: "Membership",
  },
  {
    question: "What is environmental sustainability?",
    answer:
      "Environmental sustainability means meeting our needs today without compromising the ability of future generations to meet theirs, by protecting ecosystems and using resources responsibly.",
    category: "Sustainability",
  },
  {
    question: "Why is climate action important on campuses?",
    answer:
      "Universities are hubs of innovation and large consumers of resources. Climate action on campuses reduces emissions, saves costs, and trains the next generation of environmental leaders.",
    category: "Sustainability",
  },
];

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  image: string;
}

export const testimonials: Testimonial[] = [
  {
    quote:
      "GCI transformed how our student body thinks about the environment. The leadership academy gave me the skills to lead real change.",
    author: "Amara Okafor",
    role: "Campus Ambassador, University of Nigeria",
    image: "https://images.pexels.com/photos/6281733/pexels-photo-6281733.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    quote:
      "Our partnership with GCI has helped us implement recycling, energy audits, and a campus garden in just one academic year.",
    author: "Dr. James Mensah",
    role: "Lecturer, University of Ghana",
    image: "https://images.pexels.com/photos/32213304/pexels-photo-32213304.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
  {
    quote:
      "The Green Campus Summit connected me with mentors and friends from across Africa who share my passion for sustainability.",
    author: "Fatima Bello",
    role: "Volunteer, Bayero University",
    image: "https://images.pexels.com/photos/7683887/pexels-photo-7683887.jpeg?auto=compress&cs=tinysrgb&w=200",
  },
];

export interface Partner {
  id: string;
  name: string;
  logo: string;
  website?: string;
  description?: string;
}

export const partners: Partner[] = [
  {
    id: "oau",
    name: "Obafemi Awolowo University",
    logo: "/assets/partners/partner-oau.png",
    website: "https://oauife.edu.ng",
    description: "Host institution and academic partner for green campus development.",
  },
  {
    id: "unep",
    name: "UNEP",
    logo: "/assets/partners/partner-unep.png",
    website: "https://www.unep.org",
    description: "United Nations Environment Programme supporting African youth climate action.",
  },
  {
    id: "greenscape",
    name: "Greenscape",
    logo: "/assets/partners/partner-greenscape.png",
    description: "Environmental consultancy partner for campus sustainability audits.",
  },
  {
    id: "wwf",
    name: "WWF",
    logo: "/assets/partners/partner-wwf.png",
    website: "https://www.worldwildlife.org",
    description: "Global conservation organization supporting biodiversity and climate programs.",
  },
];

export const galleryImages = [
  { src: "/assets/events/green-campus-summit-2025-flyer.jpg", alt: "Green Campus Summit 2025 flyer", category: "Conference" },
  { src: "/assets/events/tree-planting-campaign-2026-flyer.jpg", alt: "Tree Planting Campaign 2026 flyer", category: "Tree Planting" },
  { src: "/assets/events/sustainability-workshop-flyer.jpg", alt: "Sustainability Workshop flyer", category: "Workshops" },
  { src: "https://images.pexels.com/photos/16629768/pexels-photo-16629768.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "African students in green coats taking notes at an outdoor sustainability training in Nigeria", category: "Students" },
  { src: "https://images.pexels.com/photos/8543586/pexels-photo-8543586.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "A volunteer planting a tree sapling outdoors", category: "Tree Planting" },
  { src: "https://images.pexels.com/photos/36713460/pexels-photo-36713460.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "Young volunteers leading a forest clean-up exercise", category: "Clean-up" },
  { src: "https://images.pexels.com/photos/9543732/pexels-photo-9543732.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "Group of volunteers doing an environmental clean-up", category: "Clean-up" },
  { src: "https://images.pexels.com/photos/35704910/pexels-photo-35704910.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "Students walking through a field near school in Jos, Nigeria", category: "Campus" },
  { src: "https://images.pexels.com/photos/7683887/pexels-photo-7683887.jpeg?auto=compress&cs=tinysrgb&w=800", alt: "College students walking together on campus", category: "Students" },
];
