"use client"

import { motion } from "framer-motion"
import type { Product } from "../data/products"
import { ShoppingCart, Heart, Package } from "lucide-react"

interface ProductCardProps {
  product: Product
  onClick: () => void
}

const ProductCard = ({ product, onClick }: ProductCardProps) => {
  const minPrice = Math.min(...product.variants.map((v) => v.price))
  const maxPrice = Math.max(...product.variants.map((v) => v.price))
  const totalStock = product.variants.reduce((sum, v) => sum + v.stock, 0)

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Food":
        return "bg-green-100 text-green-800"
      case "Apparel":
        return "bg-blue-100 text-blue-800"
      case "Electronics":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="card cursor-pointer overflow-hidden group"
      onClick={onClick}
    >
      <div className="relative overflow-hidden">
        <img
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
        />

        {/* Type Badge */}
        <div className="absolute top-3 left-3">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${getTypeColor(product.type)}`}>
            {product.type}
          </span>
        </div>

        {/* Quick Actions */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="flex flex-col space-y-2">
            <button className="p-2 bg-white rounded-full shadow-lg hover:bg-primary-50 transition-colors">
              <Heart className="h-4 w-4 text-gray-600 hover:text-primary-500" />
            </button>
            <button className="p-2 bg-white rounded-full shadow-lg hover:bg-primary-50 transition-colors">
              <ShoppingCart className="h-4 w-4 text-gray-600 hover:text-primary-500" />
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary-600 transition-colors">
          {product.name}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>

        <div className="flex items-center justify-between mb-4">
          <div className="text-lg font-bold text-primary-600">
            {minPrice === maxPrice ? `$${minPrice.toFixed(2)}` : `$${minPrice.toFixed(2)} - $${maxPrice.toFixed(2)}`}
          </div>

          <div className="flex items-center text-sm text-gray-500">
            <Package className="h-4 w-4 mr-1" />
            {totalStock} in stock
          </div>
        </div>

        {/* Variants Preview */}
        <div className="flex flex-wrap gap-1 mb-4">
          {product.variants.slice(0, 3).map((variant, index) => (
            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
              {variant.size && variant.size}
              {variant.color && variant.color}
              {!variant.size && !variant.color && `$${variant.price}`}
            </span>
          ))}
          {product.variants.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded">
              +{product.variants.length - 3} more
            </span>
          )}
        </div>

        {/* Add-ons indicator for food */}
        {product.type === "Food" && product.addOns && product.addOns.length > 0 && (
          <div className="text-xs text-secondary-600 font-medium">✨ {product.addOns.length} add-ons available</div>
        )}
      </div>
    </motion.div>
  )
}

export default ProductCard
