import { get, map } from 'lodash';

import { convertToGiftData, convertToWeatherItemData } from '@/common/helpers';
import { IGift } from '@/common/interfaces';

import { IChildPrice } from '../home/interfaces';
import { IDailyWeather, IGoogleReview, IReview } from './interface';

export const convertToDailyWeatherData = (data: any): IDailyWeather => {
    const current = convertToWeatherItemData(get(data, 'current', {}));
    const daily = map(get(data, 'daily', []), convertToWeatherItemData);

    return {
        current,
        daily,
    };
};

export const convertToGiftListData = (item: any[]): IGift[] => {
    return map(item, convertToGiftData);
};
export const convertToReviewData = (item: any): IReview => {
    return {
        id: get(item, 'id', 0),
        rating: get(item, 'rating', 0),
        title: get(item, 'title', ''),
        text: get(item, 'text', ''),
        username: get(item, 'username', ''),
        publishedDate: get(item, 'publishedDate', ''),
        locationName: get(item, 'locationName', ''),
        placeType: get(item, 'placeType', ''),
        locationId: get(item, 'locationId', 0),
        createdDate: get(item, 'createdDate', ''),
        language: get(item, 'language', ''),
        submissionDomain: get(item, 'submissionDomain', ''),
        stayDate: get(item, 'stayDate', ''),
        tripType: get(item, 'tripType', ''),
        profileUrl: get(item, 'profileUrl', ''),
        avatarUrl: get(item, 'avatarUrl', ''),
        additionalRatings: get(item, 'additionalRatings', []),
        reviewDetailPageRouteUrl: get(item, 'reviewDetailPageRouteUrl', ''),
    };
};

export const convertToGoogleReviewData = (item: IGoogleReview): IReview => {
    return {
        id: Number(get(item, 'reviewId', '0')),
        rating: get(item, 'stars', 0),
        title: get(item, 'title', ''),
        text: get(item, 'text', ''),
        username: get(item, 'name', ''),
        publishedDate: get(item, 'publishedAtDate', ''),
        locationName: get(item, 'title', ''),
        placeType: get(item, 'categoryName', ''),
        locationId: Number(get(item, 'placeId', '0')),
        createdDate: get(item, 'publishedAtDate', ''),
        language: '', // Not available in IGoogleReview
        submissionDomain: get(item, 'reviewOrigin', ''),
        stayDate: '', // Not available in IGoogleReview
        tripType: '', // Not available in IGoogleReview
        profileUrl: get(item, 'reviewerUrl', ''),
        avatarUrl: get(item, 'reviewerPhotoUrl', ''),
        additionalRatings: [], // Not available in IGoogleReview
        reviewDetailPageRouteUrl: get(item, 'reviewUrl', ''),
    };
};
export const convertToGoogleReviewListData = (data: IGoogleReview[]): IReview[] => {
    return map(data, convertToGoogleReviewData);
};

export const convertToReviewListData = (data: any[]): IReview[] => {
    return map(data, convertToReviewData);
};

export const calculateQuantityItemPrice = (
    children: IChildPrice[],
    quantity: number,
    originPrice: number
) => {
    if (!children.length) return originPrice;

    let _quantity = 1;
    let _price = originPrice;

    for (const child of children) {
        if (_quantity < child.number && quantity >= child.number) {
            _price = child.price;
            _quantity = child.number;
        }
    }

    return _price;
};
