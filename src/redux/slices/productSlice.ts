import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"
import { type Product, fetchProducts, fetchProductById } from "../../data/products"

interface ProductState {
  products: Product[]
  currentProduct: Product | null
  loading: boolean
  error: string | null
  selectedType: string
}

const initialState: ProductState = {
  products: [],
  currentProduct: null,
  loading: false,
  error: null,
  selectedType: "All",
}

// Async thunks
export const loadProducts = createAsyncThunk("products/loadProducts", async () => {
  const products = await fetchProducts()
  return products
})

export const loadProductById = createAsyncThunk("products/loadProductById", async (id: string) => {
  const product = await fetchProductById(id)
  return product
})

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    setSelectedType: (state, action: PayloadAction<string>) => {
      state.selectedType = action.payload
    },
    clearCurrentProduct: (state) => {
      state.currentProduct = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Load products
      .addCase(loadProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loadProducts.fulfilled, (state, action) => {
        state.loading = false
        state.products = action.payload
      })
      .addCase(loadProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to load products"
      })
      // Load product by ID
      .addCase(loadProductById.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(loadProductById.fulfilled, (state, action) => {
        state.loading = false
        state.currentProduct = action.payload
      })
      .addCase(loadProductById.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to load product"
      })
  },
})

export const { setSelectedType, clearCurrentProduct } = productSlice.actions
export default productSlice.reducer
