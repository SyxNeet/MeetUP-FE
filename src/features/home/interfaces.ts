import { SupportLanguage } from '@/common/constants';
import {
    ICommonListQuery,
    IGift,
    IImage,
    ILanguage,
    IMeta,
    IWeatherItem,
} from '@/common/interfaces';

export interface ITourItem {
    bookmark: boolean;
    id: string;
    name: string;
    created_at: string;
    updated_at: string;
    max_client: number;
    min_client: number;
    numberOfDays: number;
    numberOfNights: number;
    lang: (SupportLanguage | ILanguage)[];
    location_go: ILocation[];
    destination: IDestination;
    weather: IWeatherItem;
    slug: string;
    images: IImage[];
    shortVideo: IShortVideo[];
    travel_type: ITravelType[];
    cat: ITravelType;
    rate: number;
    countReview: number;
    price: number;
    symbol: string;
    description: string;
    gift: IGift[];
    highlight: string[];
    QandA: IQAndA[];
    infoOther: InfoOther;
    schedules: ISchedule[];
    prices: IPrice[];
    extra_service: IExtraService[];
    video_url: string;
    google_map_url: IGoogleMapUrl;
    trip_advisor_url: string;
    subtitle: ISubtitle[];
    overview: IOverview;
    included: IIncluded[];
    isDiscount: boolean;
    widget_url: string;
}
export interface IExtraService {
    id: string;
    name: string;
    unit: string;
    price: number;
    price_convert: number;
}
export interface IPrice {
    id: string;
    name: string;
    price: number;
    price_convert: number;
    children: IChildPrice[];
    quality: number;
    total: number;
    total_convert: number;
    total_convert_vn: number;
    total_cost: number;
    total_cost_convert: number;
    discount: number;
}
export interface IChildPrice {
    number: number;
    price: number;
    price_convert: number;
}
export interface ISubtitle {
    title: string;
    type: string;
    color?: string;
}

export interface IGoogleMapUrl {
    id: string;
    types: string[];
    formattedAddress: string;
    location: ILocationCoordinate;
    websiteUri: string;
    displayName: { text: string; languageCode: string };
}
export interface ILocationCoordinate {
    latitude: number;
    longitude: number;
}
export interface IOverview {
    pick_up: string[];
    group_size: IGroupSize;
    travel_type: string[];
    lang: ILanguage[];
}
export interface InfoOther {
    what_should_i_bring: string[];
    do_not_bring: string[];
    not_matching: string[];
    knowledge_needs_to_be_equipped: string[];
}
export interface IGroupSize {
    min: number;
    max: number;
}
export interface ISchedule {
    id: string;
    name: string;
    content: string;
    description: string;
    activities: string[];
    time: string;
    food: string[];
    transport: string[];
    images: IImage[];
    accommodation: string[];
}
export interface IIncluded {
    type: string;
    item: string;
}
export interface IAccommodation {
    // Define properties for accommodation if needed
}
export interface IQAndA {
    question: string;
    answer: string;
}
export interface IShortVideo {
    preview: string;
    type: string;
    thumbnail: IImage;
}

export interface ITravelType {
    name: string;
    id: string;
    images?: string;
    is_discount?: string;
}

export interface ILocation {
    lng: number;
    lat: number;
    name: string;
    price: number;
    price_convert: number;
    formatted_address?: string;
}
export interface IDestination {
    name: { text: string; languageCode: SupportLanguage };
}

export interface ISettingFilter {
    name: string;
    key: string;
    symbol: string;
}

export interface ITourSettingFilter {
    duration: ISettingFilter[];
    sort: ISettingFilter[];
    travelType: ITravelType[];
}
export interface IHomePageData {
    tourList: ITourItem[];
    tourSettingFilter: ITourSettingFilter;
    totalTour?: number;
    metaData: IMeta;
}

export interface ITourParams extends ICommonListQuery {
    travel_type?: string;
    duration_symbol?: string;
    duration?: string;
    sort?: string;
}

export interface ITourDetailParams extends ICommonListQuery {
    type?: string;
}
export { SupportLanguage };
