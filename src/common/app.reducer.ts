import { createSlice } from '@reduxjs/toolkit';

import { AppState } from '@/plugins/redux-toolkit/store';

import { IAppState } from './interfaces';

const initialState: IAppState = {
    generalInformation: {},
    applicationFormOpen: false,
};

export const appSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        setGeneralInformation: (state, action) => {
            state.generalInformation = action.payload;
        },
        setApplicationFormOpen: (state, action) => {
            state.applicationFormOpen = action.payload;
        },
    },
});

export const { setGeneralInformation, setApplicationFormOpen } = appSlice.actions;
export const generalInformationSelector = (state: AppState) => {
    return state.app.generalInformation;
};

export const applicationFormOpenSelector = (state: AppState) => {
    return state.app.applicationFormOpen;
};

export default appSlice.reducer;
