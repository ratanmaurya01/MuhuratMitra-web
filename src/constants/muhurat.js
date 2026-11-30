
import {
  Home,
  Heart,
  BriefcaseBusiness,
  ShoppingBag,
  Sparkles,
  Plane,
} from "lucide-react";


const CATEGORIES = [
  {
    id: "property",
    label: "Home & Property",
    icon: Home,
    events: [
      "Griha Pravesh",
      "Bhumi Pujan",
      "House Construction",
      "Property Purchase",
    ],
  },
  {
    id: "family",
    label: "Family",
    icon: Heart,
    events: [
      "Marriage",
      "Engagement",
      "Namkaran",
      "Annaprashan",
      "Mundan",
      "Baby Shower",
    ],
  },
  {
    id: "career",
    label: "Career & Finance",
    icon: BriefcaseBusiness,
    events: [
      "New Business",
      "Business Opening",
      "Job Joining",
      "Investment Start",
      "Office Opening",
    ],
  },
  {
    id: "shopping",
    label: "Shopping",
    icon: ShoppingBag,
    events: [
      "Vehicle Purchase",
      "Gold Purchase",
      "Electronics Purchase",
      "New Purchase",
    ],
  },
  {
    id: "spiritual",
    label: "Spiritual",
    icon: Sparkles,
    events: [
      "Puja",
      "Havan",
      "Temple Inauguration",
      "Religious Ceremony",
    ],
  },
  {
    id: "travel",
    label: "Travel",
    icon: Plane,
    events: [
      "Long Journey",
      "International Travel",
      "Pilgrimage",
      "New Journey",
    ],
  },
];

const LOADING_MESSAGES = [
  "Reading Panchang...",
  "Analyzing Nakshatra...",
  "Checking Doshas...",
];

const STEP_LABELS = [
  "Select Event",
  "Date & City",
  "Analysis",
  "Results",
];

const MAX_RANGE_DAYS = 30;

export { CATEGORIES, LOADING_MESSAGES, STEP_LABELS, MAX_RANGE_DAYS };
