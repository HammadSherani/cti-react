// src/features/postsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { getBank } from '../../constant/apiRoutes';

export const fetchBank = createAsyncThunk('bank/fetchBank', async () => {
  const response = await axios.get(getBank);
  return response.data;
});

const bankSlice = createSlice({
  name: 'bank',
  initialState: {
    options: [],
    bank: [],
    error: null,
    message: '',
    isLoading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchBank.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchBank.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;
        state.bank = action.payload.bank;
        state.error = action.payload.error;
        state.options = action.payload.bank;
      })
      .addCase(fetchBank.rejected, (state, action) => {
        state.isLoading = false;
        state.message = action.error.message;
        state.bank = [];
        state.error = true;
      });
  },
});

export default bankSlice.reducer;
