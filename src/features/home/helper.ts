import { get, isEqual, map, toNumber } from 'lodash';

import { DEFAULT_LANGUAGE } from '@/common/constants';
import {
    convertToGiftData,
    convertToImageData,
    convertToSupportLanguageData,
    convertToWeatherItemData,
} from '@/common/helpers';

import { defaultTourParams } from './constants';
import {
    IChildPrice,
    IDestination,
    IExtraService,
    IGoogleMapUrl,
    IGroupSize,
    IIncluded,
    ILocation,
    ILocationCoordinate,
    InfoOther,
    IOverview,
    IPrice,
    IQAndA,
    ISchedule,
    ISettingFilter,
    IShortVideo,
    ISubtitle,
    ITourItem,
    ITourParams,
    ITourSettingFilter,
    ITravelType,
    SupportLanguage,
} from './interfaces';

export const convertToTourListData = (data: any[]): ITourItem[] => {
    return map(data, convertToTourData);
};

export const convertToTourData = (item: any): ITourItem => {
    const bookmark = get(item, 'bookmark', false);
    const isDiscount = get(item, 'isDiscount', false);
    const highlight = get(item, 'highlight', []);

    const id = get(item, 'id', '');
    const name = get(item, 'name', '');
    const created_at = get(item, 'created_at', '');
    const updated_at = get(item, 'updated_at', '');
    const symbol = get(item, 'symbol', '');
    const description = get(item, 'description', '');
    const video_url = get(item, 'video_url', '');
    const trip_advisor_url = get(item, 'trip_advisor_url', '');
    const widget_url = get(item, 'widget_url', '');
    const slug = get(item, 'slug', '');

    const max_client = get(item, 'max_client', 0);
    const min_client = get(item, 'min_client', 0);
    const numberOfDays = get(item, 'numberOfDays', 0);
    const numberOfNights = get(item, 'numberOfNights', 0);
    const rate = get(item, 'rate', 0);
    const countReview = get(item, 'countReview', 0);
    const price = get(item, 'price', 0);

    const destination = convertToDestinationData(get(item, 'destination', {}));
    const weather = convertToWeatherItemData(get(item, 'weather', {}));
    const cat = convertToTravelType(get(item, 'cat', {}));
    const overview = convertToOverviewData(get(item, 'overview', {}));
    const infoOther = convertToInfoOtherData(get(item, 'infoOther', {}));
    const google_map_url = convertToGoogleMapUrlData(get(item, 'google_map_url', {}));

    const images = map(get(item, 'images', []), convertToImageData);
    const location_go = map(get(item, 'location_go', []), convertToLocationData);
    const travel_type = map(get(item, 'travel_type', []), convertToTravelType);
    const shortVideo = map(get(item, 'shortVideo', []), convertToShortVideoData);
    const gift = map(get(item, 'gift', []), convertToGiftData);
    const schedules = map(get(item, 'schedules', []), convertToScheduleData);
    const prices = map(get(item, 'prices', []), convertToPriceData);
    const extra_service = map(get(item, 'extra_service', []), convertToExtraServiceData);
    const subtitle = map(get(item, 'subtitle', []), convertToSubtitleData);
    const QandA = map(get(item, 'QandA', []), convertToQAndAData);
    const included = map(get(item, 'included', []), convertToIncludeData);
    const lang = map(get(item, 'lang', [DEFAULT_LANGUAGE]), (item) => {
        if (typeof item === 'string') return item as SupportLanguage;
        return convertToSupportLanguageData(item);
    });

    return {
        bookmark,
        highlight,
        id,
        name,
        created_at,
        updated_at,
        max_client,
        description,
        min_client,
        numberOfDays,
        numberOfNights,
        lang,
        location_go,
        destination,
        weather,
        images,
        shortVideo,
        travel_type,
        cat,
        rate,
        countReview,
        price,
        symbol,
        gift,
        schedules,
        prices,
        extra_service,
        video_url,
        google_map_url,
        trip_advisor_url,
        subtitle,
        overview,
        infoOther,
        QandA,
        isDiscount,
        included,
        widget_url,
        slug,
    };
};
export const convertToTourSettingFilterData = (item: any): ITourSettingFilter => {
    const travelType = map(get(item, 'travelType', []), convertToTravelType);
    const duration = map(get(item, 'duration', []), convertToSettingFilterData);
    const sort = map(get(item, 'sort', []), convertToSettingFilterData);

    return {
        travelType,
        duration,
        sort,
    };
};

export const convertToLocationData = (item: any): ILocation => {
    const name = get(item, 'name', '');
    const lat = get(item, 'lat', 0);
    const lng = get(item, 'lng', 0);
    const price = get(item, 'price', 0);
    const price_convert = get(item, 'price_convert', 0);
    const formatted_address = get(item, 'formatted_address', '');

    return {
        name,
        lat,
        lng,
        price,
        price_convert,
        formatted_address,
    };
};
export const convertToIncludeData = (item: any): IIncluded => {
    const type = get(item, 'type', '');
    const _item = get(item, 'item', '');

    return {
        type,
        item: _item,
    };
};

export const convertToShortVideoData = (item: any): IShortVideo => {
    const preview = get(item, 'preview', '');
    const type = get(item, 'type', '');
    const thumbnail = convertToImageData(get(item, 'thumbnail', {}));

    return {
        preview,
        type,
        thumbnail,
    };
};

export const convertToDestinationData = (item: any): IDestination => {
    const name = get(item, 'name', '');
    const text = get(name, 'text', '');
    const languageCode = get(name, 'languageCode', DEFAULT_LANGUAGE);
    return {
        name: {
            text,
            languageCode,
        },
    };
};

export const convertToTravelType = (item: any): ITravelType => {
    const name = get(item, 'name', '');
    const id = get(item, 'id', '');
    const is_discount = get(item, 'is_discount', false);
    return {
        name,
        id,
        is_discount,
    };
};

export const convertToScheduleData = (item: any): ISchedule => {
    const id = get(item, 'id', '');
    const name = get(item, 'name', '');
    const content = get(item, 'content', '');
    const description = get(item, 'description', '');
    const activities = get(item, 'activities', []);
    const time = get(item, 'time', '');
    const food = get(item, 'food', []);
    const transport = get(item, 'transport', []);
    const images = map(get(item, 'images', []), convertToImageData);
    const accommodation = get(item, 'accommodation', []);

    return {
        id,
        name,
        content,
        description,
        activities,
        time,
        food,
        transport,
        images,
        accommodation,
    };
};

export const convertToSettingFilterData = (item: any): ISettingFilter => {
    const name = get(item, 'name', '');
    const key = get(item, 'key', '');
    const symbol = get(item, 'symbol', '');
    return {
        name,
        key,
        symbol,
    };
};

export const convertToPriceData = (item: any): IPrice => {
    const id = get(item, 'id', '');
    const name = get(item, 'name', '');
    const price = get(item, 'price', 0);
    const price_convert = get(item, 'price_convert', 0);
    const quality = get(item, 'quality', 0);
    const total = get(item, 'total', 0);
    const total_convert = get(item, 'total_convert', 0);
    const total_convert_vn = get(item, 'total_convert_vn', 0);
    const total_cost = get(item, 'total_cost', 0);
    const total_cost_convert = get(item, 'total_cost_convert', 0);
    const discount = get(item, 'discount', 0);
    const children = map(get(item, 'children', []), convertToChildPriceData);

    return {
        id,
        name,
        price,
        price_convert,
        children,
        quality,
        total,
        total_convert,
        total_cost,
        total_cost_convert,
        discount,
        total_convert_vn,
    };
};

export const convertToChildPriceData = (item: any): IChildPrice => {
    const number = get(item, 'number', 0);
    const price = get(item, 'price', 0);
    const price_convert = get(item, 'price_convert', 0);

    return {
        number,
        price,
        price_convert,
    };
};

export const convertToExtraServiceData = (item: any): IExtraService => {
    const id = get(item, 'id', '');
    const name = get(item, 'name', '');
    const unit = get(item, 'unit', '');
    const price = get(item, 'price', 0);
    const price_convert = get(item, 'price_convert', 0);

    return {
        id,
        name,
        unit,
        price,
        price_convert,
    };
};

export const convertToSubtitleData = (item: any): ISubtitle => {
    const title = get(item, 'title', '');
    const type = get(item, 'type', '');
    const color = get(item, 'color', '');

    return {
        title,
        type,
        color,
    };
};

export const convertToOverviewData = (item: any): IOverview => {
    const pick_up = get(item, 'pick_up', []);
    const group_size = convertToGroupSizeData(get(item, 'group_size', {}));
    const travel_type = get(item, 'travel_type', []);
    const lang = map(get(item, 'lang', []), convertToSupportLanguageData);

    return {
        pick_up,
        group_size,
        travel_type,
        lang,
    };
};

export const convertToGroupSizeData = (item: any): IGroupSize => {
    const min = get(item, 'min', 0);
    const max = get(item, 'max', 0);

    return {
        min,
        max,
    };
};

export const convertToQAndAData = (item: any): IQAndA => {
    const question = get(item, 'question', '');
    const answer = get(item, 'answer', '');

    return {
        question,
        answer,
    };
};

export const convertToInfoOtherData = (item: any): InfoOther => {
    const what_should_i_bring = get(item, 'what_should_i_bring', []);
    const do_not_bring = get(item, 'do_not_bring', []);
    const not_matching = get(item, 'not_matching', []);
    const knowledge_needs_to_be_equipped = get(item, 'knowledge_needs_to_be_equipped', []);

    return {
        what_should_i_bring,
        do_not_bring,
        not_matching,
        knowledge_needs_to_be_equipped,
    };
};

export const convertToGoogleMapUrlData = (item: any): IGoogleMapUrl => {
    const id = get(item, 'id', '');
    const types = get(item, 'types', []);
    const formattedAddress = get(item, 'formattedAddress', '');
    const location = convertToLocationCoordinateData(get(item, 'location', {}));
    const websiteUri = get(item, 'websiteUri', '');
    const displayName = get(item, 'displayName', {});

    return {
        id,
        types,
        formattedAddress,
        location,
        websiteUri,
        displayName: {
            text: get(displayName, 'text', ''),
            languageCode: get(displayName, 'languageCode', DEFAULT_LANGUAGE),
        },
    };
};

export const convertToLocationCoordinateData = (item: any): ILocationCoordinate => {
    const latitude = get(item, 'latitude', 0);
    const longitude = get(item, 'longitude', 0);

    return {
        latitude,
        longitude,
    };
};

export const generateTourQueryParams = (option?: {
    url?: string;
    params?: Partial<ITourParams>;
}): ITourParams => {
    const { url, params } = option || {};
    const urlSearchParams = new URLSearchParams(decodeURI(url || window.location.search));
    const queryParams = Object.fromEntries(urlSearchParams.entries());
    const page = params?.page || toNumber(get(queryParams, 'page', defaultTourParams.page));
    const travel_type =
        params?.travel_type || get(queryParams, 'travel_type', defaultTourParams.travel_type);
    const duration = params?.duration || get(queryParams, 'duration', defaultTourParams.duration);
    const sort = params?.sort || get(queryParams, 'sort', defaultTourParams.sort);
    const duration_symbol =
        params?.duration_symbol ||
        get(queryParams, 'duration_symbol', defaultTourParams.duration_symbol);
    const keyword =
        params?.keyword !== undefined
            ? params?.keyword
            : get(queryParams, 'keyword', defaultTourParams.keyword);

    return {
        page,
        travel_type,
        duration,
        duration_symbol,
        sort,
        keyword,
    };
};

export const compareTourParams = (overrides?: Partial<ITourParams>) => {
    const originalQuery = generateTourQueryParams({
        url: window.location.search,
    });
    const updatedQuery = generateTourQueryParams({
        url: window.location.search,
        params: overrides,
    });
    const isSame = isEqual(originalQuery, updatedQuery);

    return {
        isSame,
        newData: updatedQuery,
    };
};

export const updateTourParamsUrl = (overrides?: Partial<ITourParams>) => {
    const { isSame, newData } = compareTourParams(overrides);
    if (!isSame) {
        const queryString = new URLSearchParams(newData as any).toString();
        const newUrl =
            window.location.protocol + '//' + window.location.host + `?${encodeURI(queryString)}`;
        window.history.replaceState({ path: newUrl }, '', newUrl);
    }

    return {
        isUpdated: !isSame,
        data: newData,
    };
};
