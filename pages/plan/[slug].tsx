import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import { SupportLanguage } from '@/common/constants';
import { classNames } from '@/common/helpers';
import { MainLayout } from '@/components/layout/MainLayout';
import HomeBanner from '@/features/home/components/Banner';
import DescriptionSection from '@/features/plan/components/detail.tsx/DescriptionSection';
import HighlightSection from '@/features/plan/components/detail.tsx/HighlightSection';
import RightSection from '@/features/plan/components/detail.tsx/RightSection';
import ScheduleSection from '@/features/plan/components/detail.tsx/ScheduleSection';
import SlicesSection from '@/features/plan/components/detail.tsx/SlicesSection';
import ThingToDoSection from '@/features/plan/components/detail.tsx/ThingToDoSection';
import VehicleSection from '@/features/plan/components/detail.tsx/VehicleSection';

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
        },
    };
}

function PlanDetailPage() {
    return (
        <MainLayout
            className="mt-[56px] max-xl:!mt-[8px] max-lg:mt-[24px]"
            bannerSection={<SlicesSection />}
        >
            <div className="relative">
                <div
                    className={classNames(
                        'flex justify-between gap-[24px] max-xl:flex-col',
                        'mt-6 max-xl:mt-[0px]'
                    )}
                >
                    <div className="w-full  max-w-full">
                        <ScheduleSection />
                        <DescriptionSection />
                        <HighlightSection />
                        <ThingToDoSection />
                        <VehicleSection />
                        <DescriptionSection />
                        <HighlightSection />
                        <ThingToDoSection />
                    </div>
                    <div
                        className={classNames(
                            'sticky top-[100px]',
                            'h-full w-full min-w-[451px] max-w-[451px] max-xl:hidden',
                            'max-xl:max-w-full max-xl:flex-col'
                        )}
                    >
                        <RightSection />
                    </div>
                </div>
                <HomeBanner />
            </div>
        </MainLayout>
    );
}

export default PlanDetailPage;
