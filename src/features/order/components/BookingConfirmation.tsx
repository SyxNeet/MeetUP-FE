'use client';
import React from 'react';

import { Assets } from '@/assets';
import { Currency } from '@/common/constants';
import { classNames, formatPrice } from '@/common/helpers';
import Image from '@/components/base/Image';
import Card from '@/components/card/card';
import ConfirmationCard from '@/features/checkout/components/ConfirmationCard';
import { ICustomerInfo } from '@/features/checkout/interface';

import { useOrderDetail } from '../order.context';
import Buttons from './Buttons';

const paymentStatus = {
    success: {
        title: 'Payment success',
        content:
            ' "Thank you for booking with us! If you have any questions or need further assistance, feel free to reach out. We look forward to providing you with an unforgettable experience!"',
        bgColor: 'bg-primary-blue-50',
        textColor: 'text-primary-blue-900',
        icon: Assets.confirmCheckIcon,
    },
    fail: {
        title: 'Payment failed :(',
        content:
            'Your payment for the tour booking has failed. Please try again or use a different payment method.',
        bgColor: 'bg-secondary-yellow-100',
        textColor: 'text-secondary-yellow-900',
        icon: Assets.failureIcon,
    },
};

const BookingConfirmation: React.FC = () => {
    const { orderDetail } = useOrderDetail();

    const {
        date = '',
        address = '',
        whatsapp = '',
        name = '',
        email = '',
        messager,
        info,
        line_item = [],
        price,
        pay_redirect,
    } = orderDetail || {};

    const customerInfo: ICustomerInfo = {
        date: date,
        address: address,
        whatsapp: whatsapp,
        name: name,
        email: email,
        messenger: messager,
    };

    const quantityMapping = line_item.reduce((prev, cur) => {
        return {
            ...prev,
            [cur.id]: cur.quality,
        };
    }, {});

    const status = orderDetail?.status === 'success' ? 'success' : 'fail';

    const { title, icon, content, bgColor, textColor } = paymentStatus[status];

    return (
        <div className="">
            <div className={classNames('mb-2 rounded-[12px] px-[40px] py-4', bgColor)}>
                <div
                    className={classNames(
                        'flex items-center justify-center gap-2 text-sub1-semibold',
                        textColor
                    )}
                >
                    <Image src={icon} alt="" />
                    <div>{title}</div>
                </div>
                <div className={classNames('mt-2 text-center text-body1-regular', textColor)}>
                    {content}
                </div>
            </div>

            <Card className="">
                <div>
                    <div className="mb-4 text-greyScale-80 text-heading-5-semibold">
                        Confirm information:
                    </div>

                    <ConfirmationCard
                        tourDetail={info}
                        info={customerInfo}
                        quantity={quantityMapping}
                    />
                    <div className="my-4 h-[1px] w-full bg-greyScale-5 " />

                    <div className="flex items-center justify-between">
                        <div className="text-greyScale-20 text-sub2-semibold">Total:</div>
                        <div className="text-greyScale-80 text-sub1-semibold">
                            {formatPrice(price?.total_convert || 0)}{' '}
                            <span className="font-light leading-[12px] text-greyScale-20">|</span>{' '}
                            {formatPrice(price?.total_convert_vn || 0, Currency.VND)}
                        </div>
                    </div>
                </div>
            </Card>
            <Buttons type={orderDetail?.status} paymentLink={pay_redirect} />
        </div>
    );
};

export default BookingConfirmation;
