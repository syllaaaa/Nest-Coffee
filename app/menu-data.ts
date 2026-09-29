export type Category = "Coffee" | "Matcha" | "Sweets" | "Pasta";

export type CafeProduct = {
  id: string;
  name: string;
  category: Category;
  price: number;
  description: string;
  image: string;
  featured?: boolean;
};

export const categories: Category[] = ["Coffee", "Matcha", "Sweets", "Pasta"];

export const products: CafeProduct[] = [
  { id: "caramel-latte", name: "Caramel Latte", category: "Coffee", price: 5.5, description: "Espresso, velvet milk, and a little salted caramel.", image: "/images/coffee/Caramel Latte.jpg", featured: true },
  { id: "vanilla-iced-latte", name: "Vanilla Iced Latte", category: "Coffee", price: 5.25, description: "Cold espresso, house vanilla, and fresh milk over ice.", image: "/images/coffee/Vanilla Iced Latte.jpg" },
  { id: "iced-mocha", name: "Iced Mocha", category: "Coffee", price: 5.75, description: "A deep cocoa note folded into our smooth espresso.", image: "/images/coffee/iced mocha.jpg" },
  { id: "salted-caramel-cold-brew", name: "Salted Caramel Cold Brew", category: "Coffee", price: 5.75, description: "Slow-steeped coffee with cream and a pinch of sea salt.", image: "/images/coffee/salted caramel brew.jpg", featured: true },
  { id: "matcha-latte", name: "Matcha Latte", category: "Matcha", price: 5.5, description: "Bright ceremonial matcha whisked with creamy milk.", image: "/images/matcha/matcha latte.jpg", featured: true },
  { id: "dirty-matcha", name: "Dirty Matcha", category: "Matcha", price: 6, description: "Earthy matcha meets a bold shot of espresso.", image: "/images/matcha/dirty matcha.jpg" },
  { id: "caramel-matcha", name: "Caramel Matcha", category: "Matcha", price: 6, description: "A mellow matcha latte with ribbons of caramel.", image: "/images/matcha/caramel matcha.png" },
  { id: "blueberry-cheesecake", name: "Blueberry Cheesecake", category: "Sweets", price: 5.5, description: "Baked vanilla cheesecake with a dark berry crown.", image: "/images/cheesecake/blue berrys.jpg", featured: true },
  { id: "strawberry-cheesecake", name: "Strawberry Cheesecake", category: "Sweets", price: 5.5, description: "Silky cheesecake finished with sweet strawberry compote.", image: "/images/cheesecake/strawberry.jpg" },
  { id: "matcha-cheesecake", name: "Matcha Cheesecake", category: "Sweets", price: 5.75, description: "A soft, earthy matcha filling on a buttery crumb base.", image: "/images/cheesecake/matcha.jpg" },
  { id: "seafood-pasta", name: "Creamy Garlic Seafood Pasta", category: "Pasta", price: 12.5, description: "Garlic cream, seafood, herbs, and ribbons of pasta.", image: "/images/pasta/Creamy Garlic Seafood Pasta.webp" },
  { id: "chicken-alfredo", name: "Easy Chicken Alfredo", category: "Pasta", price: 11.75, description: "Our comforting alfredo with tender chicken and parmesan.", image: "/images/pasta/Easy Chicken Alfredo.webp" },
  { id: "mushroom-pasta", name: "Lemon Garlic Mushroom Pasta", category: "Pasta", price: 10.5, description: "Golden mushrooms, bright lemon, and a silky garlic sauce.", image: "/images/pasta/Lemon Garlic Mushroom Pasta.webp" },
];