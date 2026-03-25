import { configureStore } from '@reduxjs/toolkit'
import modalSlice from './slices/modalSlice'

export const makeStore = () => {
  return configureStore({
    reducer: {
      modal: modalSlice,
    },
  })
}