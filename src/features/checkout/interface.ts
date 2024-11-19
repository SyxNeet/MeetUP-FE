export interface ILineItemBody {
    id: string;
    quality: number;
}

export interface IExtensionBody {
    type: string;
    id: string;
    quality: number;
}

export interface IOrderBody {
    type_pay: string;
    type: string;
    product_id: string;
    date: string;
    line_item?: ILineItemBody[]; // Optional chaining for array properties
    extension?: IExtensionBody[]; // Optional chaining for array properties
    pick_up?: string;
    address?: string;
    name?: string;
    email?: string;
    whatsapp?: string;
    messager?: string;
    callback?: string;
}

export interface ICustomerInfo {
    date: string;
    address?: string;
    whatsapp: string;
    name: string;
    email: string;
    messenger?: string;
}
