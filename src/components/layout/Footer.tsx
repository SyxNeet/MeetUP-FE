import Link from 'next/link';
import { useTranslation } from 'next-i18next';
import React from 'react';

import { Assets } from '@/assets';
import {
    BANAHILL_SLUG,
    ContactInfo,
    HA_GIANG_LOOP_SLUG,
    HA_LONG_BAY_CRUISES_SLUG,
    OurOffices,
} from '@/common/constants';
import { classNames } from '@/common/helpers';

import Image from '../base/Image';
type Props = {
    label: string;
    value: React.ReactNode;
    link?: string;
    className?: string;
    valueClassName?: string;
};

const Footer: React.FC = () => {
    const bestChoiceTours = [
        {
            name: 'Banahill',
            slug: BANAHILL_SLUG,
        },
        {
            name: 'Ha Giang Loop',
            slug: HA_GIANG_LOOP_SLUG,
        },
        {
            name: 'Ha Long Bay Cruises',
            slug: HA_LONG_BAY_CRUISES_SLUG,
        },
    ];

    const { t } = useTranslation('common', { keyPrefix: 'layout.footer' });

    return (
        <footer className="bg-backgroundElevation-20 pb-[80px] pt-[60px] text-white max-md:pb-[30px] max-md:pt-[20px]">
            <div
                className={classNames(
                    'px-[100px] max-[1260px]:pr-[100px] max-lg:px-4',
                    'max-xl:pl-4 max-xl:pr-4',
                    'mx-auto w-full max-w-screen-xxl'
                )}
            >
                <div className={classNames('flex gap-[108px]', 'max-xl:flex-col max-xl:gap-6')}>
                    <div className="w-fit">
                        <h3
                            className={classNames(
                                'mb-4 whitespace-nowrap text-greyScale-80 text-heading-5-semibold max-md:mb-2',
                                'max-xl:whitespace-normal'
                            )}
                        >
                            {t('bestMonthTours')}
                        </h3>
                        <ul>
                            {bestChoiceTours?.map?.((item) => {
                                return (
                                    <li key={item.slug}>
                                        <Link
                                            href={`/tour/${item.slug}`}
                                            className="text-greyScale-20 text-sub2-semibold hover:underline"
                                        >
                                            {item.name}
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                    <div>
                        <h3
                            className={classNames(
                                'mb-4 whitespace-nowrap text-greyScale-80 text-heading-5-semibold',
                                'max-xl:whitespace-normal max-md:mb-2'
                            )}
                        >
                            {t('customer')}
                        </h3>
                        <ul className="flex flex-col gap-5">
                            {OurOffices.map((item) => {
                                return (
                                    <li key={item.name}>
                                        <RowItem
                                            label={item.name}
                                            value={item.address}
                                            link={item.location}
                                            className="flex-col !gap-0"
                                        />
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                    <div>
                        <h3
                            className={classNames(
                                'mb-4 whitespace-nowrap text-greyScale-80 text-heading-5-semibold',
                                'max-xl:whitespace-normal max-md:mb-2'
                            )}
                        >
                            {t('contact')}
                        </h3>
                        <ul>
                            <li>
                                <RowItem
                                    label={t('whatsapp')}
                                    value={
                                        <>
                                            <Link
                                                href={ContactInfo.WHATSAPP_LINK}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {ContactInfo.HOTLINE}
                                            </Link>
                                            {/* <br />
                                            <Link
                                                href={ContactInfo.WHATSAPP_LINK_2}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                {ContactInfo.HOTLINE_2}
                                            </Link> */}
                                        </>
                                    }
                                    valueClassName="whitespace-nowrap"
                                />
                            </li>
                            <li className="mt-2">
                                <RowItem
                                    label={t('email')}
                                    value={ContactInfo.EMAIL}
                                    link={ContactInfo.EMAIL_LINK}
                                />
                            </li>
                        </ul>

                        <h3
                            className={classNames(
                                'mb-4 mt-8 whitespace-nowrap text-greyScale-80 text-heading-5-semibold',
                                'max-xl:whitespace-normal max-md:mb-2'
                            )}
                        >
                            {t('connect')}
                        </h3>
                        <div className="flex gap-2">
                            <Link href={ContactInfo.INSTAGRAM} target="_blank">
                                <div className="flex h-8 w-8 rounded-lg bg-greyScale-5 flex-center">
                                    <Image src={Assets.instagramIcon} alt="" />
                                </div>
                            </Link>
                            <Link href={ContactInfo.FACEBOOK} target="_blank">
                                <div className="flex h-8 w-8 rounded-lg bg-greyScale-5 flex-center">
                                    <Image src={Assets.facebookIcon} alt="" />
                                </div>
                            </Link>

                            <Link href={ContactInfo.INSTAGRAM} target="_blank">
                                <div className="flex h-8 w-8 rounded-lg bg-greyScale-5 flex-center">
                                    <Image src={Assets.tiktokIcon} alt="" />
                                </div>
                            </Link>
                        </div>
                    </div>
                    <div>
                        <h3
                            className={classNames(
                                'mb-4 whitespace-nowrap text-greyScale-80 text-heading-5-semibold',
                                'max-xl:whitespace-normal',
                                'max-[1260px]:whitespace-normal',
                                'max-md:mb-2'
                            )}
                        >
                            {t('appDownload')}
                        </h3>
                        <div>
                            <div className="mt-0 flex flex-col items-start gap-3 max-sm:flex-row max-sm:gap-2">
                                <Link
                                    href={ContactInfo.GOOGLE_PLAY}
                                    target="_blank"
                                    className="w-full"
                                >
                                    <Image
                                        src={Assets.googlePlay}
                                        alt="logo"
                                        width={200}
                                        height={60}
                                    />
                                </Link>
                                <Link href={ContactInfo.APPLE} target="_blank" className="w-full">
                                    <Image
                                        src={Assets.appStore}
                                        alt="logo"
                                        width={200}
                                        height={60}
                                    />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const RowItem = ({ label, value, link = '', className = '', valueClassName = '' }: Props) => {
    const Item = (
        <div className={classNames('flex gap-2', className)}>
            <div className="text-greyScale-20 text-sub2-semibold">{`${label}:`}</div>
            <div className={classNames('text-greyScale-40 text-sub2-semibold', valueClassName)}>
                {value}
            </div>
        </div>
    );

    if (link) {
        return (
            <Link href={link} target="_blank" rel="noopener noreferrer">
                {Item}
            </Link>
        );
    }

    return Item;
};

export default Footer;
