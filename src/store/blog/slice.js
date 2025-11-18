import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { getBlogs } from '../../constant/apiRoutes';
import axios from 'axios';
import { handleError } from '../../utils/function';

const initialFilterState = {
  category: '0',
  title: '0',
};

export const fetchBlogs = createAsyncThunk('blog/fetchBlogs', async (data, { getState }) => {
  const filterState = getState().blog.filter;
  try {
    const res = await axios.post(getBlogs, filterState, { headers: { Authorization: data.token } });
    return res.data;
  } catch (error) {
    handleError(error);
  }
});

const blogSlice = createSlice({
  name: 'blog',
  initialState: {
    blogs: [],
    categories: [],
    error: null,
    message: '',
    isLoading: false,
    filter: initialFilterState,
  },
  reducers: {
    updateFilter: (state, action) => {
      state.filter = { ...state.filter, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBlogs.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchBlogs.fulfilled, (state, action) => {
        state.blogs = action.payload.blogs;
        state.categories = action.payload.categories;
        state.error = action.payload.error;
        state.message = action.payload.message;
        state.isLoading = false;
      })
      .addCase(fetchBlogs.rejected, (state, action) => {
        state.isLoading = false;
        state.message = action.error.message;
        state.shops = [];
        state.error = true;
      });
  },
});

export const { updateFilter } = blogSlice.actions;
export default blogSlice.reducer;
