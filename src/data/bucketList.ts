/** "A Thousand Things Still Waiting for Us" — categories, stickers and starting dreams. */

export const bucketIntro = {
  heading: "A Thousand Things Still Waiting for Us",
  sub: "Our shared dream world. Pin a new dream, tick off the ones we live, and watch it fill up over the years.",
};

export const bucketCategories = [
  { id: "places", label: "Places to visit", icon: "map-pin", color: "#9cc4e6" },
  { id: "food", label: "Food to try", icon: "utensils", color: "#e6ad8a" },
  { id: "adventures", label: "Adventures", icon: "mountain", color: "#8fc2ae" },
  { id: "everyday", label: "Little everyday moments", icon: "coffee", color: "#e8c98f" },
  { id: "celebrate", label: "Things to celebrate", icon: "party", color: "#f3a9bc" },
  { id: "home", label: "Future home", icon: "home", color: "#c6b6ee" },
  { id: "travel", label: "Travel", icon: "plane", color: "#a9c3e3" },
  { id: "milestones", label: "Personal milestones", icon: "award", color: "#f0d6a4" },
  { id: "experiences", label: "Experiences", icon: "sparkles", color: "#d9cff5" },
  { id: "spontaneous", label: "Random spontaneous ideas", icon: "dice", color: "#b8e0c8" },
] as const;

export type BucketCategoryId = (typeof bucketCategories)[number]["id"];
export type BucketStatus = "planned" | "in_progress" | "completed";
export type Person = "Arjun" | "Bhavishya";

export const bucketStickers = ["star", "heart", "moon", "sun", "plane", "home", "coffee", "camera", "gift", "flower"] as const;
export type Sticker = (typeof bucketStickers)[number];

export interface BucketItem {
  id: string;
  title: string;
  description: string;
  category: BucketCategoryId;
  target_date: string | null;
  sticker: Sticker | string;
  status: BucketStatus;
  favourite: boolean;
  created_by: Person | "This device";
  completed_by: Person | "This device" | null;
  completed_at: string | null;
  created_at: string;
  updated_at: string;
}

const t0 = "2026-12-07T00:00:00.000Z";
const seed = (id: string, title: string, category: BucketCategoryId, sticker: Sticker, description = ""): BucketItem => ({
  id, title, description, category, sticker, target_date: null, status: "planned", favourite: false,
  created_by: "Arjun", completed_by: null, completed_at: null, created_at: t0, updated_at: t0,
});

/** First dreams on the board (also used to seed a fresh database). All are hopes, not completed events. */
export const defaultBucketItems: BucketItem[] = [
  seed("d1", "Watch a sunset together", "experiences", "sun"),
  seed("d2", "Take a trip together", "travel", "plane"),
  seed("d3", "Celebrate a birthday in the same place", "celebrate", "gift", "Cake handed over in person. No time zones."),
  seed("d4", "Explore a new city side by side", "places", "camera"),
  seed("d5", "Have a quiet coffee date", "everyday", "coffee"),
  seed("d6", "Build our future home", "home", "home"),
  seed("d7", "Travel without worrying about time zones", "travel", "moon"),
  seed("d8", "Make new memories together", "experiences", "heart"),
  seed("d9", "Cook a meal together in our own kitchen", "food", "flower"),
  seed("d10", "Try each other's favourite street food", "food", "star"),
  seed("d11", "Grocery shopping on an ordinary weekend", "everyday", "heart"),
  seed("d12", "Watch the stars from the same place", "adventures", "moon"),
  seed("d13", "Celebrate your graduation and career wins", "milestones", "star"),
  seed("d14", "Celebrate our anniversary in person", "celebrate", "heart"),
  seed("d15", "Pick out a couch we both love", "home", "home"),
  seed("d16", "Get married", "milestones", "flower"),
];
