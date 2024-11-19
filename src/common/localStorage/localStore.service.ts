import { ICustomerInfo } from '@/features/checkout/interface';
import { ILocation, ITourParams } from '@/features/home/interfaces';

import { processValue } from '../services/cookies/utils';

export enum StorageKey {
    TOUR_QUANTITY = 'tour_quantity',
    TOUR_ADDITIONAL_SERVICE = 'tour_additional_service',
    TOUR_GIFT = 'tour_gift',
    LOCATION = 'location',
    CUSTOMER_INFO = 'customer_info',
    TOUR_FILTER = 'tour_filter',
}

interface MappingStorageValue {
    [StorageKey.TOUR_QUANTITY]: Record<string, number>;
    [StorageKey.TOUR_ADDITIONAL_SERVICE]: Record<string, number>;
    [StorageKey.TOUR_GIFT]: Record<string, number>;
    [StorageKey.LOCATION]: ILocation;
    [StorageKey.CUSTOMER_INFO]: ICustomerInfo;
    [StorageKey.TOUR_FILTER]: ITourParams;
}

class LocalStorageService {
    setItem<T extends StorageKey>(key: T, value: MappingStorageValue[T]): void {
        if (typeof window !== 'undefined') {
            window.localStorage.setItem(key, JSON.stringify(value));
        }
    }

    getItem<T extends StorageKey>(key: T): MappingStorageValue[T] | null {
        if (typeof window !== 'undefined') {
            const item = window.localStorage.getItem(key);
            const value = item ? JSON.parse(item) : null;
            return processValue(value) as unknown as MappingStorageValue[T];
        }
        return null;
    }

    removeItem(key: StorageKey): void {
        if (typeof window !== 'undefined') {
            window.localStorage.removeItem(key);
        }
    }

    clear(): void {
        if (typeof window !== 'undefined') {
            window.localStorage.clear();
        }
    }
}

export const storage = new LocalStorageService();
