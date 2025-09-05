import {configureStore} from "@reduxjs/toolkit";
import quoteSlice from "../features/quote/quoteSlice.js";
import balanceSlice from "../features/account/balanceSlice.js";

export const store = configureStore({
    reducer: {
        balance: balanceSlice,
        quote: quoteSlice
    }
});