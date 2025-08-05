"use client"

import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { motion } from "framer-motion"
import { useNavigate } from "react-router-dom"
import { UserButton } from "@clerk/clerk-react"
import type { RootState, AppDispatch } from "../redux/store"
import { loadProducts, setSelectedType } from "../redux/slices/productSlice"
import { ShoppingBag, Filter, Search, Loader2 } from "lucide-react"
import { ThemeToggle } from "../components/theme-toggle"
import ProductCard from "../components/ProductCard"

const CatalogPage = () => {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const { products, loading, selectedType } = useSelector((state: RootState) => state.products)
  const [searchTerm, setSearchTerm] = useState("")
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  useEffect(() => {
    dispatch(loadProducts())
  }, [dispatch])

  const productTypes = ["All", "Food", "Apparel", "Electronics"]

  const filteredProducts = products.filter((product) => {
    const matchesType = selectedType === "All" || product.type === selectedType
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesType && matchesSearch
  })

  const handleProductClick = (productId: string) => {
    navigate(`/product/${productId}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-lg text-muted-foreground">Loading amazing products...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card shadow-sm border-b border-border sticky top-0 z-40">
        <div className="container mx-auto container-mobile py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <ShoppingBag className="h-6 w-6 lg:h-8 lg:w-8 text-primary" />
              <h1 className="text-lg lg:text-2xl font-bold gradient-text">ProductHub</h1>
            </div>

            <div className="flex items-center space-x-2 lg:space-x-4">
              <ThemeToggle />
              <button
                onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <Filter className="h-5 w-5" />
              </button>
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto container-mobile py-4 lg:py-8">
        {/* Search and Filters */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6 lg:mb-8"
        >
          <div className="bg-card rounded-xl shadow-lg p-4 lg:p-6 border border-border">
            {/* Search */}
            <div className="relative mb-4 lg:mb-0">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 lg:h-5 lg:w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 lg:pl-10 pr-4 py-2 lg:py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-all bg-background text-foreground"
              />
            </div>

            {/* Desktop Type Filter */}
            <div className="hidden lg:flex items-center justify-between mt-4">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm font-medium text-muted-foreground">Filter by type:</span>
              </div>
              <div className="flex space-x-2">
                {productTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => dispatch(setSelectedType(type))}
                    className={`px-4 py-2 rounded-lg font-medium transition-all text-sm ${
                      selectedType === type
                        ? "bg-primary text-primary-foreground shadow-lg"
                        : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Type Filter */}
            {mobileFiltersOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden mt-4 pt-4 border-t border-border"
              >
                <div className="grid grid-cols-2 gap-2">
                  {productTypes.map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        dispatch(setSelectedType(type))
                        setMobileFiltersOpen(false)
                      }}
                      className={`px-3 py-2 rounded-lg font-medium transition-all text-sm ${
                        selectedType === type
                          ? "bg-primary text-primary-foreground shadow-lg"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Products Grid */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
          <div className="mb-4 lg:mb-6">
            <h2 className="text-xl lg:text-2xl font-bold text-foreground">
              {selectedType === "All" ? "All Products" : selectedType}
              <span className="text-base lg:text-lg font-normal text-muted-foreground ml-2">
                ({filteredProducts.length} items)
              </span>
            </h2>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 lg:py-16">
              <div className="text-4xl lg:text-6xl mb-4">🔍</div>
              <h3 className="text-lg lg:text-xl font-semibold text-muted-foreground mb-2">No products found</h3>
              <p className="text-sm lg:text-base text-muted-foreground">Try adjusting your search or filter criteria</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 lg:gap-6">
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <ProductCard product={product} onClick={() => handleProductClick(product.id)} />
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}

export default CatalogPage
