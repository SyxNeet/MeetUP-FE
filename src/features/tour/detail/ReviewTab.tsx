import { toNumber } from 'lodash';
import React from 'react';

import { Assets } from '@/assets';
import Rating from '@/common/components/Rating';
import { classNames } from '@/common/helpers';
import Button from '@/components/base/Button/Button';
import Image from '@/components/base/Image';

import { ReviewPlatform } from '../constants';

interface ReviewTabProps {
    reviewPlatform: ReviewPlatform;
    setReviewPlatform: React.Dispatch<React.SetStateAction<ReviewPlatform>>;
    rate?: number;
    reviewCount: number;
    title: string;
    icon: string;
    googleRating: number;
    tripAdvisorRating: number;
}

const formatRating = (rating: number) => (rating ? rating.toFixed(1) : 0);

function ReviewTab({
    reviewPlatform,
    setReviewPlatform,
    rate,
    reviewCount,
    title,
    icon,
    googleRating,
    tripAdvisorRating,
}: ReviewTabProps) {
    return (
        <div className="rounded-[8px] bg-backgroundElevation-10">
            <div className="mt-8 flex gap-2 border-b border-gray-200 px-1">
                <ReviewItem
                    active={reviewPlatform === ReviewPlatform.TRIPADVISOR}
                    onClick={() => {
                        if (tripAdvisorRating) {
                            setReviewPlatform(ReviewPlatform.TRIPADVISOR);
                        }
                    }}
                    icon={Assets.tripadvisorIcon}
                    className=""
                    rate={tripAdvisorRating}
                >
                    Tripadvisor
                </ReviewItem>
                <ReviewItem
                    active={reviewPlatform === ReviewPlatform.GOOGLE}
                    onClick={() => {
                        if (googleRating) {
                            setReviewPlatform(ReviewPlatform.GOOGLE);
                        }
                    }}
                    icon={Assets.googleIcon}
                    rate={googleRating}
                >
                    Google
                </ReviewItem>
            </div>
            <div className="rounded-2 flex px-3 py-2 flex-center-between">
                <div className="">
                    <div className="flex items-center gap-2 ">
                        <Image src={icon} alt="" width={25} height={25} />
                        <h1 className="!text-[20px] font-semibold !leading-[24px] text-black">
                            {title}
                        </h1>
                        <h3 className="text-heading-5-regular mt-1 text-greyScale-40">Rating</h3>
                    </div>
                    <div className="ml-1 flex items-center gap-2">
                        <div className="text-body1-bold">{formatRating(toNumber(rate))}</div>
                        <Rating rating={toNumber(rate)} />
                        <div className="text-greyScale-50 text-body2-regular">
                            {reviewCount} reviews
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

const ReviewItem = ({
    active,
    icon,
    rate,
    ...rest
}: { active: boolean; icon: string; rate: number } & React.ComponentProps<typeof Button>) => {
    return (
        <Button
            {...rest}
            className={classNames(
                '!rounded-none border-x-0 !border-b-[2px] border-t-0 bg-transparent !px-1 py-2 max-md:w-full ',
                active ? 'border-b-black' : 'border-transparent ',
                rest.className
            )}
            leftIcon={
                <Image
                    src={icon}
                    alt=""
                    width={20}
                    height={20}
                    className="min-h-[20px] min-w-[20px]"
                />
            }
            rightIcon={<div className="flex-center text-tag1-semibold">{formatRating(rate)}</div>}
        >
            <div
                className={classNames(
                    'text-tag1-regular transition-all duration-300',
                    active ? 'text-black' : 'text-greyScale-30'
                )}
            >
                {rest.children}
            </div>
        </Button>
    );
};

export default ReviewTab;
