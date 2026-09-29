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
  { id: "caramel-latte", name: "Caramel Latte", category: "Coffee", price: 100, description: "Espresso, velvet milk, and a little salted caramel.", image: "/images/coffee/caramel-latte.png", featured: true },
  { id: "vanilla-iced-latte", name: "Vanilla Iced Latte", category: "Coffee", price: 100, description: "Cold espresso, house vanilla, and fresh milk over ice.", image: "/images/coffee/vanilla-latte.png" },
  { id: "iced-mocha", name: "Iced Mocha", category: "Coffee", price: 100, description: "A deep cocoa note folded into our smooth espresso.", image: "/images/coffee/dark-mocha.png" },
  { id: "salted-caramel-cold-brew", name: "Salted Caramel Cold Brew", category: "Coffee", price: 100, description: "Slow-steeped coffee with cream and a pinch of sea salt.", image: "/images/coffee/salted-caramel-brew.png", featured: true },
  { id: "cappuccino-chill", name: "Cappuccino Chill", category: "Coffee", price: 100, description: "Chilled coffee layered with creamy foam and a dusting of spice.", image: "/images/coffee/cappuccino-chill.png" },
  { id: "caramel-macchiato-frappe", name: "Caramel Macchiato Frappe", category: "Coffee", price: 100, description: "Blended espresso and milk finished with caramel and cream.", image: "/images/coffee/caramel-macchiato-frappe.png" },
  { id: "coffee-latte-frappe", name: "Coffee Latte Frappe", category: "Coffee", price: 100, description: "A smooth blended coffee latte topped with whipped cream.", image: "/images/coffee/coffee-latte-frappe.png" },
  { id: "dirty-chai-latte", name: "Dirty Chai Latte", category: "Coffee", price: 100, description: "Spiced chai and espresso softened with steamed milk.", image: "/images/coffee/dirty-chai-latte.png" },
  { id: "flat-white", name: "Flat White", category: "Coffee", price: 100, description: "A double espresso topped with silky microfoamed milk.", image: "/images/coffee/flat-white-coffee.png" },
  { id: "hazelnut-latte", name: "Hazelnut Latte", category: "Coffee", price: 100, description: "Espresso and milk with warm, toasted hazelnut.", image: "/images/coffee/hazelnut-latte.png" },
  { id: "mocha", name: "Mocha", category: "Coffee", price: 100, description: "Espresso and creamy milk swirled with chocolate.", image: "/images/coffee/mocha.png" },
  { id: "salted-caramel-custard-frappe", name: "Salted Caramel Custard Frappe", category: "Coffee", price: 100, description: "A creamy caramel frappe finished with whipped cream and caramel.", image: "/images/coffee/salted-caramel-custard-frappe.png" },
  { id: "spanish-latte", name: "Spanish Latte", category: "Coffee", price: 100, description: "Bold espresso balanced with creamy, gently sweet milk.", image: "/images/coffee/spanish-latte.png" },
  { id: "vanilla-oat-latte", name: "Vanilla Oat Latte", category: "Coffee", price: 100, description: "Espresso with vanilla and smooth, creamy oat milk.", image: "/images/coffee/vanilla-oat-latte.png" },
  { id: "matcha-latte", name: "Matcha Latte", category: "Matcha", price: 100, description: "Bright ceremonial matcha whisked with creamy milk.", image: "/images/matcha/matcha-latte.png", featured: true },
  { id: "dirty-matcha", name: "Dirty Matcha", category: "Matcha", price: 100, description: "Earthy matcha meets a bold shot of espresso.", image: "/images/matcha/dirty-matcha.png" },
  { id: "caramel-matcha", name: "Caramel Matcha", category: "Matcha", price: 100, description: "A mellow matcha latte with ribbons of caramel.", image: "/images/matcha/caramel-matcha.png" },
  { id: "matcha-choco", name: "Matcha Choco", category: "Matcha", price: 100, description: "Vibrant matcha layered with creamy milk and chocolate.", image: "/images/matcha/matcha-choco.png" },
  { id: "matcha-frappuccino", name: "Matcha Frappuccino", category: "Matcha", price: 100, description: "A chilled blended matcha drink topped with cream.", image: "/images/matcha/matcha-frappuccino.png" },
  { id: "classic-matcha", name: "Classic Matcha", category: "Matcha", price: 100, description: "Smooth, refreshing matcha with a rich green tea flavor.", image: "/images/matcha/matcha.png" },
  { id: "blueberry-cheesecake", name: "Blueberry Cheesecake", category: "Sweets", price: 100, description: "Baked vanilla cheesecake with a dark berry crown.", image: "/images/cheesecake/blue-berry.png", featured: true },
  { id: "strawberry-cheesecake", name: "Strawberry Cheesecake", category: "Sweets", price: 100, description: "Silky cheesecake finished with sweet strawberry compote.", image: "/images/cheesecake/strawberry-cheesecake.png" },
  { id: "matcha-cheesecake", name: "Matcha Cheesecake", category: "Sweets", price: 200, description: "A soft, earthy matcha filling on a buttery crumb base.", image: "/images/cheesecake/matcha-cheesecake.png" },
  { id: "caramel-cheesecake", name: "Caramel Cheesecake", category: "Sweets", price: 200, description: "Creamy cheesecake topped with a rich caramel finish.", image: "/images/cheesecake/caramel-cheesecake.png" },
  { id: "classic-cheesecake", name: "Classic Cheesecake", category: "Sweets", price: 100, description: "A timeless slice of smooth cheesecake on a buttery crust.", image: "/images/cheesecake/classic-cheesecake.png" },
  { id: "raspberry-cheesecake", name: "Raspberry Cheesecake", category: "Sweets", price: 200, description: "Creamy cheesecake with a bright, tart raspberry topping.", image: "/images/cheesecake/raspberry-cheesecake.png" },
  { id: "seafood-pasta", name: "Creamy Garlic Seafood Pasta", category: "Pasta", price: 200, description: "Garlic cream, seafood, herbs, and ribbons of pasta.", image: "/images/pasta/Creamy Garlic Seafood Pasta.webp" },
  { id: "chicken-alfredo", name: "Easy Chicken Alfredo", category: "Pasta", price: 100, description: "Our comforting alfredo with tender chicken and parmesan.", image: "/images/pasta/Easy Chicken Alfredo.webp" },
  { id: "mushroom-pasta", name: "Lemon Garlic Mushroom Pasta", category: "Pasta", price: 100, description: "Golden mushrooms, bright lemon, and a silky garlic sauce.", image: "/images/pasta/Lemon Garlic Mushroom Pasta.webp" },
  { id: "broccoli-chicken-pasta", name: "Creamy Broccoli Chicken Pasta", category: "Pasta", price: 100, description: "Tender chicken and broccoli tossed with creamy pasta.", image: "/images/pasta/Creamy Broccoli Chicken Pasta.webp" },
  { id: "lemon-garlic-shrimp-pasta", name: "Creamy Lemon Garlic Shrimp Pasta", category: "Pasta", price: 200, description: "Shrimp and pasta in a bright, creamy lemon garlic sauce.", image: "/images/pasta/Creamy Lemon Garlic Shrimp Pasta.webp" },
  { id: "creamy-salmon-pasta", name: "Creamy Salmon Pasta", category: "Pasta", price: 200, description: "Salmon and pasta in a rich, herb-flecked cream sauce.", image: "/images/pasta/Creamy Salmon Pasta.webp" },
  { id: "tuscan-salmon-shrimp-pasta", name: "Creamy Tuscan Salmon Shrimp Pasta", category: "Pasta", price: 200, description: "Salmon, shrimp, and pasta in a creamy Tuscan-style sauce.", image: "/images/pasta/Creamy Tuscan Salmon Shrimp Pasta.webp" },
];