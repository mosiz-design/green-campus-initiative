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
}

export const programs: Program[] = [
  {
    id: "green-campus-summit",
    title: "Green Campus Summit",
    description:
      "An annual convergence of student sustainability leaders, academics, and policymakers to share ideas, build networks, and shape green campus agendas.",
    icon: "Building2",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80",
    color: "#166534",
  },
  {
    id: "climate-campaigns",
    title: "Climate Campaigns",
    description:
      "Awareness and advocacy drives that mobilize students around climate justice, carbon literacy, and local environmental policy action.",
    icon: "Globe2",
    image: "https://images.unsplash.com/photo-1509391368-332758a70696?auto=format&fit=crop&w=800&q=80",
    color: "#10b981",
  },
  {
    id: "tree-planting",
    title: "Tree Planting",
    description:
      "Campus-wide afforestation and reforestation exercises that restore biodiversity, create shade, and offset carbon footprints one tree at a time.",
    icon: "TreePine",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
    color: "#84cc16",
  },
  {
    id: "recycling-initiatives",
    title: "Recycling Initiatives",
    description:
      "Waste sorting, collection, and upcycling programs that turn campus refuse into resources while promoting a circular economy mindset.",
    icon: "Recycle",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b9d0?auto=format&fit=crop&w=800&q=80",
    color: "#0f766e",
  },
  {
    id: "sustainability-workshops",
    title: "Sustainability Workshops",
    description:
      "Hands-on training sessions on eco-friendly practices, renewable energy, water conservation, and sustainable consumption.",
    icon: "GraduationCap",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80",
    color: "#166534",
  },
  {
    id: "green-leadership-academy",
    title: "Green Leadership Academy",
    description:
      "A leadership incubator equipping young environmental champions with skills in project management, advocacy, and community organizing.",
    icon: "Trophy",
    image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80",
    color: "#10b981",
  },
  {
    id: "campus-clean-up",
    title: "Campus Clean-up",
    description:
      "Student volunteer drives that keep campuses clean, raise environmental awareness, and foster collective responsibility for shared spaces.",
    icon: "HeartHandshake",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80",
    color: "#84cc16",
  },
  {
    id: "research-innovation",
    title: "Research & Innovation",
    description:
      "Supporting student-led research, green tech prototypes, and data-driven solutions to campus and community environmental challenges.",
    icon: "Lightbulb",
    image: "https://images.unsplash.com/photo-1581092918056-0c4c3a2a70c7?auto=format&fit=crop&w=800&q=80",
    color: "#0f766e",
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
}

export const events: Event[] = [
  {
    id: "annual-summit-2025",
    title: "Green Campus Summit 2025",
    date: "2025-11-12T09:00:00",
    location: "University of Lagos, Nigeria",
    description:
      "Our flagship annual summit brings together sustainability champions from across Africa for learning, networking, and action planning.",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80",
    isUpcoming: true,
    agenda: [
      "Opening keynote: State of Green Campuses",
      "Student-led climate innovation showcase",
      "Workshop: Building sustainable campuses",
      "Panel: Partnerships for impact",
      "Awards and closing ceremony",
    ],
    speakers: ["Dr. Adaobi Nwosu", "Chidi Okonkwo", "Fatima Bello"],
  },
  {
    id: "tree-planting-2025",
    title: "National Tree Planting Drive",
    date: "2025-06-05T08:00:00",
    location: "Multiple Campuses",
    description:
      "Join thousands of students as we plant trees across tertiary institutions in celebration of World Environment Day.",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80",
    isUpcoming: true,
    agenda: [
      "Opening assembly",
      "Tree planting sessions",
      "Environmental pledge",
      "Community dialogue",
    ],
    speakers: ["Amina Yusuf", "Emeka Okafor"],
  },
  {
    id: "recycling-workshop",
    title: "Zero Waste Campus Workshop",
    date: "2025-04-18T10:00:00",
    location: "Ahmadu Bello University, Zaria",
    description:
      "A hands-on workshop on recycling, composting, and reducing single-use plastics on campus.",
    image: "https://images.unsplash.com/photo-1532996122724-e3c354a0b9d0?auto=format&fit=crop&w=800&q=80",
    isUpcoming: true,
    agenda: [
      "Waste audit tutorial",
      "Recycling station setup",
      "Upcycling competition",
      "Action plan development",
    ],
    speakers: ["Prof. Usman Aliyu"],
  },
  {
    id: "climate-campaign-2024",
    title: "Climate Action Campus Tour",
    date: "2024-09-20T10:00:00",
    location: "Universities across Nigeria",
    description:
      "A nationwide awareness campaign that reached over 50,000 students with climate education and advocacy training.",
    image: "https://images.unsplash.com/photo-1509391368-332758a70696?auto=format&fit=crop&w=800&q=80",
    isUpcoming: false,
  },
  {
    id: "clean-up-2024",
    title: "Campus Clean-up Marathon 2024",
    date: "2024-03-15T07:00:00",
    location: "Lagos campuses",
    description:
      "Volunteers removed over 5 tonnes of waste from campus communities and installed recycling bins in public spaces.",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80",
    isUpcoming: false,
  },
];

export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category: string;
}

export const news: NewsItem[] = [
  {
    id: "gci-launches-2025",
    title: "GCI Launches 2025 Green Campus Roadmap",
    excerpt:
      "The new roadmap focuses on scaling climate education, strengthening institutional partnerships, and launching innovation grants.",
    date: "2025-01-15",
    image: "https://images.unsplash.com/photo-1461301214746-1e790926d323?auto=format&fit=crop&w=800&q=80",
    category: "Announcement",
  },
  {
    id: "university-partnership",
    title: "New University Partners Join the Movement",
    excerpt:
      "Five leading African universities have committed to campus sustainability targets and student-led green committees.",
    date: "2024-12-10",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    category: "Partnerships",
  },
  {
    id: "youth-leaders-award",
    title: "GCI Youth Leaders Receive Sustainability Award",
    excerpt:
      "Three campus ambassadors were honored for their outstanding contribution to climate advocacy and community engagement.",
    date: "2024-11-05",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80",
    category: "Recognition",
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
  name: string;
  role: string;
  image: string;
  bio: string;
}

export const leaders: Leader[] = [
  {
    name: "Emmanuel Adeyemi",
    role: "Founder & Executive Director",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    bio: "A climate advocate and educator passionate about youth leadership and green institutional reform.",
  },
  {
    name: "Chioma Nnamdi",
    role: "Programs Director",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
    bio: "Chioma designs and coordinates GCI programs across campuses, ensuring impact and sustainability.",
  },
  {
    name: "Ibrahim Suleiman",
    role: "Partnerships Lead",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    bio: "Ibrahim connects GCI with universities, NGOs, and sponsors committed to environmental action.",
  },
  {
    name: "Ngozi Okeke",
    role: "Communications Lead",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=400&q=80",
    bio: "Ngozi leads storytelling, media, and advocacy campaigns that amplify youth voices for climate action.",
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
      "Green Campus Initiative is founded by a group of students committed to sustainability at the University of Lagos.",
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

export const faqs = [
  {
    question: "What is Green Campus Initiative?",
    answer:
      "Green Campus Initiative (GCI) is a youth-led sustainability platform that promotes environmental consciousness, green campuses, and climate action across tertiary institutions in Africa.",
  },
  {
    question: "How can I join as a volunteer?",
    answer:
      "You can sign up through our Volunteer page. Once registered, you will be connected to a campus chapter or regional coordinator near you.",
  },
  {
    question: "Can my institution partner with GCI?",
    answer:
      "Yes. We welcome partnerships with universities, colleges, NGOs, government agencies, and corporate sponsors. Visit the Partners page to express interest.",
  },
  {
    question: "Are GCI programs only in Nigeria?",
    answer:
      "While GCI began in Nigeria, we are expanding across Africa and welcome campus chapters from any tertiary institution on the continent.",
  },
  {
    question: "How are donations used?",
    answer:
      "Donations fund tree planting, workshops, research grants, summit logistics, and the operational support of campus chapters.",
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
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "Our partnership with GCI has helped us implement recycling, energy audits, and a campus garden in just one academic year.",
    author: "Dr. James Mensah",
    role: "Lecturer, University of Ghana",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
  },
  {
    quote:
      "The Green Campus Summit connected me with mentors and friends from across Africa who share my passion for sustainability.",
    author: "Fatima Bello",
    role: "Volunteer, Bayero University",
    image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&q=80",
  },
];

export const partners = [
  { name: "University of Lagos", logo: "https://placehold.co/200x80/166534/FFFFFF/png?text=UNILAG" },
  { name: "University of Ghana", logo: "https://placehold.co/200x80/166534/FFFFFF/png?text=UG" },
  { name: "UNEP Africa", logo: "https://placehold.co/200x80/166534/FFFFFF/png?text=UNEP" },
  { name: "Greenpeace Africa", logo: "https://placehold.co/200x80/166534/FFFFFF/png?text=Greenpeace" },
  { name: "African Union", logo: "https://placehold.co/200x80/166534/FFFFFF/png?text=AU" },
  { name: "WWF", logo: "https://placehold.co/200x80/166534/FFFFFF/png?text=WWF" },
];

export const galleryImages = [
  { src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80", alt: "Tree planting activity", category: "Tree Planting" },
  { src: "https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80", alt: "Campus clean-up exercise", category: "Clean-up" },
  { src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80", alt: "Conference panel session", category: "Conference" },
  { src: "https://images.unsplash.com/photo-1509391368-332758a70696?auto=format&fit=crop&w=800&q=80", alt: "Climate campaign march", category: "Campaigns" },
  { src: "https://images.unsplash.com/photo-1532996122724-e3c354a0b9d0?auto=format&fit=crop&w=800&q=80", alt: "Recycling initiative", category: "Recycling" },
  { src: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80", alt: "Students at workshop", category: "Students" },
  { src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=800&q=80", alt: "Sustainability workshop", category: "Workshops" },
  { src: "https://images.unsplash.com/photo-1461301214746-1e790926d323?auto=format&fit=crop&w=800&q=80", alt: "Campus greenery", category: "Campus" },
  { src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80", alt: "University partners meeting", category: "Partners" },
];
