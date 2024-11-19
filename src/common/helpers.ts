import axios from 'axios';
import { addDays, getDay, startOfWeek } from 'date-fns';
import { Day } from 'date-fns'; // Import the Day type
import he from 'he';
import { get, map } from 'lodash';
import isPlainObject from 'lodash/isPlainObject';
import mapKeys from 'lodash/mapKeys';
import trim from 'lodash/trim';

import {
    Currency,
    DAY_NAMES,
    DEFAULT_CURRENCY,
    NotificationType,
    Regex,
    ScreenSize,
    ScreenSizeWidth,
} from './constants';
import { IAppConfig, ICurrency, IGift, IImage, ILanguage, IWeatherItem, IWeek } from './interfaces';
import cookieService, { CookiesKey } from './services/cookies/cookies.service';
import { AppEvent, emitter } from './utils/event';

// Define the names of the days of the week
export const downloadFile = async (fileName: string, url: string): Promise<void> => {
    const res = await axios.get(url, {
        responseType: 'arraybuffer',
    });
    const blob = new Blob([res.data], { type: 'text' });
    const link = document.createElement('a');
    link.href = window.URL.createObjectURL(blob);
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    link.remove();
};

export function trimData(body: any): void {
    const trimValue = (item: any) => {
        mapKeys(item, (value, key) => {
            // trim string value
            if (typeof value === 'string') {
                item[key] = trim(value);
            }

            // iterate array
            else if (Array.isArray(value)) {
                value.forEach((subValue, index) => {
                    // trim string value
                    if (typeof subValue === 'string' && !trim(subValue as string)) {
                        value[index] = trim(subValue);
                    } else if (isPlainObject(subValue)) {
                        trimValue(subValue);
                    }
                });
            } else if (isPlainObject(value)) {
                trimValue(value);
            }
        });
    };

    trimValue(body);
}

export const classNames = (...classes: any) => {
    return classes.filter(Boolean).join(' ');
};

export const decodeURIComponents = (data: string | string[] = '') => {
    if (typeof data === 'string') {
        return decodeURIComponent(data);
    } else if (Array.isArray(data)) {
        return data.map((item) => decodeURIComponent(item));
    }
    return data;
};

export function isJson(str: string): boolean {
    try {
        JSON.parse(str);
    } catch (e) {
        return false;
    }
    return true;
}

export function parseErrorMessage(t: any, message: string): string {
    const [tx, data] = message.split('|');
    if (!data) {
        return t(tx);
    }
    const dataParsed = isJson(data) ? JSON.parse(data) : {};
    return t(tx, dataParsed);
}

export function getHeader(title: string) {
    if (title) {
        return {
            __html: title.replace(/(?:\r\n|\r|\n|\\r|\\n)/g, '<br>'),
        };
    }
}

export function getContent(description: string) {
    if (description) {
        return {
            __html: description.replace(/(?:\r\n|\r|\n|\\r|\\n)/g, '<br>'),
        };
    }
}

export function getScreenSize(width: number): ScreenSize {
    if (width <= ScreenSizeWidth.MD) {
        return ScreenSize.MOBILE;
    }
    return ScreenSize.DESKTOP;
}

export function getURLParams(url?: string | string[][] | Record<string, string> | URLSearchParams) {
    return new Proxy(new URLSearchParams(url || window.location.search), {
        get: (searchParams, prop) => searchParams.get(prop as string),
    });
}

export function createUUID(): string {
    let dt = new Date().getTime();
    const uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
        const r = (dt + Math.random() * 16) % 16 | 0;
        dt = Math.floor(dt / 16);
        return (c == 'x' ? r : (r & 0x3) | 0x8).toString(16);
    });
    return uuid;
}

export function formatPhoneNumber(phoneNumber: string): string {
    const match = phoneNumber.match(Regex.PHONE_NUMBER_FORMAT);
    if (match) {
        return ` ${match[1]}.${match[2]}.${match[3]}`;
    }
    return '';
}

export const parseJsonData = (data: string) => {
    if (isJson(data)) {
        return JSON.parse(data);
    }
    return null;
};

/**
 * Generates a list of objects representing the week starting from the given date.
 *
 * @param date - The date from which to start the week.
 * @param startWeekOn - The day the week should start on (0 = Sunday, 1 = Monday, etc.).
 * @returns An array of objects representing each day of the week.
 */
export const generateWeekDays = (date: Date, startWeekOn: Day = 1): Array<IWeek> => {
    // Start of the week based on the provided date and starting day of the week
    const start = startOfWeek(date, { weekStartsOn: startWeekOn });

    // Generate array of objects for the week
    const weekDays = Array.from({ length: 7 }, (_, index) => {
        const currentDate = addDays(start, index);
        return {
            day: (getDay(currentDate) + 1).toString(),
            name: DAY_NAMES[getDay(currentDate)]?.toLowerCase(),
            date: currentDate,
        };
    });

    return weekDays;
};

export function isSameArray<T>(arr1: T[], arr2: T[]): boolean {
    if (arr1?.length !== arr2?.length) {
        return false;
    }

    const countMap1: Record<string, number> = {};
    const countMap2: Record<string, number> = {};

    for (const element of arr1) {
        const key = JSON.stringify(element);
        countMap1[key] = (countMap1[key] || 0) + 1;
    }

    for (const element of arr2) {
        const key = JSON.stringify(element);
        countMap2[key] = (countMap2[key] || 0) + 1;
    }

    for (const key in countMap1) {
        if (countMap1[key] !== countMap2[key]) {
            return false;
        }
    }

    return true;
}

export const convertToImageData = (item: any): IImage => {
    const _id = get(item, '_id', '');
    const id = get(item, 'id', '');
    const preview = get(item, 'preview', '');
    const url = get(item, 'preview', '');
    const type = get(item, 'type', '');
    return {
        _id,
        id,
        preview,
        type,
        url,
    };
};
export const convertToGiftData = (item: any): IGift => {
    const id = get(item, 'id', '');
    const name = get(item, 'name', '');
    const images = map(get(item, 'images', []), convertToImageData);
    const description = get(item, 'description', '');
    const created_at = get(item, 'created_at', '');
    const updated_at = get(item, 'updated_at', '');
    const price = get(item, 'price', 0);
    const symbol = get(item, 'symbol', '');

    return {
        id,
        name,
        images,
        description,
        created_at,
        updated_at,
        price,
        symbol,
    };
};

export const convertToWeatherItemData = (item: any): IWeatherItem => {
    const temp = get(item, 'temp', 0);
    const icon = get(item, 'icon', '');
    const type = get(item, 'type', '');
    const day = get(item, 'day', 0);
    const min = get(item, 'min', 0);
    const max = get(item, 'max', 0);

    return {
        day,
        min,
        max,
        temp,
        icon,
        type,
    };
};

export const convertToSupportLanguageData = (item: any): ILanguage => {
    const name = get(item, 'name', '');
    const slug = get(item, 'slug', '');
    const id = get(item, 'id', '');
    const icon = get(item, 'icon', '');
    const is_default = get(item, 'is_default', false);

    return {
        name,
        slug,
        id,
        icon,
        is_default,
    };
};
export const convertToCurrencyData = (item: any): ICurrency => {
    const id = get(item, 'id', '');
    const slug = get(item, 'slug', DEFAULT_CURRENCY);
    const name = get(item, 'name', '');
    const is_default = get(item, 'is_default', false);
    const transfer = get(item, 'transfer', 0);
    const buy = get(item, 'buy', 0);
    const sell = get(item, 'sell', 0);
    const icon = get(item, 'icon', '');
    const symbol = get(item, 'symbol', '');

    return {
        id,
        slug,
        name,
        is_default,
        transfer,
        buy,
        sell,
        icon,
        symbol,
    };
};
export const convertToAppConfigData = (item: any): IAppConfig => {
    const in_review = get(item, 'in_review', false);
    const curency = map(get(item, 'curency', []), convertToCurrencyData);
    const langs = map(get(item, 'langs', []), convertToSupportLanguageData);

    return {
        in_review,
        curency,
        langs,
    };
};

export const formatUSDPrice = (value: number, maximumFractionDigits: number = 6) => {
    if (isNaN(value)) return '0';
    if (value === 0) return '0';
    return value.toLocaleString('en-us', {
        maximumFractionDigits,
        style: 'currency',
        currency: 'USD',
    });
};

export const formatVietNamPrice = (value: number, maximumFractionDigits: number = 0) => {
    if (isNaN(value)) return '0';
    if (value === 0) return '0';
    return value
        .toLocaleString('vi-VN', {
            style: 'currency',
            currency: 'VND',
            maximumFractionDigits,
        })
        .replace('₫', 'VND');
};

export const formatPrice = (price: number, currency?: Currency) => {
    const _currency =
        currency || cookieService.getCookieClientSide(CookiesKey.CURRENCY) || DEFAULT_CURRENCY;
    switch (_currency) {
        case Currency.USD:
            return formatUSDPrice(price);
        case Currency.VND:
            return formatVietNamPrice(price);
        default: {
            return formatUSDPrice(price);
        }
    }
};

export const makeCurrencyMapping = (currencies: ICurrency[]): Partial<Record<Currency, number>> => {
    const result = currencies.reduce((prev, curr) => {
        return {
            ...prev,
            [curr.slug?.toLocaleLowerCase()]: curr.transfer,
        };
    }, {}) as Partial<Record<Currency, number>>;

    return result;
};

export function getYoutubeId(url: string): string | null {
    const regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);

    return match && match[2].length === 11 ? match[2] : null;
}

export const showErrorMessage = (message: string) => {
    emitter.emit(AppEvent.SHOW_MESSAGE, {
        data: {
            type: NotificationType.ALERT,
            message,
        },
    });
};

export const removeHtmlTagsAndEntities = (str: string): string => {
    const withoutTags = str.replace(/<[^>]*>/g, '');

    return he.decode(withoutTags).replace(/&[^;]+;/g, '');
};

export const splitNumber = (num: number): { integer: number; decimal: number } => {
    const integer = Math.floor(num);
    const decimal = parseFloat((num - integer).toFixed(1));
    return { integer, decimal };
};
