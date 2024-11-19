import { createContext, ReactNode, useContext } from 'react';

import { IMeta } from '@/common/interfaces';

import { convertToOrderItemData } from './helpers';
import { IOrderItem } from './interface';

export interface IOrderDetailPageData {
    orderDetail?: IOrderItem;
    metaData: IMeta;
}

const OrderDetailPageContext = createContext<IOrderDetailPageData>({
    orderDetail: convertToOrderItemData({}),
    metaData: {},
});

export const useOrderDetail = () => useContext(OrderDetailPageContext);

export const OrderDetailPageProvider: React.FC<{
    children: ReactNode;
    data: IOrderDetailPageData;
}> = ({ children, ...props }) => {
    return (
        <OrderDetailPageContext.Provider
            value={{
                ...props.data,
            }}
        >
            {children}
        </OrderDetailPageContext.Provider>
    );
};
