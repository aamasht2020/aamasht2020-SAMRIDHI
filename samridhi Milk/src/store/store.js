import { configureStore } from '@reduxjs/toolkit';

//"Configure matlab setup, Store matlab dukaan → Dukaan setup karne wala function"
import authSlice from './authSlice';

const store = configureStore({
    reducer: {
        auth: authSlice,
        //TODO: add more slices here for posts
    }
});


export default store;