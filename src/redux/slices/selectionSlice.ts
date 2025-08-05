import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { ProductVariant, AddOn } from "../../data/products"

interface SelectionState {
  selectedVariant: ProductVariant | null
  selectedAddOns: AddOn[]
  totalPrice: number
}

const initialState: SelectionState = {
  selectedVariant: null,
  selectedAddOns: [],
  totalPrice: 0,
}

const selectionSlice = createSlice({
  name: "selection",
  initialState,
  reducers: {
    setSelectedVariant: (state, action: PayloadAction<ProductVariant>) => {
      state.selectedVariant = action.payload
      state.totalPrice = action.payload.price + state.selectedAddOns.reduce((sum, addon) => sum + addon.price, 0)
    },
    toggleAddOn: (state, action: PayloadAction<AddOn>) => {
      const addOn = action.payload
      const existingIndex = state.selectedAddOns.findIndex((item) => item.name === addOn.name)

      if (existingIndex >= 0) {
        state.selectedAddOns.splice(existingIndex, 1)
      } else {
        state.selectedAddOns.push(addOn)
      }

      const basePrice = state.selectedVariant?.price || 0
      state.totalPrice = basePrice + state.selectedAddOns.reduce((sum, addon) => sum + addon.price, 0)
    },
    clearSelection: (state) => {
      state.selectedVariant = null
      state.selectedAddOns = []
      state.totalPrice = 0
    },
  },
})

export const { setSelectedVariant, toggleAddOn, clearSelection } = selectionSlice.actions
export default selectionSlice.reducer
