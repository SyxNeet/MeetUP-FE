import 'react-datepicker/dist/react-datepicker.css';
import '../styles/globals.css';
import '../styles/date-picker.scss';
import '../styles/common.scss';

import { GoogleTagManager } from '@next/third-parties/google';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import Script from 'next/script';
import { appWithTranslation } from 'next-i18next';
import { ThemeProvider } from 'next-themes';
import NextNProgress from 'nextjs-progressbar';

import NotificationProvider from '@/components/base/Notification/NotificationProvider';
import WithRedux from '@/plugins/redux-toolkit/WithRedux';

function App({ Component, pageProps }: AppProps) {
    const gtmId = process.env.NEXT_PUBLIC_GTM_ID || '';

    return (
        <>
            <Head>
                <link rel="icon" href="/favicon.ico" />
                <meta
                    name="viewport"
                    content="width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover"
                />
            </Head>
            {/* Google tag (gtag.js) */}
            <Script
                src={`https://www.googletagmanager.com/gtag/js?id=${gtmId}`}
                strategy="afterInteractive"
            />
            <Script id="google-analytics" strategy="afterInteractive">
                {`
                    window.dataLayer = window.dataLayer || [];
                    function gtag(){dataLayer.push(arguments);}
                    gtag('js', new Date());
                    gtag('config', '${gtmId}');
                `}
            </Script>
            <ThemeProvider forcedTheme={'light'} attribute="class">
                <GoogleTagManager gtmId={gtmId} />
                <NextNProgress
                    color="#3BBCB7"
                    options={{ easing: 'ease', speed: 500 }}
                    nonce="my-nonce"
                />
                <NotificationProvider />
                <Component {...pageProps} />
            </ThemeProvider>
        </>
    );
}
export default WithRedux(appWithTranslation(App));
