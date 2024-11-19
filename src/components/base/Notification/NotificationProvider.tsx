import { useEffect } from 'react';

import { NotificationType } from '@/common/constants';
import { createUUID } from '@/common/helpers';
import {
    appendNotification,
    notificationsSelector,
    removeNotification,
} from '@/common/notification.reducer';
import { AppEvent, emitter } from '@/common/utils/event';
import Notification from '@/components/base/Notification/Notification';
import { useAppDispatch, useAppSelector } from '@/plugins/redux-toolkit/hooks';

function NotificationProvider() {
    const notifications = useAppSelector(notificationsSelector);
    const dispatch = useAppDispatch();
    const handleClose = (id: string) => {
        setTimeout(() => {
            dispatch(removeNotification(id));
        }, 500);
    };

    useEffect(() => {
        emitter.on(AppEvent.SHOW_MESSAGE, ({ data }) => {
            dispatch(appendNotification(data));
        });

        return () => {
            emitter.off(AppEvent.SHOW_MESSAGE);
        };
    }, []);
    return (
        <div className="fixed right-2 top-2 z-[1000] flex flex-col-reverse gap-2">
            {notifications?.map((notification) => (
                <Notification
                    key={notification.id}
                    id={notification.id || createUUID()}
                    duration={notification.duration || 1}
                    message={notification.message || ''}
                    isAutoClose={notification.isAutoClose ?? true}
                    type={notification.type || NotificationType.SUCCESS}
                    handleClose={handleClose}
                />
            ))}
        </div>
    );
}

export default NotificationProvider;
