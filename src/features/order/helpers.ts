import { get, map } from 'lodash';

import { convertToTourData } from '@/features/home/helper';

import { convertToPriceData } from '../home/helper';
import { convertToTravelType } from './../home/helper';
import { IExtension, IOrderItem, IProviderCode } from './interface';

export const convertToExtensionData = (extensionItem: any): IExtension => {
    return {
        id: get(extensionItem, 'id', ''),
        style: get(extensionItem, 'style', ''),
        price: get(extensionItem, 'price', 0),
        quality: get(extensionItem, 'quality', 0),
        total: get(extensionItem, 'total', 0),
        discount: get(extensionItem, 'discount', 0),
        name: get(extensionItem, 'name', ''),
        price_convert: get(extensionItem, 'price_convert', 0),
        total_convert: get(extensionItem, 'total_convert', 0),
    };
};
const convertToProviderCodeData = (providerCodeItem: any): IProviderCode => {
    return {
        _id: get(providerCodeItem, '_id', ''),
        deleted_at: get(providerCodeItem, 'deleted_at', null),
        created_at: get(providerCodeItem, 'created_at', ''),
        updated_at: get(providerCodeItem, 'updated_at', ''),
        name: get(providerCodeItem, 'name', ''),
        code: get(providerCodeItem, 'code', ''),
        phone: get(providerCodeItem, 'phone', ''),
        whatsapp: get(providerCodeItem, 'whatsapp', ''),
        email: get(providerCodeItem, 'email', ''),
        password: get(providerCodeItem, 'password', ''),
        representative: get(providerCodeItem, 'representative', ''),
        companyName: get(providerCodeItem, 'companyName', ''),
        avatar: get(providerCodeItem, 'avatar', {}),
        hotline: get(providerCodeItem, 'hotline', {}),
        is_verify: get(providerCodeItem, 'is_verify', ''),
        is_active: get(providerCodeItem, 'is_active', ''),
        author: get(providerCodeItem, 'author', ''),
        __v: get(providerCodeItem, '__v', 0),
        id: get(providerCodeItem, 'id', ''),
    };
};

export const convertToOrderItemData = (item: any): IOrderItem => {
    return {
        channel: get(item, 'channel', ''),
        _id: get(item, '_id', ''),
        deleted_at: get(item, 'deleted_at', null),
        created_at: get(item, 'created_at', ''),
        updated_at: get(item, 'updated_at', ''),
        date: get(item, 'date', ''),
        price: convertToPriceData(get(item, 'price', {})),
        pick_up: get(item, 'pick_up', ''),
        address: get(item, 'address', ''),
        name: get(item, 'name', ''),
        email: get(item, 'email', ''),
        whatsapp: get(item, 'whatsapp', ''),
        messager: get(item, 'messager', ''),
        type: get(item, 'type', ''),
        product_id: get(item, 'product_id', ''),
        line_item: map(get(item, 'line_item', []), convertToPriceData),
        extension: map(get(item, 'extension', []), convertToExtensionData),
        type_pay: get(item, 'type_pay', ''),
        customer_id: get(item, 'customer_id', ''),
        status: get(item, 'status', ''),
        code: get(item, 'code', ''),
        total: get(item, 'total', 0),
        pax: get(item, 'pax', 0),
        commission: get(item, 'commission', 0),
        provider_code: convertToProviderCodeData(get(item, 'provider_code', {})),
        vendorId: get(item, 'vendorId', ''),
        __v: get(item, '__v', 0),
        id: get(item, 'id', ''),
        travel_type: convertToTravelType(get(item, 'travel_type', {})),
        info: convertToTourData(get(item, 'info', {})),
        symbol: get(item, 'symbol', ''),
        pay_type: get(item, 'pay_type', ''),
        pay_redirect: get(item, 'pay_redirect', ''),
    };
};
