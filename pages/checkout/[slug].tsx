import { GetStaticPaths, GetStaticProps } from 'next';
import { useRouter } from 'next/router';
import { SSRConfig } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import { Assets } from '@/assets';
import { DEFAULT_REVALIDATE, SupportLanguage } from '@/common/constants';
import { classNames, convertToAppConfigData, convertToImageData } from '@/common/helpers';
import { IMeta } from '@/common/interfaces';
import { appService } from '@/common/services/api.service';
import HeadMeta from '@/components/base/HeadMeta';
import { MainLayout } from '@/components/layout/MainLayout';
import { CheckoutPageProvider, ICheckoutPageData } from '@/features/checkout/checkout.context';
import BackButton from '@/features/checkout/components/BackButton';
import CheckoutForm from '@/features/checkout/components/CheckoutForm';
import ConfirmInformation from '@/features/checkout/components/ConfirmInformation';
// import SpecialGift from '@/features/checkout/components/SpecialGift';
import TourInfo from '@/features/checkout/components/TourInfo';
import { convertToUnavailableDatesData } from '@/features/checkout/helpers';
import { convertToTourData } from '@/features/home/helper';
import { tourService } from '@/features/home/services/tour.service';
import { convertToGiftListData } from '@/features/tour/helpers';

type ICheckoutPageProps = {
    locale: SupportLanguage;
    data: ICheckoutPageData;
} & SSRConfig;

type IParams = {
    slug: string;
};

export const getStaticPaths = (async () => {
    return {
        paths: [],
        fallback: true,
    };
}) satisfies GetStaticPaths<IParams>;

export const getStaticProps: GetStaticProps<ICheckoutPageProps, IParams> = async (props) => {
    const { locale = SupportLanguage.EN, params } = props;

    const [
        ssrConfig,
        tourDetailResponse,
        giftResponse,
        unavailableDatesResponse,
        appConfigResponse,
    ] = await Promise.all([
        serverSideTranslations(
            locale || SupportLanguage.EN,
            ['yup', 'home', 'common', 'form'],
            null,
            [SupportLanguage.EN, SupportLanguage.VI]
        ),
        tourService.getDetailById(params?.slug || ''),
        tourService.getGifts(params?.slug || ''),
        tourService.getUnavailableDates(params?.slug || ''),
        appService.getAppConfig(),
    ]);

    if (!tourDetailResponse?.data) {
        return {
            notFound: true,
        };
    }

    const tourDetail = convertToTourData(tourDetailResponse?.data);
    const giftList = convertToGiftListData(giftResponse?.data?.items);
    const unavailableDates = convertToUnavailableDatesData(unavailableDatesResponse?.data);
    const appConfig = convertToAppConfigData(appConfigResponse?.data);

    const { title, description, keyword, tag } =
        ssrConfig._nextI18Next?.initialI18nStore?.[locale]?.common?.meta || {};

    const metaData: IMeta = {
        img: convertToImageData({
            preview: Assets.metaLogo,
        }),
        title,
        desc: description,
        keyword,
        tag,
    };

    return {
        props: {
            ...ssrConfig,
            locale: locale as SupportLanguage,
            data: {
                tourDetail,
                giftList,
                unavailableDates,
                appConfig,
                metaData,
            },
        },
        revalidate: DEFAULT_REVALIDATE,
    };
};

function TourDetail(props: ICheckoutPageProps) {
    const router = useRouter();

    if (router.isFallback) {
        return null;
    }

    return (
        <CheckoutPageProvider data={props.data}>
            <MainLayout>
                <HeadMeta meta={props.data.metaData} />
                <div className="relative">
                    <BackButton />
                    <div
                        className={classNames(
                            'flex justify-between gap-[24px] max-xl:flex-col',
                            'mt-6 max-xl:mt-2'
                        )}
                    >
                        <div className="w-full flex-1">
                            <TourInfo />
                            <CheckoutForm />
                            {/* TODO: Special gift comment */}
                            {/* <SpecialGift /> */}
                        </div>
                        <div className="sticky top-[80px] h-full w-full max-w-[569px] max-xl:max-w-full max-xl:flex-col">
                            <ConfirmInformation />
                        </div>
                    </div>
                </div>
            </MainLayout>
        </CheckoutPageProvider>
    );
}

export default TourDetail;
