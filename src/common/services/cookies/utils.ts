import { parse, serialize } from 'cookie';

import { ICookiesContext } from './cookies.service';

export type CookieValueTypes = string | boolean | undefined | null;

const isClientSide = (): boolean => typeof window !== 'undefined';

export const processValue = (value: string): CookieValueTypes => {
    if (value === 'true') return true;
    if (value === 'false') return false;
    if (value === 'undefined') return undefined;
    if (value === 'null') return null;
    return value;
};

const stringify = (value: string = '') => {
    try {
        const result = JSON.stringify(value);
        return /^[\{\[]/.test(result) ? result : value;
    } catch (e) {
        return value;
    }
};

const decode = (str: string): string => {
    if (!str) return str;

    return str.replace(/(%[0-9A-Z]{2})+/g, decodeURIComponent);
};

const getCookies = (context?: ICookiesContext): any => {
    let req;
    if (context) req = context.req;
    if (!isClientSide()) {
        if (req && req.cookies) return req.cookies;
        if (req && req.headers && req.headers.cookie) return parse(req.headers.cookie);
        return {};
    }

    const _cookies: any = {};
    const documentCookies = document.cookie ? document.cookie.split('; ') : [];

    documentCookies?.forEach((cookie) => {
        const cookieParts = cookie.split('=');
        const _cookie = cookieParts.slice(1).join('=');
        const name = cookieParts[0];
        _cookies[name] = _cookie;
    });
    return _cookies;
};

export const getCookie = (key: string, context?: ICookiesContext): CookieValueTypes => {
    const _cookies = getCookies(context);
    const value = _cookies[key];
    if (value === undefined) return undefined;
    return processValue(decode(value));
};

export const setCookie = (key: string, data: any, context?: ICookiesContext): void => {
    let _cookieOptions: any;
    let _req;
    let _res;
    if (context) {
        const { req, res, ...options } = context;
        _req = req;
        _res = res;
        _cookieOptions = options;
    }

    const cookieStr = serialize(key, stringify(data), {
        path: '/',
        ..._cookieOptions,
    });
    if (!isClientSide()) {
        if (_res && _req) {
            let currentCookies = _res.getHeader('Set-Cookie');

            if (!Array.isArray(currentCookies)) {
                currentCookies = !currentCookies ? [] : [String(currentCookies)];
            }
            _res.setHeader('Set-Cookie', currentCookies.concat(cookieStr));

            if (_req && _req.cookies) {
                const _cookies = _req.cookies;
                data === '' ? delete _cookies[key] : (_cookies[key] = stringify(data));
            }

            if (_req && _req.headers && _req.headers.cookie) {
                const _cookies = parse(_req.headers.cookie);

                data === '' ? delete _cookies[key] : (_cookies[key] = stringify(data));

                _req.headers.cookie = Object.entries(_cookies).reduce((accumulation, item) => {
                    return accumulation.concat(`${item[0]}=${item[1]};`);
                }, '');
            }
        }
    } else {
        document.cookie = cookieStr;
    }
};
