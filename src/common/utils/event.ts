import mitt, { Emitter } from 'mitt';

import { ICustomerInfo } from '@/features/checkout/interface';

import { INotification } from '../interfaces';

export enum AppEvent {
    PAYMENT = 'payment',
    SHOW_MESSAGE = 'show_message',
}

type EmitterEvent = {
    [AppEvent.PAYMENT]: { callback: (data: ICustomerInfo) => void };
    [AppEvent.SHOW_MESSAGE]: { data: INotification };
};

export type CustomEmitter = Emitter<EmitterEvent>;

export const emitter: CustomEmitter = mitt<EmitterEvent>();
