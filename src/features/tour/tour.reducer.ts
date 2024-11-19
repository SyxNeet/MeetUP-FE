import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { storage, StorageKey } from '@/common/localStorage/localStore.service';
import { AppState } from '@/plugins/redux-toolkit/store';

import { convertToLocationData } from '../home/helper';
import { ILocation } from '../home/interfaces';

export interface ITourDetailState {
    quantity: Record<string, number>;
    additionalService: Record<string, number>;
    gift: Record<string, number>;
    location: ILocation;
}

const initialState: ITourDetailState = {
    quantity: {},
    location: convertToLocationData({}),
    additionalService: {},
    gift: {},
};

export const tourDetailSlice = createSlice({
    name: 'tourDetail',
    initialState,
    reducers: {
        setQuantity: (state, action: PayloadAction<{ key: string; value: number }>) => {
            const { key, value } = action.payload;
            state.quantity[key] = value;
            storage.setItem(StorageKey.TOUR_QUANTITY, state.quantity);
        },
        setLocation: (state, action: PayloadAction<ILocation>) => {
            state.location = action.payload;
            storage.setItem(StorageKey.LOCATION, state.location);
        },
        setAdditionalService: (state, action: PayloadAction<{ key: string; value: number }>) => {
            const { key, value } = action.payload;
            state.additionalService[key] = value;
            storage.setItem(StorageKey.TOUR_ADDITIONAL_SERVICE, state.additionalService);
        },
        setGift: (state, action: PayloadAction<{ key: string; value: number }>) => {
            const { key, value } = action.payload;
            state.gift[key] = value;
            storage.setItem(StorageKey.TOUR_GIFT, state.gift);
        },
        removeAdditionalService: (state) => {
            state.additionalService = {};
            storage.removeItem(StorageKey.TOUR_ADDITIONAL_SERVICE);
        },
        removeQuantity: (state) => {
            state.quantity = {};
            storage.removeItem(StorageKey.TOUR_QUANTITY);
        },
        removeGift: (state) => {
            state.gift = {};
            storage.removeItem(StorageKey.TOUR_GIFT);
        },
        tourDetailSetup: (state) => {
            const quantity = storage.getItem(StorageKey.TOUR_QUANTITY);
            const additionalService = storage.getItem(StorageKey.TOUR_ADDITIONAL_SERVICE);
            const gift = storage.getItem(StorageKey.TOUR_GIFT);
            const location = storage.getItem(StorageKey.LOCATION);
            if (quantity) {
                state.quantity = quantity;
            }
            if (additionalService) {
                state.additionalService = additionalService;
            }
            if (gift) {
                state.gift = gift;
            }
            if (location) {
                state.location = location;
            }
        },
    },
});

export const {
    setAdditionalService,
    setQuantity,
    removeAdditionalService,
    removeQuantity,
    tourDetailSetup,
    setGift,
    removeGift,
    setLocation,
} = tourDetailSlice.actions;

export const quantitySelector = (state: AppState) => {
    return state.tourDetail.quantity;
};
export const giftSelector = (state: AppState) => {
    return state.tourDetail.gift;
};

export const totalQuantitySelector = (state: AppState) => {
    return Object.values(state.tourDetail.quantity).reduce((sum, value) => sum + value, 0);
};
export const totalAdditionalSelector = (state: AppState) => {
    return Object.values(state.tourDetail.additionalService).reduce((sum, value) => sum + value, 0);
};
export const totalGiftSelector = (state: AppState) => {
    return Object.values(state.tourDetail.gift).reduce((sum, value) => sum + value, 0);
};

export const additionalServiceSelector = (state: AppState) => {
    return state.tourDetail.additionalService;
};
export const locationSelector = (state: AppState) => {
    return state.tourDetail.location;
};

export default tourDetailSlice.reducer;
