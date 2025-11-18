import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { getMall } from '../../constant/apiRoutes';
import { handleError } from '../../utils/function';

const initialFilterState = {
  name: '0',
  verified: '0',
  sort: 'desc',
  rating: '0',
  // select: ['first_name', 'last_name', 'url', 'profile', 'verified'],
};
export const fetchMalls = createAsyncThunk('mall/fetchMalls', async (data, { getState }) => {
  const filterState = getState().mall.filter;
  try {
    const response = await axios.post(getMall, filterState, { signal: data.signal, headers: { Authorization: data.token } });
    return response.data;
  } catch (error) {
    handleError(error);
  }
});

const mallSlice = createSlice({
  name: 'mall',
  initialState: {
    malls: [],
    error: null,
    message: '',
    isLoading: false,
    filter: initialFilterState,
  },
  reducers: {
    updateFilter: (state, action) => {
      state.filter = { ...state.filter, ...action.payload };
    },
    updateData: (state, action) => {
      state.malls = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMalls.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchMalls.fulfilled, (state, action) => {
        state.isLoading = false;
        state.message = action.payload.message;
        state.malls = action.payload.mall;
        state.error = action.payload.error;
      })
      .addCase(fetchMalls.rejected, (state, action) => {
        state.isLoading = false;
        state.message = action.error.message;
        state.malls = [];
        state.error = true;
      })
      .addCase(updateFilter, (state) => {
        state.isLoading = true;
      });
  },
});

export const { updateFilter, updateData } = mallSlice.actions;
export default mallSlice.reducer;
