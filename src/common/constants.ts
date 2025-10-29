export enum SupportLanguage {
    VI = 'vi',
    EN = 'en',
}

export const DEFAULT_LANGUAGE = SupportLanguage.EN;
export const DEFAULT_PAGE_LIMIT = 16;
export const DEFAULT_MAX_INPUT_LENGTH = 255;

export enum OrderDirection {
    ASC = 'ASC',
    DESC = 'DESC',
}

export enum DATE_TIME_FORMAT {
    YYYY_MM_DD_HYPHEN = 'YYYY-MM-DD',
    DD_MM_YYYY_DASH = 'DD/MM/YYYY',
}

export enum HttpStatus {
    OK = 200,
    BAD_REQUEST = 400,
    UNAUTHORIZED = 401,
    FORBIDDEN = 403,
    NOT_FOUND = 404,
    CONFLICT = 409,
    UNPROCESSABLE_ENTITY = 422,
    ITEM_NOT_FOUND = 444,
    ITEM_ALREADY_EXIST = 445,
    ITEM_INVALID = 446,
    INTERNAL_SERVER_ERROR = 500,
    SERVICE_UNAVAILABLE = 503,
    NETWORK_ERROR = 502,
}

export enum ButtonSize {
    LARGE = 'large',
    MEDIUM = 'medium',
    SMALL = 'small',
}

export enum ButtonTheme {
    DANGER = 'danger',
    FILL = 'fill',
    OUTLINE = 'outline',
    TEXT = 'text',
}

export const enum PageName {
    HOME = '/',
}

export const DEFAULT_FIRST_PAGE = 1;

export enum TEXT_SIZE {
    LARGE = 'large',
    MEDIUM = 'medium',
    SMALL = 'small',
}

export enum MediaType {
    VIDEO = 'video',
    IMAGE = 'image',
}

export enum DateFormat {
    YYYY_MM_DD_SLASH = 'YYYY/MM/DD',
    DD_MM_YY_DASH = 'DD/MM/YYYY',
}

export enum ScreenSizeWidth {
    WIDE = 2048,
    UWIDE = 3072,
    '3XL' = 1720,
    '2XL' = 1536,
    XL = 1280,
    LG = 1024,
    MD = 768,
    SM = 600,
}

export enum ScreenSize {
    DESKTOP = 'desktop',
    MOBILE = 'mobile',
}

export enum ButtonType {
    PRIMARY = 'primary',
    DEFAULT = 'default',
    SUCCESS = 'success',
    INFO = 'info',
    WARNING = 'warning',
}

export const TEXT_MAX_LENGTH = 255;
export const LONG_TEXT_MAX_LENGTH = 2000;
export const MAX_INTEGER = 2147483647;

export const Regex = {
    PHONE_NUMBER_FORMAT: /^(\d{4})(\d{3})(\d{3,})$/,
    EMAIL: /^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,
};

export enum NotificationType {
    SUCCESS = 'success',
    ALERT = 'alert',
}
export const DEFAULT_NOTIFICATION_DURATION = 2000;

export const KEY_ENTER = 'Enter';

export const LOCALE_PATTERN_REGEX = /^[a-z]{2}-/;

export const MAX_FILE_SIZE = 5000;

export const ContactInfo = {
    ADDRESS: 'No. 134 Trung Kinh Street, Yen Hoa Ward, Cau Giay District, Hanoi',
    LOCATION:
        'https://www.google.com/maps/place/134+P.+Trung+Ki%CC%81nh,+Y%C3%AAn+Ho%C3%A0,+C%E1%BA%A7u+Gi%E1%BA%A5y,+H%C3%A0+N%E1%BB%99i,+Vietnam/@21.0199796,105.7897178,17z/data=!3m1!4b1!4m6!3m5!1s0x3135ab50c0f3eba9:0xac7b937c3c8c91de!8m2!3d21.0199746!4d105.7922927!16s%2Fg%2F11f3sg03nn?entry=ttu&g_ep=EgoyMDI0MDgyMS4wIKXMDSoASAFQAw%3D%3D',
    HOTLINE: '+84 94 811 33 45 (Ms. Hynnee)',
    HOTLINE_2: '+84 90 624 49 14 (Sunny)',
    EMAIL: 'vn.meetup.travel@gmail.com',
    WEBSITE: 'business.meetup.vn',
    WHATSAPP_LINK: 'https://api.whatsapp.com/send?phone=84972664931',
    WHATSAPP_LINK_2: 'https://api.whatsapp.com/send?phone=84906244914',
    EMAIL_LINK: 'mailto:vn.meetup.travel@gmail.com',
    INSTAGRAM: 'https://www.instagram.com/meetup_vietnam',
    TIKTOK: 'https://www.tiktok.com/@meetupvietnam',
    FACEBOOK: 'https://www.facebook.com/meetuptravelvn',
    APPLE: 'https://apps.apple.com/vn/app/meetup-travel/id6503301743',
    GOOGLE_PLAY: 'https://play.google.com/store/apps/details?id=com.meetuptravel&hl=vi&gl=US',
};
export const OurOffices = [
    {
        name: 'Hanoi:',
        address: 'No. 22C, Thanh Cong Street, Ba Dinh District , Hanoi',
        location:
            'https://www.google.com/maps/place/22C+P.+Th%C3%A0nh+C%C3%B4ng,+Th%C3%A0nh+C%C3%B4ng,+Ba+%C4%90%C3%ACnh,+H%C3%A0+N%E1%BB%99i+100000,+Vietnam/@21.0223976,105.8135257,17z/data=!3m1!4b1!4m6!3m5!1s0x3135ab6ff5eabe81:0xbfad7f0666ae37b8!8m2!3d21.0223976!4d105.8161006!16s%2Fg%2F11q2ndwrm0?entry=ttu&g_ep=EgoyMDI0MTAyOS4wIKXMDSoASAFQAw%3D%3D',
    },
    {
        name: 'Danang:',
        address: 'No. 28, Nguyen Duc Trung Street, Thanh Khe District, Danang City',
        location:
            'https://www.google.com/maps/place/28+Nguy%E1%BB%85n+%C4%90%E1%BB%A9c+Trung,+Thanh+Kh%C3%AA+%C4%90%C3%B4ng,+Thanh+Kh%C3%AA,+%C4%90%C3%A0+N%E1%BA%B5ng,+Vietnam/@16.0676787,108.1843914,17z/data=!3m1!4b1!4m6!3m5!1s0x314218fefd05dcdd:0xb79fb38511698a30!8m2!3d16.0676787!4d108.1869663!16s%2Fg%2F11f2cm41z9?entry=ttu&g_ep=EgoyMDI0MTAyOS4wIKXMDSoASAFQAw%3D%3D',
    },
    {
        name: 'Ho Chi Minh city:',
        address: 'No. 290/26, Nam kỳ khởi nghĩa Street, District 3, Ho Chi Minh City',
        location:
            'https://www.google.com/maps/place/290%2F26+%C4%90.+Nam+K%E1%BB%B3+Kh%E1%BB%9Fi+Ngh%C4%A9a,+Ph%C6%B0%E1%BB%9Dng+8,+Qu%E1%BA%ADn+3,+H%E1%BB%93+Ch%C3%AD+Minh,+Vietnam/@10.7904778,106.6818965,17z/data=!3m1!4b1!4m6!3m5!1s0x317528d32fb7f957:0x70510b2fd4d515b1!8m2!3d10.7904778!4d106.6844714!16s%2Fg%2F11j0sstqpd?entry=ttu&g_ep=EgoyMDI0MTAyOS4wIKXMDSoASAFQAw%3D%3D',
    },
];

export const POLICY_TERM_LINK = 'https://meetuptravel.blogspot.com/2024/07/terms.html?m=1';
export const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export enum Currency {
    VND = 'vnd',
    USD = 'usd',
    CNY = 'cny',
    KRW = 'krw',
}

export const DEFAULT_CURRENCY = Currency.USD;
export const BANAHILL_SLUG = 'golden-bridge-ba-na-hills-full-day-tour';
export const HA_GIANG_LOOP_SLUG = '3-days-ha-giang-loop-motorbike-tour';
export const HA_LONG_BAY_CRUISES_SLUG = 'saphire-cruise-2d1n-ha-long-bay-lan-ha-bay';
export const DEFAULT_REVALIDATE = 1;
