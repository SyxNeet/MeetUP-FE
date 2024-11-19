import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import { SupportLanguage } from '@/common/constants';
import { MainLayout } from '@/components/layout/MainLayout';
import HomeBanner from '@/features/home/components/Banner';
import PlanCardList from '@/features/plan/components/PlanCardList';
import PlanSlider from '@/features/plan/components/PlanSlider';
import TagFilter from '@/features/plan/components/TagFilter';

export async function getServerSideProps({ locale }: any) {
    const [ssrConfig] = await Promise.all([
        serverSideTranslations(locale || SupportLanguage.EN, ['yup', 'home', 'common'], null, [
            SupportLanguage.EN,
            SupportLanguage.VI,
        ]),
    ]);

    return {
        props: {
            ...ssrConfig,
            locale: locale || SupportLanguage.EN,
        }, // will be passed to the page component as props
    };
}

const slides = [
    {
        url: '/assets/images/banner.png',
    },
    {
        url: '/assets/images/banner.png',
    },
    {
        url: '/assets/images/banner.png',
    },
    {
        url: '/assets/images/banner.png',
    },
    {
        url: '/assets/images/banner.png',
    },
];

function PlanPage() {
    return (
        <MainLayout
            bannerSection={<PlanSlider slides={slides} />}
            className="mt-[56px] max-lg:mt-[24px]"
        >
            <TagFilter />
            <PlanCardList />
            <HomeBanner />
        </MainLayout>
    );
}

export default PlanPage;
