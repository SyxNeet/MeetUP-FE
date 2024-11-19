import { AxiosResponse } from 'axios';

import { Currency, HttpStatus, NotificationType, OrderDirection } from './constants';

export interface ICommonListQuery {
    page?: number;
    limit?: number;
    orderBy?: string;
    orderDirection?: OrderDirection;
    keyword?: string;
}

export interface IOption<T = any> {
    value: T;
    label: string;
}

export interface IGetListResponse<T> {
    items: T[];
    totalItems: number;
}

export interface IErrorItem {
    key: string;
    message: string;
    errorCode: HttpStatus;
    order?: number;
}

export interface IBodyResponse<T> extends AxiosResponse {
    success: boolean;
    code: HttpStatus;
    isRequestError?: boolean;
    message: string;
    data: T;
    errors?: IErrorItem[];
    errorMessage?: string;
}

export interface IImage {
    _id: string;
    id: string;
    preview: string;
    url: string;
    type: string;
}

export interface IAppState {
    generalInformation: IGeneralInformation;
    applicationFormOpen: boolean;
}

export interface IVideo {
    id: number;
    name: string;
    size: number;
    url: string;
    alt: string;
    mime: string;
}

export interface IInformation {
    id: number;
    value?: string;
}

export interface IGeneralInformation {
    name?: string;
    address?: string;
    email?: string;
    contactPersonName?: string;
    skype?: string;
    phoneNumber?: string;
    googleMapUrl?: string;
    googleMapEmbedUrl?: string;
    websiteUrl?: string;
}

export interface IMeta {
    title?: string;
    keyword?: string;
    desc?: string;
    img?: IImage;
    tag?: string;
    url?: string;
}
export interface IWeek {
    day: string;
    name: string;
    date: Date;
}
export interface INotification {
    id?: string;
    type?: NotificationType;
    message?: string;
    isAutoClose?: boolean;
    duration?: number;
}
export interface INotificationState {
    notifications: INotification[];
}
export interface IWeatherItem {
    temp: number;
    icon: string;
    type: string;
    day: number;
    min: number;
    max: number;
}

export interface IGift {
    name: string;
    id: string;
    images: IImage[];
    description: string;
    created_at: string;
    price: number;
    updated_at: string;
    symbol: string;
}
export interface IAppConfig {
    in_review: boolean;
    curency: ICurrency[];
    langs: ILanguage[];
}

export interface ICurrency {
    id: string;
    slug: Currency;
    name: string;
    is_default: boolean;
    transfer: number;
    buy: number;
    sell: number;
    icon: string;
    symbol: string;
}

export interface ILanguage {
    id: string;
    slug: string;
    name: string;
    icon: string;
    is_default: boolean;
}
