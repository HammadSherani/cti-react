import { createSlice } from '@reduxjs/toolkit';

const loadAuthState = () => {
  try {
    const serializedState = localStorage.getItem('auth');
    return serializedState ? JSON.parse(serializedState) : null;
  } catch (error) {
    console.error('Error loading authentication state from localStorage:', error);
    return null;
  }
};

const saveAuthState = (state) => {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem('auth', serializedState);
  } catch (error) {
    console.error('Error saving authentication state to localStorage:', error);
  }
};

const initialState = loadAuthState() || {
  token: null,
  user: null,
  userType: null,
  verified: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setAuth: (state, action) => {
      const newState = {
        ...state,
        token: action.payload.token,
        user: action.payload.user,
        userType: action.payload.userType,
        verified: action.payload.verified,
        hasMall: action.payload.hasMall,
      };
      saveAuthState(newState);
      return newState;
    },
    setUser: (state, action) => {
      const newState = {
        ...state,
        user: action.payload.user,
        userType: action.payload.userType,
        hasMall: action.payload.hasMall,
      };
      saveAuthState(newState);
      return newState;
    },
    clearAuth: (state) => {
      const newState = {
        ...state,
        token: null,
        user: null,
        userType: null,
        verified: null,
      };
      saveAuthState(newState);
      return newState;
    },
  },
});

export const { setAuth, clearAuth, setUser } = authSlice.actions;
export const selectAuth = (state) => state.auth;
export default authSlice.reducer;
