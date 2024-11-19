import { Action, configureStore, ThunkAction } from '@reduxjs/toolkit';

import appReducer from '@/common/app.reducer';
import notificationReducer from '@/common/notification.reducer';
import checkoutReducer from '@/features/checkout/checkout.reducer';
import tourDetailReducer from '@/features/tour/tour.reducer';

export function makeStore() {
    return configureStore({
        reducer: {
            app: appReducer,
            notification: notificationReducer,
            tourDetail: tourDetailReducer,
            checkout: checkoutReducer,
        },
        middleware: (getDefaultMiddleware) =>
            getDefaultMiddleware({
                serializableCheck: false,
            }),
        devTools: process.env.NODE_ENV !== 'production',
    });
}

const store = makeStore();

export type AppState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;

export type AppThunk<ReturnType = void> = ThunkAction<
    ReturnType,
    AppState,
    unknown,
    Action<string>
>;

export default store;
