"use client"

import { useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { motion } from "framer-motion"
import { UserButton } from "@clerk/clerk-react"
import type { RootState, AppDispatch } from "../redux/store"
import { loadProductById, clearCurrentProduct } from "../redux/slices/productSlice"
import { setSelectedVariant, toggleAddOn, clearSelection } from "../redux/slices/selectionSlice"
import { ArrowLeft, ShoppingBag, Plus, Package, Star, Loader2 } from "lucide-react"

const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()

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
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary-500 mx-auto mb-4" />
          <p className="text-lg text-gray-600">Loading product details...</p>
        </div>
      </div>
    )
  }

  if (!currentProduct) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Product not found</h2>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
          <button onClick={() => navigate("/catalog")} className="btn-primary">
            Back to Catalog
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate("/catalog")}
                className="flex items-center space-x-2 text-gray-600 hover:text-primary-500 transition-colors"
              >
                <ArrowLeft className="h-5 w-5" />
                <span>Back to Catalog</span>
              </button>
              <div className="h-6 w-px bg-gray-300"></div>
              <div className="flex items-center space-x-3">
                <ShoppingBag className="h-6 w-6 text-primary-500" />
                <span className="text-lg font-semibold gradient-text">ProductHub</span>
              </div>
            </div>
            <UserButton afterSignOutUrl="/" />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-6 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <img
                src={currentProduct.image || "/placeholder.svg"}
                alt={currentProduct.name}
                className="w-full h-96 object-cover"
              />
            </div>

            {/* Product Type Badge */}
            <div className="flex justify-center">
              <span
                className={`px-4 py-2 rounded-full text-sm font-medium ${
                  currentProduct.type === "Food"
                    ? "bg-green-100 text-green-800"
                    : currentProduct.type === "Apparel"
                      ? "bg-blue-100 text-blue-800"
                      : "bg-purple-100 text-purple-800"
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
            className="space-y-6"
          >
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{currentProduct.name}</h1>
              <p className="text-lg text-gray-600 leading-relaxed">{currentProduct.description}</p>

              {/* Rating */}
              <div className="flex items-center space-x-2 mt-4">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="text-gray-600">(4.8 out of 5)</span>
              </div>
            </div>

            {/* Variants Selection */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold mb-4">Select Options</h3>

              <div className="grid gap-3">
                {currentProduct.variants.map((variant, index) => (
                  <button
                    key={index}
                    onClick={() => handleVariantSelect(variant)}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      selectedVariant === variant
                        ? "border-primary-500 bg-primary-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <div className="font-medium">
                          {variant.size && `Size: ${variant.size}`}
                          {variant.color && ` • Color: ${variant.color}`}
                        </div>
                        <div className="text-sm text-gray-600 flex items-center space-x-4">
                          <span>SKU: {variant.sku}</span>
                          <span className="flex items-center">
                            <Package className="h-4 w-4 mr-1" />
                            {variant.stock} in stock
                          </span>
                        </div>
                      </div>
                      <div className="text-lg font-bold text-primary-600">${variant.price.toFixed(2)}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Add-ons (Food only) */}
            {currentProduct.type === "Food" && currentProduct.addOns && (
              <div className="bg-white rounded-xl p-6 shadow-lg">
                <h3 className="text-lg font-semibold mb-4">Add-ons</h3>

                <div className="space-y-3">
                  {currentProduct.addOns.map((addOn, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-lg border hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center space-x-3">
                        <button
                          onClick={() => handleAddOnToggle(addOn)}
                          className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${
                            isAddOnSelected(addOn.name)
                              ? "bg-primary-500 border-primary-500 text-white"
                              : "border-gray-300 hover:border-primary-300"
                          }`}
                        >
                          {isAddOnSelected(addOn.name) && <Plus className="h-4 w-4" />}
                        </button>
                        <span className="font-medium">{addOn.name}</span>
                      </div>
                      <span className="font-semibold text-primary-600">+${addOn.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Price and Actions */}
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-sm text-gray-600">Total Price</div>
                  <div className="text-3xl font-bold text-primary-600">${totalPrice.toFixed(2)}</div>
                  {selectedAddOns.length > 0 && (
                    <div className="text-sm text-gray-500">
                      Base: ${selectedVariant?.price.toFixed(2)} + Add-ons: $
                      {selectedAddOns.reduce((sum, addon) => sum + addon.price, 0).toFixed(2)}
                    </div>
                  )}
                </div>

                {selectedVariant && (
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Stock Available</div>
                    <div className="text-lg font-semibold">{selectedVariant.stock} units</div>
                  </div>
                )}
              </div>

              <div className="space-y-3">
                <button
                  disabled={!selectedVariant}
                  className={`w-full py-4 rounded-lg font-semibold text-lg transition-all ${
                    selectedVariant ? "btn-primary" : "bg-gray-200 text-gray-500 cursor-not-allowed"
                  }`}
                >
                  Add to Cart
                </button>

                <button
                  disabled={!selectedVariant}
                  className={`w-full py-3 rounded-lg font-medium border-2 transition-all ${
                    selectedVariant
                      ? "border-primary-500 text-primary-600 hover:bg-primary-50"
                      : "border-gray-200 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  Add to Wishlist
                </button>
              </div>

              {!selectedVariant && (
                <p className="text-sm text-gray-500 text-center mt-3">Please select options to continue</p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default ProductDetailPage
