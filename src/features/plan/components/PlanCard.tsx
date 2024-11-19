import Link from 'next/link';
import React from 'react';

import { classNames } from '@/common/helpers';
import Image from '@/components/base/Image';

import { ratings } from '../constants';
import Rating from './Rating';

interface CardProps {
    data: {
        image: string;
        title: string;
        description: string;
        tags: string[];
        price: string;
    };
}

const PlanCard: React.FC<CardProps> = (props) => {
    const { data } = props;
    const { image, title, price } = data;
    return (
        <Link href={'/plan/' + title}>
            <div
                className={classNames(
                    'group mx-auto transform cursor-pointer rounded-[12px]',
                    'bg-backgroundElevation-20',
                    'transition-all duration-300 hover:bg-backgroundElevation-5'
                )}
            >
                <div className="rounded-[12px] transition duration-300 group-hover:shadow-sm">
                    <div className="overflow-hidden rounded-[12px] transition duration-300 group-hover:shadow-xs">
                        <div className="relative">
                            <div className="overflow-hidden rounded-[12px]">
                                <Image
                                    width={332}
                                    height={332}
                                    className={classNames(
                                        'aspect-[332/187] h-full max-h-[332px] w-full rounded-[12px]',
                                        'origin-center max-md:aspect-[343/193] ',
                                        'object-cover duration-300 group-hover:scale-105'
                                    )}
                                    src={image}
                                    alt={title}
                                />
                            </div>
                            <div
                                className={classNames(
                                    'absolute bottom-[12px] right-[12px]',
                                    'bg-white',
                                    'rounded-[55px] px-[8px] py-[6px]',
                                    'text-price1-semibold',
                                    'text-primary-blue-600',
                                    'transition-all duration-300 '
                                )}
                            >
                                <span
                                    className={classNames('text-greyScale-80 text-price1-semibold')}
                                >
                                    Budget:{' '}
                                </span>
                                <span>{`${price}|7 days`}</span>
                            </div>
                        </div>
                        <div className="px-3 pb-3 pt-2">
                            <h2 className="mb-2 text-greyScale-80 text-button2-semibold">
                                {title}
                            </h2>
                            <div className="flex gap-[6px]">
                                <div className="rounded-[6px] bg-backgroundElevation-5 px-2 py-[6px] text-greyScale-80 transition-all duration-300 text-tag3-medium group-hover:bg-backgroundElevation-30">
                                    English tour guide
                                </div>
                                <div className="rounded-[6px] bg-backgroundElevation-5 px-2 py-[6px] text-greyScale-80 transition-all duration-300 text-tag3-medium group-hover:bg-backgroundElevation-30">
                                    10-20 pax
                                </div>
                            </div>

                            <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2">
                                {ratings.map((item, index) => (
                                    <div
                                        key={item.label}
                                        className={classNames(
                                            index % 2 === 1 ? 'justify-self-end' : ''
                                        )}
                                    >
                                        <Rating rate={item.rate} label={item.label} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default PlanCard;
