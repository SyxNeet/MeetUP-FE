import axios, { AxiosRequestConfig, AxiosRequestHeaders, AxiosResponse } from 'axios';
import { setupCache } from 'axios-cache-interceptor';

import { DEFAULT_CURRENCY, DEFAULT_LANGUAGE, HttpStatus } from '@/common/constants';
import { isJson } from '@/common/helpers';
import { IBodyResponse } from '@/common/interfaces';
import cookieService, { CookiesKey } from '@/common/services/cookies/cookies.service';

const options: AxiosRequestConfig = {
    headers: {
        'Content-Type': 'application/json',
    } as unknown as AxiosRequestHeaders,
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    responseType: 'json',
};

const axiosInstance = process.env.IS_DISABLE_CACHE
    ? axios.create(options)
    : setupCache(axios.create(options));

axiosInstance.interceptors.request.use(async (config: any) => {
    Object.assign(config, {
        headers: {
            'X-Lang':
                cookieService.getCookieClientSide(CookiesKey.CURRENT_LANGUAGE) || DEFAULT_LANGUAGE,
            'Content-Type': 'application/json',
            'x-curency': cookieService.getCookieClientSide(CookiesKey.CURRENCY) || DEFAULT_CURRENCY,
            ...config.headers,
        },
    });
    return config;
});

axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => {
        if (typeof response?.data === 'string') {
            response.data = isJson(response.data) ? JSON.parse(response.data) : null;
        }
        response.data = {
            ...response,
            success: true,
        };
        return response.data;
    },
    async (error) => {
        if (error.code === 'ERR_NETWORK') {
            error.request.data = {
                ...(error?.request?.data || {}),
                success: false,
                isRequestError: true,
                message: error.message,
                code: HttpStatus.NETWORK_ERROR,
            };
            return error.request.data;
        } else if (error.response) {
            if (typeof error?.response?.data === 'string') {
                error.response.data = isJson(error.response.data)
                    ? JSON.parse(error.response.data)
                    : null;
            }
            if (error?.response?.data) {
                error.response.data = {
                    ...((error?.response?.data as object) || {}),
                    success: false,
                };
            }

            return error.response.data as IBodyResponse<unknown>;
        } else if (error.request) {
            error.request.data = {
                ...(error?.request?.data || {}),
                success: false,
                isRequestError: true,
                message: error.message,
            };
            return error.request?.data;
        }
        return {
            ...error,
            config: error?.config as AxiosRequestConfig,
            status: HttpStatus.INTERNAL_SERVER_ERROR,
            statusText: 'System error, please try again later',
            headers: error?.request?.headers || {},
            success: false,
            message: 'System error, please try again later',
            data: null,
            code: HttpStatus.INTERNAL_SERVER_ERROR,
        };
    }
);

export default axiosInstance;
