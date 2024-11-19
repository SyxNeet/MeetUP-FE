import { IWeatherItem } from '@/common/interfaces';

export interface IDailyWeather {
    current: IWeatherItem;
    daily: IWeatherItem[];
}

export interface IGoogleReview {
    searchString: string;
    name: string;
    text: string;
    textTranslated: string;
    publishAt: string;
    publishedAtDate: string;
    likesCount: number;
    reviewId: string;
    reviewUrl: string;
    reviewerId: string;
    reviewerUrl: string;
    reviewerPhotoUrl: string;
    reviewerNumberOfReviews: number;
    isLocalGuide: boolean;
    reviewOrigin: string;
    stars: number;
    rating: number | null;
    responseFromOwnerDate: string;
    responseFromOwnerText: string;
    reviewImageUrls: string[];
    reviewContext: Record<string, unknown>;
    reviewDetailedRating: Record<string, unknown>;
    isAdvertisement: boolean;
    placeId: string;
    location: {
        lat: number;
        lng: number;
    };
    address: string;
    neighborhood: string;
    street: string;
    city: string;
    postalCode: string;
    state: string;
    countryCode: string;
    categoryName: string;
    categories: string[];
    title: string;
    totalScore: number;
    permanentlyClosed: boolean;
    temporarilyClosed: boolean;
    reviewsCount: number;
    url: string;
    price: number | null;
    cid: string;
    fid: string;
    imageUrl: string;
}

export interface IReview {
    id: number;
    rating: number;
    title: string;
    text: string;
    username: string;
    publishedDate: string;
    locationName: string;
    placeType: string;
    locationId: number;
    createdDate: string;
    language: string;
    submissionDomain: string;
    stayDate: string;
    tripType: string;
    profileUrl: string;
    avatarUrl: string;
    additionalRatings: any[];
    reviewDetailPageRouteUrl: string;
}
