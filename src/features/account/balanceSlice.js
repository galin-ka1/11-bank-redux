import { createSlice } from "@reduxjs/toolkit";

const balanceSlice = createSlice({
    name: 'balance',
    initialState: {
        balance: 0,
    },
    reducers: {
        deposit: (state, action) => {
            state.balance = state.balance + action.payload;
        },
        withdraw: (state, action) => {
            state.balance = state.balance >= action.payload
                ? state.balance - action.payload
                : state.balance;
        },
    }
});

export const { withdraw, deposit } = balanceSlice.actions;
export default balanceSlice.reducer;
