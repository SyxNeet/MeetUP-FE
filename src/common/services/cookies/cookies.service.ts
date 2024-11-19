import { IncomingMessage, ServerResponse } from 'http';
import { NextApiRequestCookies } from 'next/dist/server/api-utils';

import { Currency } from '@/common/constants';

import { parseJsonData } from '../../helpers';
import { getCookie, setCookie } from './utils';

export interface ICookiesContext {
    req: IncomingMessage & {
        cookies: NextApiRequestCookies;
    };
    res: ServerResponse;
}

export const enum CookiesKey {
    CURRENT_LANGUAGE = 'NEXT_LOCALE',
    ACCESS_TOKEN = 'ACCESS_TOKEN',
    REFRESH_TOKEN = 'REFRESH_TOKEN',
    USER = 'USER',
    CURRENCY = 'CURENCY',
}
interface MappingCookieValue {
    [CookiesKey.CURRENT_LANGUAGE]: any;
    [CookiesKey.ACCESS_TOKEN]: any;
    [CookiesKey.REFRESH_TOKEN]: any;
    [CookiesKey.USER]: any;
    [CookiesKey.CURRENCY]: Currency;
}

export class CookieService {
    getCookieServerSide(key: CookiesKey, context: ICookiesContext) {
        return parseJsonData((getCookie(key, context) as string) || '');
    }
    setCookieServerSide(key: CookiesKey, value: any, context: ICookiesContext) {
        return setCookie(key, value, context);
    }
    getCookieClientSide<T extends CookiesKey>(key: CookiesKey) {
        return parseJsonData((getCookie(key) as string) || '') as MappingCookieValue[T];
    }
    setCookieClientSide<T extends CookiesKey>(key: T, value: MappingCookieValue[T]) {
        return setCookie(key, value);
    }
}

const cookieService = new CookieService();
export default cookieService;
