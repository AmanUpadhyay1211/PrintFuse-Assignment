export interface ProductVariant {
  size?: string
  color?: string
  price: number
  stock: number
  sku: string
}

export interface AddOn {
  name: string
  price: number
}

export interface Product {
  id: string
  name: string
  description: string
  type: "Food" | "Apparel" | "Electronics"
  image: string
  variants: ProductVariant[]
  addOns?: AddOn[]
}

export const products: Product[] = [
  // Food Products
  {
    id: "1",
    name: "Gourmet Pizza Margherita",
    description: "Classic Italian pizza with fresh mozzarella, tomatoes, and basil",
    type: "Food",
    image: "/placeholder-efat6.png",
    variants: [
      { size: "Small", price: 12.99, stock: 15, sku: "PIZZA-MAR-S" },
      { size: "Medium", price: 16.99, stock: 20, sku: "PIZZA-MAR-M" },
      { size: "Large", price: 20.99, stock: 10, sku: "PIZZA-MAR-L" },
    ],
    addOns: [
      { name: "Extra Cheese", price: 2.5 },
      { name: "Pepperoni", price: 3.0 },
      { name: "Mushrooms", price: 2.0 },
      { name: "Olives", price: 1.5 },
      { name: "Bell Peppers", price: 2.0 },
    ],
  },
  {
    id: "2",
    name: "Artisan Burger Deluxe",
    description: "Premium beef burger with artisan bun and gourmet toppings",
    type: "Food",
    image: "/gourmet-burger-fries.png",
    variants: [
      { size: "Regular", price: 14.99, stock: 25, sku: "BURGER-DEL-R" },
      { size: "Double", price: 18.99, stock: 15, sku: "BURGER-DEL-D" },
    ],
    addOns: [
      { name: "Extra Patty", price: 4.0 },
      { name: "Bacon", price: 3.5 },
      { name: "Avocado", price: 2.5 },
      { name: "Cheese Upgrade", price: 2.0 },
      { name: "Truffle Sauce", price: 3.0 },
    ],
  },

  // Apparel Products
  {
    id: "3",
    name: "Premium Cotton T-Shirt",
    description: "Ultra-soft organic cotton t-shirt with modern fit",
    type: "Apparel",
    image: "/premium-cotton-t-shirt.png",
    variants: [
      { size: "S", color: "White", price: 29.99, stock: 50, sku: "TSHIRT-WHT-S" },
      { size: "M", color: "White", price: 29.99, stock: 45, sku: "TSHIRT-WHT-M" },
      { size: "L", color: "White", price: 29.99, stock: 30, sku: "TSHIRT-WHT-L" },
      { size: "S", color: "Black", price: 29.99, stock: 40, sku: "TSHIRT-BLK-S" },
      { size: "M", color: "Black", price: 29.99, stock: 35, sku: "TSHIRT-BLK-M" },
      { size: "L", color: "Black", price: 29.99, stock: 25, sku: "TSHIRT-BLK-L" },
    ],
  },
  {
    id: "4",
    name: "Designer Hoodie",
    description: "Luxury hoodie with premium materials and contemporary design",
    type: "Apparel",
    image: "/designer-hoodie-fashion.png",
    variants: [
      { size: "S", color: "Gray", price: 89.99, stock: 20, sku: "HOODIE-GRY-S" },
      { size: "M", color: "Gray", price: 89.99, stock: 25, sku: "HOODIE-GRY-M" },
      { size: "L", color: "Gray", price: 89.99, stock: 15, sku: "HOODIE-GRY-L" },
      { size: "S", color: "Navy", price: 89.99, stock: 18, sku: "HOODIE-NVY-S" },
      { size: "M", color: "Navy", price: 89.99, stock: 22, sku: "HOODIE-NVY-M" },
      { size: "L", color: "Navy", price: 89.99, stock: 12, sku: "HOODIE-NVY-L" },
    ],
  },

  // Electronics Products
  {
    id: "5",
    name: "Wireless Bluetooth Headphones",
    description: "Premium noise-cancelling headphones with 30-hour battery life",
    type: "Electronics",
    image: "/placeholder-8gi4c.png",
    variants: [
      { color: "Black", price: 199.99, stock: 30, sku: "HEADPHONE-BLK" },
      { color: "White", price: 199.99, stock: 25, sku: "HEADPHONE-WHT" },
      { color: "Silver", price: 219.99, stock: 15, sku: "HEADPHONE-SLV" },
    ],
  },
  {
    id: "6",
    name: "Smart Fitness Watch",
    description: "Advanced fitness tracking with heart rate monitor and GPS",
    type: "Electronics",
    image: "/smart-fitness-watch.png",
    variants: [
      { size: "42mm", color: "Black", price: 299.99, stock: 20, sku: "WATCH-BLK-42" },
      { size: "46mm", color: "Black", price: 329.99, stock: 15, sku: "WATCH-BLK-46" },
      { size: "42mm", color: "Silver", price: 299.99, stock: 18, sku: "WATCH-SLV-42" },
      { size: "46mm", color: "Silver", price: 329.99, stock: 12, sku: "WATCH-SLV-46" },
    ],
  },
  {
    id: "7",
    name: "Portable Bluetooth Speaker",
    description: "Waterproof speaker with 360-degree sound and 20-hour battery",
    type: "Electronics",
    image: "/placeholder-vc25a.png",
    variants: [
      { color: "Blue", price: 79.99, stock: 35, sku: "SPEAKER-BLU" },
      { color: "Red", price: 79.99, stock: 28, sku: "SPEAKER-RED" },
      { color: "Black", price: 79.99, stock: 40, sku: "SPEAKER-BLK" },
    ],
  },
]

// Simulate API calls
export const fetchProducts = (): Promise<Product[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products)
    }, 800) // Simulate network delay
  })
}

export const fetchProductById = (id: string): Promise<Product | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const product = products.find((p) => p.id === id) || null
      resolve(product)
    }, 500)
  })
}
