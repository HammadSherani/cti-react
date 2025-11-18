import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { getCart, insertCart } from '../../constant/apiRoutes';
import { handleError } from '../../utils/function';
import Swal from 'sweetalert2';
import AlertOptions from '../../utils/AlertOptions';

export const fetchCart = createAsyncThunk('cart/fetchData', async ({ token, contentType }) => {
  try {
    const { data } = await axios.post(getCart, { contentType }, { headers: { Authorization: token } });
    if (data.error === false) {
      return data?.data;
    } else {
      Swal.fire(new AlertOptions().error(data.message));
      return { cart: [], cartTotal: 0, shipment: 0, subTotal: 0, error: false };
    }
  } catch (error) {
    handleError(error);
  }
});

export const addToCart = createAsyncThunk('cart/addItem', async ({ body, token }) => {
  try {
    const response = await axios.post(insertCart, body, { headers: { Authorization: token } });
    return response.data;
  } catch (error) {
    handleError(error);
  }
});

const initialState = {
  cart: [],
  total: 0,
  shipment: 0,
  subtotal: 0,
  error: false,
  status: 'idle',
  loading: false,
  message: '',
  totalItems: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    deleteItem: (state, action) => {
      const prod = state.cart.find((item) => item.code == action.payload);
      const price = prod.price.split(' ')[1].split(',').join('');
      state.total -= prod.quantity * parseInt(price);
      state.subtotal -= prod.quantity * parseInt(price);
      state.totalItems -= 1;
      state.cart = state.cart.filter((item) => item.code !== action.payload);
    },
    SetCart: (state, action) => {
      (state.cart = action.payload.cart), (state.total = action.payload.total), (state.shipment = action.payload.shipment), (state.subtotal = action.payload.subtotal);
    },
    clearMessaga: (state) => {
      state.message = '';
    },
    setWishlist: (state, action) => {
      state.cart = state.cart.map((item) => {
        if (action.payload.url === item.url) {
          item.wishlist = !item.wishlist;
        }
        return item;
      });
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.loading = true;
        state.status = 'loading';
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        const { cart, cartTotal, shipment, subTotal, error } = action.payload;
        state.cart = cart;
        state.total = cartTotal;
        state.shipment = shipment;
        state.subtotal = subTotal;
        state.error = error;
        state.status = 'succeeded';
        state.loading = false;
        state.totalItems = cart?.length;
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
        state.loading = false;
      })
      .addCase(addToCart.pending, (state) => {
        state.loading = true;
        state.status = 'loading';
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        const {
          data: { subTotal },
          error,
          message,
        } = action.payload;
        state.subtotal = subTotal;
        state.error = error;
        state.status = 'succeeded';
        state.loading = false;
        state.message = message;
        state.totalItems += 1;
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.status = 'failed';
        state.error = true;
        state.loading = false;
        state.message = action.error.message;
      });
  },
});

export default cartSlice.reducer;
export const { deleteItem, SetCart, clearMessaga, setWishlist } = cartSlice.actions;
