import Head from 'next/head';
import { useRouter } from 'next/router';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';

import { IMeta } from '@/common/interfaces';

interface IProps {
    meta: IMeta | undefined;
}

export default function HeadMeta({ meta }: IProps) {
    const { t } = useTranslation('common');
    const router = useRouter();
    const url = useMemo(() => {
        const asPath = router?.asPath || '';
        const origin =
            typeof window !== 'undefined' && window.location.origin ? window.location.origin : '';
        return `${origin}${asPath}`;
    }, [router]);

    return (
        <Head>
            <title>{meta?.title || t('meta.title') || ''}</title>
            <meta name="description" content={meta?.desc || t('meta.description') || ''} />
            <meta name="keyword" content={meta?.keyword || t('meta.keyword') || ''} />
            <meta property="og:type" content="website" />
            <meta property="og:title" content={meta?.title || t('meta.title') || ''}></meta>
            <meta property="og:url" content={url} />
            <meta property="og:image" content={meta?.img?.url || ''} />
            <meta property="og:site_name" content={t('meta.title') || ''} />
            <meta property="og:description" content={meta?.desc || t('meta.description') || ''} />
        </Head>
    );
}
