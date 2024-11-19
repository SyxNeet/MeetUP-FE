import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import { SupportLanguage } from '@/common/constants';
import { MainLayout } from '@/components/layout/MainLayout';
import HeadQuarter from '@/features/contact/components/HeadQuarter';
import HelpCenter from '@/features/contact/components/HelpCenter';

export async function getServerSideProps({ locale }: any) {
    const [ssrConfig] = await Promise.all([
        serverSideTranslations(locale || SupportLanguage.EN, ['yup', 'contact', 'common'], null, [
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

function ContactPage() {
    return (
        <MainLayout>
            <div className="px-[119px] max-xl:px-0">
                <HelpCenter />
                <HeadQuarter />
            </div>
        </MainLayout>
    );
}

export default ContactPage;
