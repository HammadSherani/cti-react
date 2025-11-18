// src/features/productsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { getProduct } from '../../constant/apiRoutes';
import { handleError } from '../../utils/function';

const initialFilterState = {
  categorySlug: '0',
  brandId: '0',
  subcategorySlug: '0',
  categoryId: '0',
  subcategoryId: '0',
  keyword: '0',
  minPrice: '0',
  maxPrice: '0',
};

export const fetchProducts = createAsyncThunk('product/fetchProducts', async (_, { getState, signal }) => {
  const filterState = getState().product.filter;
  const token = getState().auth.token;
  try {
    const response = await axios.post(getProduct, filterState, { signal, headers: { Authorization: token } });
    return response.data;
  } catch (error) {
    handleError(error);
  }
});

const productSlice = createSlice({
  name: 'product',
  initialState: {
    products: [],
    error: null,
    message: '',
    isLoading: false,
    filter: initialFilterState,
  },
  reducers: {
    updateFilter: (state, action) => {
      state.filter = { ...state.filter, ...action.payload };
    },
    setProducts: (state, action) => {
      state.products = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.products = action.payload.product;
        state.error = action.payload.error;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false;
        state.message = action.error.message;
        state.products = [];
        state.error = true;
      })
      .addCase(updateFilter, (state) => {
        state.isLoading = true;
      });
  },
});

export const { updateFilter, setProducts } = productSlice.actions;

export default productSlice.reducer;
