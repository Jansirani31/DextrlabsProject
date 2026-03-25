import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    modalVariant: "",
    open: false,
    modalData: null,
    closable: true,
    showConfetti: false,
};

export const modalSlice = createSlice({
    name: 'modal',
    initialState,
    reducers: {
        showModal: (state, action) => {
            state.modalVariant = action.payload.modalVariant;
            state.open = true;
            state.modalData = action.payload.modalData || null;
            state.closable = action.payload.closable !== undefined ? action.payload.closable : true;
            state.showConfetti = action.payload.showConfetti ?? false;
        },
        hideModal: (state) => {
            state.modalVariant = null;
            state.open = null;
            state.modalData = null;
        },
    },
});

export const { showModal, hideModal } = modalSlice.actions;
export const selectModal = (state) => state.modal;
export default modalSlice.reducer;