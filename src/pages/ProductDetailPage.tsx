"use client"

import { useEffect, useState } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { motion } from "framer-motion"
import { UserButton } from "@clerk/clerk-react"
import type { RootState, AppDispatch } from "../redux/store"
import { loadProductById, clearCurrentProduct } from "../redux/slices/productSlice"
import { setSelectedVariant, toggleAddOn, clearSelection } from "../redux/slices/selectionSlice"
import { ArrowLeft, ShoppingBag, Plus, Package, Star, Loader2, Heart, ShoppingCart } from "lucide-react"
import { ThemeToggle } from "../components/theme-toggle"

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const [imageLoaded, setImageLoaded] = useState(false)

  const { currentProduct, loading } = useSelector((state: RootState) => state.products)
  const { selectedVariant, selectedAddOns, totalPrice } = useSelector((state: RootState) => state.selection)

  useEffect(() => {
    if (id) {
      dispatch(loadProductById(id))
    }
    return () => {
      dispatch(clearCurrentProduct())
      dispatch(clearSelection())
    }
  }, [id, dispatch])

  const handleVariantSelect = (variant: any) => {
    dispatch(setSelectedVariant(variant))
  }

  const handleAddOnToggle = (addOn: any) => {
    dispatch(toggleAddOn(addOn))
  }

  const isAddOnSelected = (addOnName: string) => {
    return selectedAddOns.some((addon) => addon.name === addOnName)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-lg text-muted-foreground">Loading product details...</p>
        </div>
      </div>
    )
  }

  if (!currentProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center container-mobile">
          <div className="text-4xl lg:text-6xl mb-4">😕</div>
          <h2 className="text-xl lg:text-2xl font-bold text-foreground mb-2">Product not found</h2>
          <p className="text-muted-foreground mb-6">The product you're looking for doesn't exist.</p>
          <button onClick={() => navigate("/catalog")} className="btn-primary">
            Back to Catalog
          </button>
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
            <div className="flex items-center space-x-2 lg:space-x-4">
              <button
                onClick={() => navigate("/catalog")}
                className="flex items-center space-x-2 text-muted-foreground hover:text-primary transition-colors p-2 -ml-2 rounded-lg hover:bg-muted"
              >
                <ArrowLeft className="h-4 w-4 lg:h-5 lg:w-5" />
                <span className="hidden sm:inline text-sm lg:text-base">Back to Catalog</span>
              </button>
              <div className="h-4 lg:h-6 w-px bg-border"></div>
              <div className="flex items-center space-x-2 lg:space-x-3">
                <ShoppingBag className="h-5 w-5 lg:h-6 lg:w-6 text-primary" />
                <span className="text-base lg:text-lg font-semibold gradient-text">ProductHub</span>
              </div>
            </div>

            <div className="flex items-center space-x-2 lg:space-x-4">
              <ThemeToggle />
              <UserButton afterSignOutUrl="/" />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto container-mobile py-4 lg:py-8">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="bg-card rounded-2xl shadow-lg overflow-hidden border border-border">
              <div className="relative">
                {!imageLoaded && (
                  <div className="absolute inset-0 flex items-center justify-center bg-muted">
                    <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                  </div>
                )}
                <img
                  src={currentProduct.image || "/placeholder.svg"}
                  alt={currentProduct.name}
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover"
                  onLoad={() => setImageLoaded(true)}
                />

                {/* Floating action buttons */}
                <div className="absolute top-4 right-4 flex flex-col space-y-2">
                  <button className="p-2 lg:p-3 bg-card/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-card transition-colors border border-border">
                    <Heart className="h-4 w-4 lg:h-5 lg:w-5 text-muted-foreground hover:text-red-500" />
                  </button>
                  <button className="p-2 lg:p-3 bg-card/90 backdrop-blur-sm rounded-full shadow-lg hover:bg-card transition-colors border border-border">
                    <ShoppingCart className="h-4 w-4 lg:h-5 lg:w-5 text-muted-foreground hover:text-primary" />
                  </button>
                </div>
              </div>
            </div>

            {/* Product Type Badge */}
            <div className="flex justify-center">
              <span
                className={`px-3 lg:px-4 py-1 lg:py-2 rounded-full text-xs lg:text-sm font-medium ${
                  currentProduct.type === "Food"
                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                    : currentProduct.type === "Apparel"
                      ? "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400"
                      : "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400"
                }`}
              >
                {currentProduct.type}
              </span>
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-4 lg:space-y-6"
          >
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-foreground mb-3 lg:mb-4">{currentProduct.name}</h1>
              <p className="text-base lg:text-lg text-muted-foreground leading-relaxed">{currentProduct.description}</p>

              {/* Rating */}
              <div className="flex items-center space-x-2 mt-3 lg:mt-4">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 lg:h-5 lg:w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-sm lg:text-base text-muted-foreground">(4.8 out of 5)</span>
              </div>
            </div>

            {/* Variants Selection */}
            <div className="bg-card rounded-xl p-4 lg:p-6 shadow-lg border border-border">
              <h3 className="text-base lg:text-lg font-semibold mb-3 lg:mb-4">Select Options</h3>

              <div className="grid gap-2 lg:gap-3">
                {currentProduct.variants.map((variant, index) => (
                  <button
                    key={index}
                    onClick={() => handleVariantSelect(variant)}
                    className={`p-3 lg:p-4 rounded-lg border-2 text-left transition-all ${
                      selectedVariant === variant
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-border/80"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium text-sm lg:text-base">
                          {variant.size && `Size: ${variant.size}`}
                          {variant.color && ` • Color: ${variant.color}`}
                        </div>
                        <div className="text-xs lg:text-sm text-muted-foreground flex items-center space-x-2 lg:space-x-4 mt-1">
                          <span>SKU: {variant.sku}</span>
                          <span className="flex items-center">
                            <Package className="h-3 w-3 lg:h-4 lg:w-4 mr-1" />
                            {variant.stock} in stock
                          </span>
                        </div>
                      </div>
                      <div className="text-base lg:text-lg font-bold text-primary">${variant.price.toFixed(2)}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Add-ons (Food only) */}
            {currentProduct.type === "Food" && currentProduct.addOns && (
              <div className="bg-card rounded-xl p-4 lg:p-6 shadow-lg border border-border">
                <h3 className="text-base lg:text-lg font-semibold mb-3 lg:mb-4">Add-ons</h3>

                <div className="space-y-2 lg:space-y-3">
                  {currentProduct.addOns.map((addOn, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => handleAddOnToggle(addOn)}
                          className={`w-5 h-5 lg:w-6 lg:h-6 rounded border-2 flex items-center justify-center transition-all ${
                            isAddOnSelected(addOn.name)
                              ? "bg-primary border-primary text-primary-foreground"
                              : "border-border hover:border-primary/50"
                          }`}
                        >
                          {isAddOnSelected(addOn.name) && <Plus className="h-3 w-3 lg:h-4 lg:w-4" />}
                        </button>
                        <span className="font-medium text-sm lg:text-base">{addOn.name}</span>
                      </div>
                      <span className="font-semibold text-primary text-sm lg:text-base">
                        +${addOn.price.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Price and Actions */}
            <div className="bg-card rounded-xl p-4 lg:p-6 shadow-lg border border-border">
              <div className="flex items-center justify-between mb-4 lg:mb-6">
                <div>
                  <div className="text-xs lg:text-sm text-muted-foreground">Total Price</div>
                  <div className="text-2xl lg:text-3xl font-bold text-primary">${totalPrice.toFixed(2)}</div>
                  {selectedAddOns.length > 0 && (
                    <div className="text-xs lg:text-sm text-muted-foreground">
                      Base: ${selectedVariant?.price.toFixed(2)} + Add-ons: $
                      {selectedAddOns.reduce((sum, addon) => sum + addon.price, 0).toFixed(2)}
                    </div>
                  )}
                </div>

                {selectedVariant && (
                  <div className="text-right">
                    <div className="text-xs lg:text-sm text-muted-foreground">Stock Available</div>
                    <div className="text-base lg:text-lg font-semibold">{selectedVariant.stock} units</div>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <button
                  disabled={!selectedVariant}
                  className={`w-full py-3 lg:py-4 rounded-lg font-semibold text-base lg:text-lg transition-all ${
                    selectedVariant ? "btn-primary" : "bg-muted text-muted-foreground cursor-not-allowed"
                  }`}
                >
                  Add to Cart
                </button>

                <button
                  disabled={!selectedVariant}
                  className={`w-full py-2 lg:py-3 rounded-lg font-medium border-2 transition-all text-sm lg:text-base ${
                    selectedVariant
                      ? "border-primary text-primary hover:bg-primary/5"
                      : "border-border text-muted-foreground cursor-not-allowed"
                  }`}
                >
                  Add to Wishlist
                </button>
              </div>

              {!selectedVariant && (
                <p className="text-xs lg:text-sm text-muted-foreground text-center mt-3">
                  Please select options to continue
                </p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage
