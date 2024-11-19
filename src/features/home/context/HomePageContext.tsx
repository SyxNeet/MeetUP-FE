import {
    createContext,
    Dispatch,
    ReactNode,
    SetStateAction,
    useContext,
    useEffect,
    useState,
} from 'react';

import { defaultTourParams } from '../constants';
import {
    compareTourParams,
    convertToTourListData,
    convertToTourSettingFilterData,
    generateTourQueryParams,
    updateTourParamsUrl,
} from '../helper';
import { IHomePageData, ITourItem, ITourParams } from '../interfaces';
import { tourService } from '../services/tour.service';

const HomePageContext = createContext<
    {
        isTourLoading: boolean;
        action: {
            setTourList: Dispatch<SetStateAction<ITourItem[]>>;
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            getTours: (filters: ITourParams) => Promise<ITourItem[]>;
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            loadTours: (filters: ITourParams) => Promise<void>;
        };
    } & IHomePageData
>({
    tourList: [],
    tourSettingFilter: convertToTourSettingFilterData({}),
    metaData: {},
    isTourLoading: false,
    action: {
        setTourList: () => null,
        getTours: async () => [],
        loadTours: async () => {},
    },
});

export const useHomePage = () => useContext(HomePageContext);

export const HomePageProvider: React.FC<{
    children: ReactNode;
    data: IHomePageData;
}> = ({ children, ...props }) => {
    const [tourList, setTourList] = useState(props.data.tourList);
    const [isTourLoading, setIsTourLoading] = useState(false);
    const [totalTour, setTotalTour] = useState(props.data.totalTour || 0);

    useEffect(() => {
        window.history.scrollRestoration = 'manual';
        const { data } = updateTourParamsUrl({
            page: defaultTourParams.page,
        });
        const { isSame } = compareTourParams(defaultTourParams);

        if (!isSame) {
            loadTours(data);
        }
        const queryString = new URLSearchParams(data as any).toString();
        const newUrl =
            window.location.protocol + '//' + window.location.host + `?${encodeURI(queryString)}`;
        window.history.pushState({ path: newUrl }, '', newUrl);
    }, []);

    const getTours = async (filters: ITourParams) => {
        const params = generateTourQueryParams({ params: filters });
        const tourListResponse = await tourService.getList(params);
        const newTourList = convertToTourListData(tourListResponse?.data?.items);
        setTotalTour(tourListResponse?.data?.count || 0);
        return newTourList;
    };

    const loadTours = async (filters: ITourParams) => {
        setIsTourLoading(true);
        const tourList = await getTours(filters);
        setTourList(() => [...tourList]);
        setIsTourLoading(false);
    };

    return (
        <HomePageContext.Provider
            value={{
                ...props.data,
                totalTour,
                tourList,
                isTourLoading,
                action: {
                    setTourList,
                    getTours,
                    loadTours,
                },
            }}
        >
            {children}
        </HomePageContext.Provider>
    );
};
