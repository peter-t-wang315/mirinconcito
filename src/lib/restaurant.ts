// Single source of truth for restaurant details.
// Taken from https://www.mirinconcitocolombianowa.com/ (December 2026).
// Confirm with the owner before launch.

export const restaurant = {
  name: "Mi Rinconcito Colombiano",
  tagline: "Authentic Colombian restaurant in Pullman, WA",
  description:
    "Traditional arepas, empanadas, beans, grilled chicken, fried plantains, and classic Colombian drinks.",
  address: {
    street: "405 SE Bishop Blvd #3",
    city: "Pullman",
    state: "WA",
    zip: "99163",
  },
  phone: {
    display: "(201) 605-5777",
    tel: "+12016055777",
  },
  // Monday is not listed on the current site (presumably closed).
  hours: [
    { day: "Monday", open: null, close: null },
    { day: "Tuesday", open: "11:00 am", close: "9:00 pm" },
    { day: "Wednesday", open: "11:00 am", close: "9:00 pm" },
    { day: "Thursday", open: "11:00 am", close: "9:00 pm" },
    { day: "Friday", open: "11:00 am", close: "2:00 am" },
    { day: "Saturday", open: "11:00 am", close: "2:00 am" },
    { day: "Sunday", open: "11:00 am", close: "9:00 pm" },
  ],
  orderOnlineUrl: "https://www.mirinconcitocolombianowa.com/mi-rinconcito-colombiano/",
  // TODO: get social links from the owner (none are linked on the current site).
  social: {} as Record<string, string>,
} as const;

export type MenuItem = {
  name: string;
  description?: string;
  price: number;
};

// TODO: full menu. Only these "Popular Items" are visible on the current ordering page.
export const popularItems: MenuItem[] = [
  { name: "Beef Empanada", description: "Rice, ground beef, egg.", price: 9.2 },
  { name: "Pork Belly Arepa", price: 17.5 },
  { name: "Canasta with Chicken", price: 18.75 },
];
