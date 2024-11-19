import { IPrice, ITourItem, ITravelType } from '../home/interfaces';

export interface IExtension {
    id?: string;
    style?: string;
    price?: number;
    quality?: number;
    total?: number;
    discount?: number;
    name?: string;
    price_convert?: number;
    total_convert?: number;
}
export interface IStorage {
    deleted_at: string | null;
    created_at: string | null;
    updated_at: string | null;
    _id: string;
    domain: string;
    type: string;
    id: string;
}

export interface IAvatarInfo {
    ETag: string;
    ServerSideEncryption: string;
    Location: string;
    key: string;
    Key: string;
    Bucket: string;
}

export interface IAvatar {
    _id: string;
    deleted_at: string | null;
    created_at: string;
    updated_at: string;
    storage: IStorage;
    path: string;
    info: IAvatarInfo;
    type: string;
    size: number;
    name: string;
    __v: number;
    id: string;
}

export interface IHotline {
    hotline1: string;
    hotline2: string;
    hotline3: string;
}

export interface IProviderCode {
    _id: string;
    deleted_at: string | null;
    created_at: string;
    updated_at: string;
    name: string;
    code: string;
    phone: string;
    whatsapp: string;
    email: string;
    password: string;
    representative: string;
    companyName: string;
    avatar: IAvatar;
    hotline: IHotline;
    is_verify: string;
    is_active: string;
    author: string;
    __v: number;
    id: string;
}

export interface IDataPay {
    vpc_AcqResponseCode: string;
    vpc_Amount: string;
    vpc_AuthorizeId: string;
    vpc_Card: string;
    vpc_CardExp: string;
    vpc_CardNum: string;
    vpc_CardUid: string;
    vpc_Command: string;
    vpc_MerchTxnRef: string;
    vpc_Merchant: string;
    vpc_Message: string;
    vpc_OrderInfo: string;
    vpc_PayChannel: string;
    vpc_SecureHash: string;
    vpc_TokenExp: string;
    vpc_TokenNum: string;
    vpc_TransactionNo: string;
    vpc_TxnResponseCode: string;
    vpc_Version: string;
}

export interface IOrderItem {
    channel: string;
    _id: string;
    deleted_at: string | null;
    created_at: string;
    updated_at: string;
    date: string;
    price: IPrice;
    pick_up: string;
    address: string;
    name: string;
    email: string;
    whatsapp: string;
    messager: string;
    type: string;
    product_id: string;
    line_item: IPrice[];
    extension: IExtension[];
    type_pay: string;
    customer_id: string;
    status: string;
    code: string;
    total: number;
    pax: number;
    commission: number;
    provider_code: IProviderCode;
    vendorId: string;
    __v: number;
    id: string;
    travel_type: ITravelType;
    info: ITourItem;
    symbol: string;
    pay_type: string;
    pay_redirect: string;
}
