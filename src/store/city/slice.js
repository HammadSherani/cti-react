// src/features/postsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { getCity } from '../../constant/apiRoutes';

export const fetchCity = createAsyncThunk('cities/fetchCity', async (stateId) => {
  const response = await axios.post(getCity, { stateId });
  return response.data;
});

const citySlice = createSlice({
  name: 'cities',
  initialState: {
    options: [],
    cities: [],
    error: null,
    message: '',
    isLoading: false,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCity.pending, (state) => {
        state.isLoading = true;
        state.options = [];
        state.cities = [];
      })
      .addCase(fetchCity.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;
        state.cities = action.payload.city;
        state.error = action.payload.error;
        state.options = action.payload.city;
      })
      .addCase(fetchCity.rejected, (state, action) => {
        state.isLoading = false;
        state.message = action.error.message;
        state.cities = [];
        state.error = true;
      });
  },
});

export default citySlice.reducer;
