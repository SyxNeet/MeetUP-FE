import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import dayjs from '@/plugins/dayjs';
import { AppState } from '@/plugins/redux-toolkit/store';

import { ICustomerInfo } from './interface';

type IStoreState = {
    customerInfo: ICustomerInfo;
};

const initialState: IStoreState = {
    customerInfo: {
        date: dayjs().fmDDMMYYYY(),
        address: '',
        whatsapp: '',
        name: '',
        email: '',
        messenger: '',
    },
};

export const checkoutSlice = createSlice({
    name: 'tourDetail',
    initialState,
    reducers: {
        setCustomerInfo: (state, action: PayloadAction<ICustomerInfo>) => {
            state.customerInfo = action.payload;
        },
    },
});

export const { setCustomerInfo } = checkoutSlice.actions;

export const customerInfoSelector = (state: AppState) => {
    return state.checkout.customerInfo;
};

export default checkoutSlice.reducer;
