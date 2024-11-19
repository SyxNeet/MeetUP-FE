import { GetStaticPaths, GetStaticProps, InferGetStaticPropsType } from 'next';
import { useRouter } from 'next/router';
import { SSRConfig } from 'next-i18next';
import { serverSideTranslations } from 'next-i18next/serverSideTranslations';

import { Assets } from '@/assets';
import { DEFAULT_REVALIDATE, SupportLanguage } from '@/common/constants';
import { convertToImageData } from '@/common/helpers';
import { IMeta } from '@/common/interfaces';
import HeadMeta from '@/components/base/HeadMeta';
import { MainLayout } from '@/components/layout/MainLayout';
import { orderService } from '@/features/checkout/checkout.service';
import BookingConfirmation from '@/features/order/components/BookingConfirmation';
import { convertToOrderItemData } from '@/features/order/helpers';
import { IOrderItem } from '@/features/order/interface';
import { IOrderDetailPageData, OrderDetailPageProvider } from '@/features/order/order.context';

type IOrderPageProps = {
    locale: SupportLanguage;
    data: IOrderDetailPageData;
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

export const getStaticProps: GetStaticProps<IOrderPageProps, IParams> = async (props) => {
    const { locale = SupportLanguage.EN, params } = props;
    let orderDetail: IOrderItem | undefined = undefined;
    let ssrConfig: SSRConfig = {};
    try {
        const [_ssrConfig, orderDetailResponse] = await Promise.all([
            serverSideTranslations(locale || SupportLanguage.EN, ['yup', 'home', 'common'], null, [
                SupportLanguage.EN,
                SupportLanguage.VI,
            ]),
            orderService.getDetail(params?.slug?.toString() || ''),
        ]);

        ssrConfig = _ssrConfig;

        if (!orderDetailResponse?.data) {
            return {
                notFound: true,
            };
        }
        orderDetail = convertToOrderItemData(orderDetailResponse?.data);
    } catch (error) {
        console.log(error);
    }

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
                orderDetail,
                metaData,
            },
            slug: params?.slug,
        },
        revalidate: DEFAULT_REVALIDATE,
    };
};

function TourDetail(props: InferGetStaticPropsType<typeof getStaticProps>) {
    const router = useRouter();

    if (router.isFallback) {
        return null;
    }
    return (
        <OrderDetailPageProvider data={props.data}>
            <HeadMeta meta={props.data.metaData} />
            <MainLayout>
                <div className="relative mx-auto mb-[10px] mt-[50px] min-h-[400px] w-full max-w-[688px]">
                    <BookingConfirmation />
                </div>
            </MainLayout>
        </OrderDetailPageProvider>
    );
}

export default TourDetail;
