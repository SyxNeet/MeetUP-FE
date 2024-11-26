import { compact } from 'lodash';
import Link from 'next/link';
import React, { memo, useMemo } from 'react';

import { Assets } from '@/assets';
import { classNames, formatPrice } from '@/common/helpers';
import { storage, StorageKey } from '@/common/localStorage/localStore.service';
import Image from '@/components/base/Image';
import { weatherIconMapping } from '@/features/tour/constants';

import { generateTourQueryParams } from '../helper';
import { ITourItem } from '../interfaces';
import TourSlider from './TourSlider';

interface CardProps {
    data: ITourItem;
}

const TourCard: React.FC<CardProps> = (props) => {
    const { data } = props;
    const {
        name,
        price,
        weather,
        rate,
        min_client,
        max_client,
        images,
        // gift,
        numberOfDays,
        subtitle,
        slug,
    } = data;

    const extensions = useMemo(() => {
        return compact(
            subtitle.filter((item) => item?.type === 'extension').map((item) => item?.title)
        );
    }, [subtitle]);
    const icon = weatherIconMapping?.[weather.type as keyof typeof weatherIconMapping] ?? '01d';

    return (
        <Link
            href={'/tour/' + slug}
            className="block h-full"
            onClick={() => {
                storage.setItem(StorageKey.TOUR_FILTER, generateTourQueryParams());
                window.history.replaceState([], '', '/');
            }}
        >
            <div
                className={classNames(
                    'group mx-auto transform cursor-pointer rounded-[12px]',
                    'bg-backgroundElevation-30',
                    'transition-all duration-300 hover:bg-backgroundElevation-5',
                    'h-full'
                )}
            >
                <div className="h-full rounded-[12px] transition duration-300 group-hover:shadow-sm">
                    <div className="h-full rounded-[12px] transition duration-300 group-hover:shadow-xs">
                        <div className="relative">
                            <div className="rounded-[12px]">
                                <TourSlider
                                    slides={images}
                                    imageProps={{
                                        width: 332,
                                        height: 332,
                                        alt: '',
                                        className: classNames(
                                            'aspect-square h-full max-h-[332px] max-md:aspect-[343/193] w-full',
                                            'rounded-[12px] object-cover',
                                            'transform transition-transform duration-300',
                                            'group-hover:scale-105 group-hover:overflow-hidden',
                                            'origin-center'
                                        ),
                                        unoptimized: true,
                                    }}
                                    dotContainerClassName={classNames('bottom-[8px]')}
                                    dotClassName={(isActive) => {
                                        return `${
                                            isActive
                                                ? '!h-[4px] !w-4 bg-yellow-400'
                                                : '!h-[4px] !w-[4px] bg-white'
                                        } mx-[2px]`;
                                    }}
                                />
                            </div>
                            <div className="absolute left-[12px] top-[12px] flex space-x-1">
                                <div className="flex items-center gap-[3px] rounded-full bg-white px-2 py-[6px] text-xs font-semibold">
                                    <Image width={12} height={12} src={Assets.starIcon} alt="" />
                                    <span className="text-greyScale-80  text-tag3-medium ">
                                        {rate}
                                    </span>
                                </div>
                                {(weather?.temp && (
                                    <div className="flex items-center gap-[3px] rounded-full bg-white px-2 py-[6px] text-xs font-semibold">
                                        <Image
                                            width={12}
                                            height={12}
                                            src={icon || Assets.weatherIcon}
                                            alt=""
                                            unoptimized={true}
                                        />
                                        <span className="text-greyScale-80 text-tag3-medium">
                                            {weather.temp}°C
                                        </span>
                                    </div>
                                )) || <></>}
                                <div className="flex items-center gap-[3px] rounded-full bg-white px-2 py-[6px] text-xs font-semibold">
                                    <Image width={12} height={12} src={Assets.userIcon} alt="" />
                                    <span className="text-greyScale-80 text-tag3-medium">
                                        {min_client}-{max_client} pax
                                    </span>
                                </div>
                            </div>

                            <div
                                className={classNames(
                                    'absolute bottom-[20px] right-[12px]',
                                    'bg-white',
                                    'rounded-[55px] px-[8px] py-[6px]',
                                    'text-price1-semibold',
                                    'text-primary-blue-600 group-hover:text-greyScale-0',
                                    'transition-all duration-300 group-hover:bg-primary-blue-500'
                                )}
                            >
                                {/* <span className={classNames('text-button2-regular')}>$400 - </span> */}
                                <span>{`${formatPrice(price)} | ${numberOfDays} days`}</span>
                            </div>
                        </div>
                        <div className="px-3 pb-3 pt-2">
                            <h2 className="mb-2 text-greyScale-80 text-button2-semibold">{name}</h2>
                            <div className="flex flex-wrap gap-[6px]">
                                {extensions.map((item) => {
                                    return (
                                        <div
                                            className="rounded-[55px] bg-white px-2 py-[6px] text-greyScale-80 transition-all duration-300 text-tag3-medium group-hover:bg-backgroundElevation-30"
                                            key={item}
                                        >
                                            {item}
                                        </div>
                                    );
                                })}
                            </div>
                            {/* TODO: Special gift comment */}
                            {/* {gift.length > 0 ? (
                                <div
                                    className={classNames(
                                        'rounded-[8px] bg-backgroundElevation-5 group-hover:bg-primary-blue-50',
                                        'mt-[6px] flex flex-center-between',
                                        'px-[2px] py-[2px]',
                                        'transition-all duration-300'
                                    )}
                                >
                                    <div className="flex w-full items-center gap-1 overflow-hidden px-1 py-[2px]">
                                        <Image src={Assets.giftIcon} alt="" />
                                        <div className="text-greyScale-50 text-sub3-semibold">{`Gift: `}</div>
                                        <span className="whitespace-nowrap text-greyScale-50 text-body2-regular ">
                                            {gift[0].name}
                                        </span>
                                    </div>
                                    {(gift.length > 1 && (
                                        <div className="ml-1 flex h-[22px] rounded-[6px] bg-primary-blue-500 px-[4px] pb-[4px] pt-[5px] text-greyScale-0 flex-center text-tag2-medium">
                                            {`+${gift.length - 1}`}
                                        </div>
                                    )) || <></>}
                                </div>
                            ) : (
                                <></>
                            )} */}
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default memo(TourCard);
