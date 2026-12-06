/** Starting items for the shared dream board. These are hopes, not completed events. */

export const bucketIntro = {
  heading: "A Thousand Things Still Waiting for Us",
  sub: "Our dream board. Add to it, tick things off, and watch it fill up over the years.",
};

export const bucketCategories = [
  { id: "places", label: "Places to visit" },
  { id: "experiences", label: "Experiences to share" },
  { id: "food", label: "Food to try together" },
  { id: "everyday", label: "Little everyday moments" },
  { id: "celebrate", label: "Things to celebrate" },
  { id: "home", label: "Future home" },
  { id: "adventures", label: "Adventures" },
  { id: "milestones", label: "Personal milestones" },
] as const;

export type BucketCategoryId = (typeof bucketCategories)[number]["id"];

export interface BucketItem {
  id: string;
  text: string;
  category: BucketCategoryId;
  done: boolean;
  custom?: boolean;
}

export const defaultBucketItems: BucketItem[] = [
  { id: "d1", text: "Watch a sunset together", category: "experiences", done: false },
  { id: "d2", text: "Take a trip together", category: "places", done: false },
  { id: "d3", text: "Celebrate a birthday in the same place", category: "celebrate", done: false },
  { id: "d4", text: "Explore a new city side by side", category: "places", done: false },
  { id: "d5", text: "Have a quiet coffee date", category: "everyday", done: false },
  { id: "d6", text: "Build our future home", category: "home", done: false },
  { id: "d7", text: "Travel without worrying about time zones", category: "adventures", done: false },
  { id: "d8", text: "Make new memories together", category: "experiences", done: false },
  { id: "d9", text: "Cook a meal together in our own kitchen", category: "food", done: false },
  { id: "d10", text: "Try each other's favourite street food", category: "food", done: false },
  { id: "d11", text: "Grocery shopping on an ordinary weekend", category: "everyday", done: false },
  { id: "d12", text: "Watch the stars from the same place", category: "adventures", done: false },
  { id: "d13", text: "Celebrate your graduation and career wins", category: "milestones", done: false },
  { id: "d14", text: "Celebrate our anniversary in person", category: "celebrate", done: false },
  { id: "d15", text: "Pick out a couch we both love", category: "home", done: false },
  { id: "d16", text: "Get married", category: "milestones", done: false },
];
