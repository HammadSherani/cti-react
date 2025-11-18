// src/features/postsSlice.js
import { createSlice } from '@reduxjs/toolkit';

const modalSlice = createSlice({
  name: 'modals',
  initialState: {
    loginModal: false,
    sellerLoginModal: false,
    resellerLoginModal: false,
    alertModal: false,
  },
  reducers: {
    openLoginModal: (state) => {
      state.loginModal = true;
    },
    closeLoginModal: (state) => {
      state.loginModal = false;
    },
    openSellerLoginModal: (state) => {
      state.sellerLoginModal = true;
    },
    closeSellerLoginModal: (state) => {
      state.sellerLoginModal = false;
    },
    openResellerLoginModal: (state) => {
      state.sellerLoginModal = true;
    },
    closeResellerLoginModal: (state) => {
      state.sellerLoginModal = false;
    },
    openAlertModal: (state) => {
      state.alertModal = true;
    },
    closeAlertModal: (state) => {
      state.alertModal = false;
    },
  },
});

export default modalSlice.reducer;
export const { openLoginModal, closeLoginModal, closeResellerLoginModal, closeSellerLoginModal, openResellerLoginModal, openSellerLoginModal, openAlertModal, closeAlertModal } =
  modalSlice.actions;
