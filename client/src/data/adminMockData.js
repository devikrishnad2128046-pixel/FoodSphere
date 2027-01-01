export const adminHotels = [
  { name: "The Green Table Hotel", location: "MG Road, Kochi", owner: "Ananya Joseph", listings: 18, orders: 248, rating: "4.9", status: "Active", joined: "Dec 12, 2026" },
  { name: "Harbour View Residency", location: "Marine Drive, Kochi", owner: "Vivek Nair", listings: 12, orders: 186, rating: "4.7", status: "Active", joined: "Nov 28, 2026" },
  { name: "Spice Garden Suites", location: "Fort Kochi", owner: "Maya Thomas", listings: 9, orders: 124, rating: "4.6", status: "Pending", joined: "Dec 30, 2026" },
  { name: "Cocoa Bean Bakery", location: "Panampilly Nagar", owner: "Rahul Krishnan", listings: 6, orders: 98, rating: "4.8", status: "Suspended", joined: "Oct 19, 2026" },
];


export const adminCustomers = [
  {
    name: "Aarav Menon",
    email: "aarav.m@example.com",
    phone: "+91 00000 00001",
    address: "Demo House 12, Panampilly Nagar, Kochi, Kerala",
    orders: 24,
    spent: "₹18,420",
    joined: "Dec 28, 2026",
    status: "Active"
  },
  {
    name: "Meera Nair",
    email: "meera.n@example.com",
    phone: "+91 00000 00002",
    address: "Demo Apartment 24, East Fort, Thrissur, Kerala",
    orders: 18,
    spent: "₹12,860",
    joined: "Dec 24, 2026",
    status: "Active"
  },
  {
    name: "Rohan Shah",
    email: "rohan.s@example.com",
    phone: "+91 00000 00003",
    address: "Demo Villa 36, Kakkanad, Kochi, Kerala",
    orders: 9,
    spent: "₹6,540",
    joined: "Dec 19, 2026",
    status: "Active"
  },
  {
    name: "Diya Thomas",
    email: "diya.t@example.com",
    phone: "+91 00000 00004",
    address: "Demo Residency 48, Mala, Thrissur, Kerala",
    orders: 3,
    spent: "₹2,100",
    joined: "Dec 14, 2026",
    status: "Blocked"
  },
];


export const adminOrders = [
  { id: "#FS-10482", customer: "Aarav Menon", hotel: "The Green Table Hotel", items: 3, amount: "₹840", method: "Delivery", status: "Delivered", time: "10:42 AM" },
  { id: "#FS-10481", customer: "Meera Nair", hotel: "Harbour View Residency", items: 5, amount: "₹1,260", method: "Delivery", status: "Preparing", time: "10:26 AM" },
  { id: "#FS-10480", customer: "Rohan Shah", hotel: "Spice Garden Suites", items: 2, amount: "₹560", method: "Pickup", status: "Confirmed", time: "10:11 AM" },
  { id: "#FS-10479", customer: "Diya Thomas", hotel: "The Green Table Hotel", items: 4, amount: "₹1,480", method: "Delivery", status: "Pending", time: "9:54 AM" },
  { id: "#FS-10478", customer: "Neha Mathew", hotel: "Cocoa Bean Bakery", items: 1, amount: "₹320", method: "Pickup", status: "Cancelled", time: "9:40 AM" },
];

export const adminMenuItems = [
  ["Veg Biryani", "Lunch · Rice & Bowls", "The Green Table", "₹120", "Available"],
  ["Chicken Biryani", "Lunch · Rice & Bowls", "Harbour View", "₹160", "Available"],
  ["Paneer Butter Masala", "Dinner · Curries & Grills", "The Green Table", "₹180", "Available"],
  ["Chocolate Cake", "Bakery · Bakes & Desserts", "Cocoa Bean", "₹130", "Paused"],
  ["Chicken Pizza", "Pizza · Handcrafted Pizzas", "Harbour View", "₹250", "Available"],
];

export const adminStatusTone = (status) => ({ Active: "green", Delivered: "green", Available: "green", Confirmed: "violet", Preparing: "amber", Pending: "amber", Paused: "gray", Suspended: "red", Blocked: "red", Cancelled: "red", "Live Sale": "green", Upcoming: "amber", "Ending Soon": "red", "Sold Out": "gray" }[status] || "gray");
