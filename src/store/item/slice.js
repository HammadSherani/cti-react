// src/features/productsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { getItem } from '../../constant/apiRoutes';
import { handleError } from '../../utils/function';

const initialFilterState = {
  typeSlug: '0',
  subtypeSlug: '0',
  typeId: '0',
  subtypeId: '0',
  name: '0',
  minPrice: '0',
  maxPrice: '0',
};

export const fetchItems = createAsyncThunk('item/fetchItems', async (_, { getState, signal }) => {
  const filterState = getState().item.filter;
  const token = getState().auth.token;
  try {
    const response = await axios.post(getItem, filterState, { signal, headers: { Authorization: token } });
    return response.data;
  } catch (error) {
    handleError(error);
  }
});

const itemSlice = createSlice({
  name: 'item',
  initialState: {
    items: [],
    error: null,
    message: '',
    isLoading: false,
    filter: initialFilterState,
  },
  reducers: {
    updateFilter: (state, action) => {
      state.filter = { ...state.filter, ...action.payload };
    },
    setItems: (state, action) => {
      state.items = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchItems.pending, (state) => {
        state.isLoading = true;
        state.items = [];
      })
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.item;
        state.error = action.payload.error;
      })
      .addCase(fetchItems.rejected, (state, action) => {
        state.isLoading = false;
        state.message = action.error.message;
        state.items = [];
        state.error = true;
      })
      .addCase(updateFilter, (state) => {
        state.isLoading = true;
      });
  },
});

export const { updateFilter, setItems } = itemSlice.actions;

export default itemSlice.reducer;
