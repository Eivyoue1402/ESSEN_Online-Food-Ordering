const foods = [
  {
    id: "F001",
    name: "Fried Rice",
    category: "Rice",
    price: 3.0,
    image:
      "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=600&q=80",
    description:
      "Wok-tossed jasmine rice with mixed vegetables, egg, and savory soy glaze.",
    available: true,
    rating: 4.7,
    ratingCount: 42,
  },
  {
    id: "F002",
    name: "Beef Noodle",
    category: "Noodle",
    price: 4.0,
    image:
      "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80",
    description:
      "Slow-simmered aromatic beef broth with tender sliced beef and fresh herbs.",
    available: true,
    rating: 4.8,
    ratingCount: 56,
  },
  {
    id: "F003",
    name: "Chicken Burger",
    category: "Fast Food",
    price: 3.5,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
    description:
      "Crispy seasoned chicken breast, cheddar cheese, lettuce, and house sauce on brioche.",
    available: true,
    rating: 4.5,
    ratingCount: 38,
  },
  {
    id: "F004",
    name: "Orange Juice",
    category: "Drink",
    price: 1.5,
    image:
      "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=600&q=80",
    description:
      "100% freshly squeezed sweet oranges served chilled over crystal ice.",
    available: true,
    rating: 4.6,
    ratingCount: 29,
  },
  {
    id: "F005",
    name: "Pizza",
    category: "Fast Food",
    price: 7.0,
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
    description:
      "Stone-baked thin crust topped with San Marzano tomato sauce and melted mozzarella.",
    available: false,
    rating: 4.9,
    ratingCount: 64,
  },
  {
    id: "F006",
    name: "Hainanese Chicken Rice",
    category: "Rice",
    price: 3.5,
    image:
      "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=600&q=80",
    description:
      "Poached tender chicken served over fragrant garlic rice with ginger chili dip.",
    available: true,
    rating: 4.7,
    ratingCount: 33,
  },
  {
    id: "F007",
    name: "Pad Thai Noodle",
    category: "Noodle",
    price: 4.5,
    image:
      "https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=600&q=80",
    description:
      "Stir-fried rice noodles in tangy tamarind sauce with crushed peanuts and lime.",
    available: true,
    rating: 4.6,
    ratingCount: 41,
  },
  {
    id: "F008",
    name: "Iced Milk Coffee",
    category: "Drink",
    price: 2.0,
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=80",
    description:
      "Bold slow-dripped espresso blended with creamy sweetened milk over ice.",
    available: true,
    rating: 4.8,
    ratingCount: 51,
  },
  {
    id: "F009",
    name: "Crispy French Fries",
    category: "Fast Food",
    price: 2.25,
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=80",
    description:
      "Golden double-fried potato strips lightly dusted with sea salt and herbs.",
    available: true,
    rating: 4.4,
    ratingCount: 27,
  },
];

export const CATEGORIES = ["All", "Rice", "Noodle", "Fast Food", "Drink"];

export const DELIVERY_FEE = 1.0;

export const COUPONS = {
  SAVE10: {
    code: "SAVE10",
    type: "percent",
    value: 10,
    label: "10% off subtotal",
  },
  FOOD2: {
    code: "FOOD2",
    type: "fixed",
    value: 2.0,
    label: "$2.00 off order",
  },
  FREEDEL: {
    code: "FREEDEL",
    type: "delivery",
    value: 1.0,
    label: "Free delivery ($1.00 off)",
  },
};

export const ORDER_STATUSES = ["Pending", "Preparing", "Completed", "Cancelled"];

export default foods;
