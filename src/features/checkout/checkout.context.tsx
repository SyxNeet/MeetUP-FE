import { createContext, ReactNode, useContext } from 'react';

import { convertToAppConfigData } from '@/common/helpers';
import { IAppConfig, IGift, IMeta } from '@/common/interfaces';
import { convertToTourData } from '@/features/home/helper';

import { ITourItem } from '../home/interfaces';

export interface ICheckoutPageData {
    tourDetail: ITourItem;
    giftList: IGift[];
    unavailableDates: string[];
    appConfig: IAppConfig;
    metaData: IMeta;
}

const CheckoutPageContext = createContext<ICheckoutPageData>({
    tourDetail: convertToTourData({}),
    giftList: [],
    unavailableDates: [],
    appConfig: convertToAppConfigData({}),
    metaData: {},
});

export const useCheckoutTour = () => useContext(CheckoutPageContext);

export const CheckoutPageProvider: React.FC<{
    children: ReactNode;
    data: ICheckoutPageData;
}> = ({ children, ...props }) => {
    return (
        <CheckoutPageContext.Provider
            value={{
                ...props.data,
            }}
        >
            {children}
        </CheckoutPageContext.Provider>
    );
};
