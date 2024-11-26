import { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from 'next';
import { useRouter } from 'next/router';
import { SSRConfig } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useEffect } from 'react';

import { DEFAULT_REVALIDATE, SupportLanguage } from '@/common/constants';
import { removeHtmlTagsAndEntities } from '@/common/helpers';
import { IGift, IMeta } from '@/common/interfaces';
import { storage, StorageKey } from '@/common/localStorage/localStore.service';
import HeadMeta from '@/components/base/HeadMeta';
import { MainLayout } from '@/components/layout/MainLayout';
import HomeBanner from '@/features/home/components/Banner';
import DownloadAppMobile from '@/features/home/components/DownloadAppMobile';
import { convertToTourData } from '@/features/home/helper';
import { ITourItem } from '@/features/home/interfaces';
import { tourService } from '@/features/home/services/tour.service';
import ImageGallery from '@/features/tour/detail/ImageGallery';
import IncludeSection from '@/features/tour/detail/IncludeSection';
import MoreInfoSection from '@/features/tour/detail/MoreInfoSection';
import OverViewSection from '@/features/tour/detail/OverViewSection';
import RelatedActivities from '@/features/tour/detail/RelatedActivities';
import ReviewSection from '@/features/tour/detail/ReviewSection';
// import GiftSection from '@/features/tour/detail/rightSideBar/GiftSection';
import PaymentSection from '@/features/tour/detail/rightSideBar/PaymentSection';
import PickUpSection from '@/features/tour/detail/rightSideBar/PickUpSection';
import ServiceSection from '@/features/tour/detail/rightSideBar/ServiceSection';
import ScheduleSection from '@/features/tour/detail/ScheduleSection';
import WeatherSection from '@/features/tour/detail/WeatherSection';
import { convertToGiftListData } from '@/features/tour/helpers';
import { ITourDetailPageData, TourDetailPageProvider } from '@/features/tour/tourDetail.context';

type TourDetailPageProps = {
    locale: SupportLanguage;
    data: ITourDetailPageData;
} & SSRConfig;

type IParams = { slug: string };

export const getStaticPaths = (async () => {
    return {
        paths: [],
        fallback: true,
    };
}) satisfies GetStaticPaths<IParams>;

export const getStaticProps: GetStaticProps<TourDetailPageProps, IParams> = async (props) => {
    const { locale = SupportLanguage.EN, params } = props;
    let tourDetail: ITourItem | undefined = undefined;
    let giftList: IGift[] | undefined = undefined;
    let metaData: IMeta | undefined = undefined;
    let ssrConfig: SSRConfig = {};

    try {
        const [_ssrConfig, tourDetailResponse] = await Promise.all([
            serverSideTranslations(locale || SupportLanguage.EN, ['yup', 'home', 'common'], null, [
                SupportLanguage.EN,
                SupportLanguage.VI,
            ]),
            tourService.getDetailBySlug(params?.slug || ''),
        ]);
        ssrConfig = _ssrConfig;

        if (!tourDetailResponse?.data) {
            return {
                notFound: true,
            };
        }
        tourDetail = convertToTourData(tourDetailResponse?.data);
        const giftsResponse = await tourService.getGifts(tourDetail.id);
        giftList = convertToGiftListData(giftsResponse?.data?.items);

        metaData = {
            title: tourDetail.name,
            desc: removeHtmlTagsAndEntities(tourDetail.description),
            img: tourDetail.images[0],
            keyword: tourDetail.highlight.join(', '),
        };
    } catch (error) {
        console.log(error);
        return {
            notFound: true,
        };
    }

    return {
        props: {
            ...ssrConfig,
            locale: locale as SupportLanguage,
            data: {
                tourDetail,
                giftList,
                metaData,
            },
        },
        revalidate: DEFAULT_REVALIDATE,
    };
};

function TourDetail(props: InferGetStaticPropsType<typeof getStaticProps>) {
    const router = useRouter();

    useEffect(() => {
        const handleBack = (event: PopStateEvent) => {
            event.preventDefault();
            const tourFilter = storage.getItem(StorageKey.TOUR_FILTER) || {};
            const query = { ...tourFilter };
            router.replace({
                pathname: '/',
                query,
            });
        };
        window.addEventListener('popstate', handleBack);

        return () => {
            window.removeEventListener('popstate', handleBack);
        };
    }, [router]);

    if (router.isFallback || !props.data.tourDetail) {
        return null;
    }

    return (
        <TourDetailPageProvider data={props.data}>
            <MainLayout bannerSection={<ImageGallery />} className="!px-0">
                <HeadMeta meta={props.data?.metaData} />
                <div className="relative mt-6 flex justify-between gap-[24px] px-[100px] max-xl:flex-col max-lg:mt-[32px] max-lg:px-0">
                    {/* Main Side Bar */}
                    <div className="flex-1 max-xl:w-full">
                        <div className="max-lg:px-4">
                            <OverViewSection />
                            <ScheduleSection />
                            <IncludeSection />
                        </div>
                        <ReviewSection />
                        <WeatherSection />
                        <MoreInfoSection />
                    </div>
                    {/* Right Side Bar */}
                    <div className="w-[451px] max-xl:w-full max-lg:px-4">
                        <div className="sticky top-[80px]">
                            <PickUpSection />
                            <ServiceSection />
                            <PaymentSection />
                            {/* TODO: Special gift comment */}
                            {/* <GiftSection /> */}
                            {props.data?.tourDetail?.isDiscount ? (
                                <div className="mt-3 max-xl:hidden">
                                    <DownloadAppMobile />
                                </div>
                            ) : null}
                        </div>
                    </div>
                </div>
                <RelatedActivities />
                <div className="hidden px-4 max-xl:block">
                    <HomeBanner />
                </div>
            </MainLayout>
        </TourDetailPageProvider>
    );
}

export default TourDetail;
