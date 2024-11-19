import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { DEFAULT_NOTIFICATION_DURATION, NotificationType } from '@/common/constants';
import { createUUID } from '@/common/helpers';
import { INotification, INotificationState } from '@/common/interfaces';
import { AppState } from '@/plugins/redux-toolkit/store';

const initialState: INotificationState = {
    notifications: [],
};

export const notificationSlice = createSlice({
    name: 'notification',
    initialState,
    reducers: {
        appendNotification: (state, action: PayloadAction<Partial<INotification>>) => {
            state.notifications.push({
                ...action.payload,
                id: createUUID(),
                duration: action.payload.duration || DEFAULT_NOTIFICATION_DURATION,
                type: action.payload.type || NotificationType.SUCCESS,
            });
        },
        removeNotification: (state, action) => {
            const index = state.notifications.findIndex((item) => item.id === action.payload);
            if (index !== -1) state.notifications.splice(index, 1);
        },
    },
});

export const { appendNotification, removeNotification } = notificationSlice.actions;

export const notificationsSelector = (state: AppState) => {
    return state.notification.notifications;
};

export default notificationSlice.reducer;
