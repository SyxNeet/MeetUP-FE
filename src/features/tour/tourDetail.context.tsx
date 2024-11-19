import { createContext, ReactNode, useContext } from 'react';

import { IGift, IMeta } from '@/common/interfaces';
import { convertToTourData } from '@/features/home/helper';

import { ITourItem } from '../home/interfaces';

export interface ITourDetailPageData {
    tourDetail?: ITourItem;
    giftList?: IGift[];
    metaData?: IMeta;
}

const TourDetailPageContext = createContext<ITourDetailPageData>({
    tourDetail: convertToTourData({}),
    giftList: [],
    metaData: {},
});

export const useTourDetail = () => useContext(TourDetailPageContext);

export const TourDetailPageProvider: React.FC<{
    children: ReactNode;
    data: ITourDetailPageData;
}> = ({ children, ...props }) => {
    return (
        <TourDetailPageContext.Provider
            value={{
                ...props.data,
            }}
        >
            {children}
        </TourDetailPageContext.Provider>
    );
};
