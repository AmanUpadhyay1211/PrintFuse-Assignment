import { configureStore } from "@reduxjs/toolkit"
import productSlice from "./slices/productSlice"
import selectionSlice from "./slices/selectionSlice"

export const store = configureStore({
  reducer: {
    products: productSlice,
    selection: selectionSlice,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
