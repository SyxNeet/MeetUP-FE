import { capitalize, forEach, map } from 'lodash';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useRef } from 'react';

import { Assets } from '@/assets';
import { Currency, POLICY_TERM_LINK } from '@/common/constants';
import { formatPrice, makeCurrencyMapping, showErrorMessage } from '@/common/helpers';
import { useTourPrice } from '@/common/hook/useTourPrice';
import { storage, StorageKey } from '@/common/localStorage/localStore.service';
import { AppEvent, emitter } from '@/common/utils/event';
import Button from '@/components/base/Button/Button';
import CheckboxController from '@/components/base/form/CheckboxController';
import { Icon } from '@/components/base/icon/icon';
import Loading, { LoadingRef } from '@/components/loading/Loading';
import {
    additionalServiceSelector,
    giftSelector,
    locationSelector,
    quantitySelector,
    totalQuantitySelector,
} from '@/features/tour/tour.reducer';
import { useForm } from '@/plugins/hook-form';
import { useAppSelector } from '@/plugins/redux-toolkit/hooks';

import { useCheckoutTour } from '../checkout.context';
import { orderService } from '../checkout.service';
import { IExtensionBody, ILineItemBody } from '../interface';

function CheckoutPaymentSection() {
    const quantity = useAppSelector(quantitySelector);
    const totalQuantity = useAppSelector(totalQuantitySelector);
    const additionalService = useAppSelector(additionalServiceSelector);
    const location = useAppSelector(locationSelector);
    const gift = useAppSelector(giftSelector);
    const { tourDetail, appConfig } = useCheckoutTour();
    const loadingRef = useRef<LoadingRef>(null);
    const { subtitle } = tourDetail;
    const cancelTour = subtitle.find((item) => item.type === 'accept_cancel');
    const { isDiscount } = tourDetail;

    const { control, getValues, setError } = useForm({
        defaultValues: { check: false },
    });

    const { totalPrice, discountedPrice } = useTourPrice({ tourDetail, isDiscount });

    const totalVndPrice = useMemo(() => {
        const vndPrice = makeCurrencyMapping(appConfig.curency)?.[Currency.VND] || 0;
        return formatPrice(vndPrice * discountedPrice, Currency.VND);
    }, [appConfig.curency, totalPrice]);

    const handlePayment = async () => {
        if (!getValues('check')) {
            setError('check', { message: 'error' });
            return false;
        }
        if (!totalQuantity) {
            showErrorMessage('Select at least one in the quantity section');
            return false;
        }
        emitter.emit(AppEvent.PAYMENT, {
            callback: async (data) => {
                const lineItems: ILineItemBody[] = map(quantity, (value, key) => {
                    return {
                        id: key,
                        quality: value,
                    };
                });
                const extension: IExtensionBody[] = [];
                forEach(additionalService, (value, key) => {
                    extension.push({
                        type: 'service',
                        id: key,
                        quality: value,
                    });
                });
                forEach(gift, (value, key) => {
                    extension.push({
                        type: 'gift',
                        id: key,
                        quality: value,
                    });
                });
                const { date, name, email, whatsapp, messenger, address } = data;
                loadingRef.current?.showLoading();
                const orderResponse = await orderService.createOrder({
                    callback: process.env.NEXT_PUBLIC_PAYMENT_CALLBACK_URL,
                    type_pay: 'onepay',
                    type: 'tour',
                    product_id: tourDetail.id,
                    line_item: lineItems,
                    date: date,
                    extension: extension,
                    pick_up: location.name,
                    name: name,
                    email,
                    address,
                    whatsapp,
                    messager: messenger,
                });

                if (!orderResponse?.success) {
                    showErrorMessage(capitalize(orderResponse?.errorMessage) || '');
                } else {
                    storage.setItem(StorageKey.CUSTOMER_INFO, data);
                    window.location.href = orderResponse?.data?.pay_redirect;
                }
                loadingRef.current?.hideLoading();
            },
        });
    };

    return (
        <div>
            {(cancelTour && (
                <div className="mt-3 flex items-start gap-1 rounded-[16px] bg-primary-green px-[10px] py-[6px]">
                    <Icon url={Assets.cardReceiveIcon.src} size={14} className="text-white" />
                    <div className="text-white text-tag1-semibold">{cancelTour.title}</div>
                </div>
            )) ||
                null}

            <div className="mt-2 text-greyScale-30 text-body1-regular">
                After payment, you and your tour guide will receive each other's emails and WhatsApp
                to plan the trip in detail!
            </div>

            <div className="my-2 text-greyScale-30 text-body1-regular">
                Please read the{' '}
                <Link href={POLICY_TERM_LINK}>
                    <span className="font-semibold text-black underline">Terms and Conditions</span>
                </Link>{' '}
                carefully before making payment
            </div>
            <CheckboxController
                control={control}
                name="check"
                label={'I agreed with terms and conditions'}
            />

            <div className="mb-4 mt-3 flex gap-2">
                <Image src={Assets.pciImage} alt="" />
                <Image src={Assets.masterCardImage} alt="" />
                <Image src={Assets.visaImage} alt="" />
            </div>

            <div className="h-[1px] w-full bg-greyScale-5" />

            {isDiscount ? (
                <div className="mt-4 w-fit rounded-[12px] bg-secondary-yellow-300 px-[10px] py-[6px] text-greyScale-80 text-tag1-semibold max-xl:mt-3">
                    Discount 5$/pax for the first deal
                </div>
            ) : null}

            <div className="mt-3 flex rounded-[6px] bg-primary-blue-500 px-2 py-1 flex-center-between">
                <div>
                    <div className="text-greyScale-0 text-body1-regular">
                        Total{' '}
                        {isDiscount ? (
                            <span className="line-through">{formatPrice(totalPrice)}</span>
                        ) : null}
                    </div>

                    <div className="text-greyScale-0 text-sub1-semibold">
                        {formatPrice(discountedPrice)} <span className="text-body1-regular">|</span>{' '}
                        {totalVndPrice}
                    </div>
                </div>

                <Button
                    className="relative rounded-[4px] bg-backgroundElevation-5 !p-[9px] text-primary-blue-900 text-button1-semibold"
                    onClick={handlePayment}
                >
                    <Loading ref={loadingRef} size={20} className="absolute">
                        {(isLoading) => {
                            return <div className={isLoading ? 'opacity-0' : ''}>Pay now</div>;
                        }}
                    </Loading>
                </Button>
            </div>
        </div>
    );
}

export default CheckoutPaymentSection;
