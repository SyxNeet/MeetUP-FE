import Autoplay from 'embla-carousel-autoplay';
import { GetStaticProps, InferGetStaticPropsType } from 'next';
import { useRouter } from 'next/router';
import { SSRConfig } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';
import { useEffect } from 'react';

import { Assets } from '@/assets';
import { DEFAULT_REVALIDATE, SupportLanguage } from '@/common/constants';
import { convertToImageData } from '@/common/helpers';
import { IMeta } from '@/common/interfaces';
import HeadMeta from '@/components/base/HeadMeta';
import { MainLayout } from '@/components/layout/MainLayout';
import HomeBanner from '@/features/home/components/Banner';
import FilterSection from '@/features/home/components/FilterSection';
import TourCardList from '@/features/home/components/TourCardList';
import TourSlider from '@/features/home/components/TourSlider';
import { defaultTourParams } from '@/features/home/constants';
import { HomePageProvider } from '@/features/home/context/HomePageContext';
import { convertToTourListData, convertToTourSettingFilterData } from '@/features/home/helper';
import { IHomePageData } from '@/features/home/interfaces';
import { tourService } from '@/features/home/services/tour.service';

const BANNER_SLIDERS = [
    {
        url: '/assets/images/tour-banner-1.png',
    },
    {
        url: '/assets/images/tour-banner-2.png',
    },
    {
        url: '/assets/images/tour-banner-3.png',
    },
    {
        url: '/assets/images/tour-banner-4.png',
    },
    {
        url: '/assets/images/tour-banner-5.png',
    },
];
type HomePageProps = {
    locale: SupportLanguage;
    data: IHomePageData;
} & SSRConfig;

export const getStaticProps: GetStaticProps<HomePageProps> = async (props) => {
    const { locale = SupportLanguage.EN } = props;

    const [ssrConfig, tourListResponse, tourSettingFilterResponse] = await Promise.all([
        serverSideTranslations(locale || SupportLanguage.EN, ['yup', 'home', 'common'], null, [
            SupportLanguage.EN,
            SupportLanguage.VI,
        ]),
        tourService.getList(defaultTourParams),
        tourService.getSettingFilter(),
    ]);

    const tourList = convertToTourListData(tourListResponse?.data?.items);
    const tourSettingFilter = convertToTourSettingFilterData(tourSettingFilterResponse?.data);

    const { title, description, keyword, tag } =
        (locale && ssrConfig._nextI18Next?.initialI18nStore?.[locale]?.common?.meta) || {};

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
                tourList,
                tourSettingFilter,
                totalTour: tourListResponse?.data?.count || 0,
                metaData,
            },
        },
        revalidate: DEFAULT_REVALIDATE,
    };
};

function HomePage(props: InferGetStaticPropsType<typeof getStaticProps>) {
    const router = useRouter();

    useEffect(() => {
        window.history.scrollRestoration = 'manual';
        const handleBack = (event: PopStateEvent) => {
            event.preventDefault();
            router.replace('/');
        };
        window.addEventListener('popstate', handleBack);

        return () => {
            window.removeEventListener('popstate', handleBack);
        };
    }, [router]);

    if (router.isFallback) return null;

    return (
        <HomePageProvider data={props.data}>
            <MainLayout>
                <HeadMeta meta={props.data.metaData} />
                <div className="max-md:hidden">
                    <TourSlider
                        slides={BANNER_SLIDERS}
                        className={'max-h-[420px] bg-center'}
                        pluginType={[Autoplay({ playOnInit: true, delay: 5000 })]}
                    />
                </div>
                <FilterSection />
                <TourCardList />
                <HomeBanner />
            </MainLayout>
        </HomePageProvider>
    );
}

export default HomePage;
