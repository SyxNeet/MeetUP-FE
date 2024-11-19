import { toNumber } from 'lodash';
import React, { useEffect, useMemo, useState } from 'react';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';
import { useContainerWidth } from '@/common/hook/useContainerWidth';
import Carousel from '@/components/base/Carousel/Carousel';
import { tourService } from '@/features/home/services/tour.service';

import { ReviewPlatform } from '../constants';
import { convertToGoogleReviewListData, convertToReviewListData } from '../helpers';
import { IReview } from '../interface';
import { useTourDetail } from '../tourDetail.context';
import ReviewCardItem from './ReviewCardItem';
import ReviewTab from './ReviewTab';

function ReviewSection() {
    const { tourDetail } = useTourDetail();
    const { containerRef, maxWidth } = useContainerWidth();
    const [reviewPlatform, setReviewPlatform] = useState<ReviewPlatform>(
        ReviewPlatform.TRIPADVISOR
    );
    const [reviewData, setReviewData] = useState<{
        [ReviewPlatform.TRIPADVISOR]: IReview[];
        [ReviewPlatform.GOOGLE]: IReview[];
    }>({
        [ReviewPlatform.TRIPADVISOR]: [],
        [ReviewPlatform.GOOGLE]: [],
    });

    useEffect(() => {
        const fetchReview = async () => {
            const [reviewResponse, googleReviewResponse] = await Promise.all([
                tourService.getTripAdvisorReviews(tourDetail?.id || ''),
                tourService.getGoogleReviews(tourDetail?.id || ''),
            ]);
            const tripAdvisorReviewList = convertToReviewListData(reviewResponse?.data || []);
            const googleReviewList = convertToGoogleReviewListData(
                googleReviewResponse?.data || []
            );
            if (!tripAdvisorReviewList.length && googleReviewList.length > 0) {
                setReviewPlatform(ReviewPlatform.GOOGLE);
            }

            setReviewData({
                [ReviewPlatform.TRIPADVISOR]: tripAdvisorReviewList,
                [ReviewPlatform.GOOGLE]: googleReviewList,
            });
        };
        fetchReview();
    }, [tourDetail?.id]);

    const ratingPlatformAverage = useMemo(() => {
        const result = {
            [ReviewPlatform.TRIPADVISOR]: 0,
            [ReviewPlatform.GOOGLE]: 0,
        };

        if (reviewData[ReviewPlatform.TRIPADVISOR].length > 0) {
            const tripAdvisorRatingAverage =
                reviewData[ReviewPlatform.TRIPADVISOR].reduce((acc, curr) => acc + curr.rating, 0) /
                reviewData[ReviewPlatform.TRIPADVISOR].length;
            result[ReviewPlatform.TRIPADVISOR] = toNumber(tripAdvisorRatingAverage);
        }

        if (reviewData[ReviewPlatform.GOOGLE].length > 0) {
            const googleRatingAverage =
                reviewData[ReviewPlatform.GOOGLE].reduce((acc, curr) => acc + curr.rating, 0) /
                reviewData[ReviewPlatform.GOOGLE].length;
            result[ReviewPlatform.GOOGLE] = toNumber(googleRatingAverage);
        }
        return result;
    }, [reviewData]);

    return (
        <div className="mt-[32px] text-black max-lg:px-4">
            <h5 className="text-greyScale-80 text-heading-5-semibold">Review:</h5>
            <ReviewTab
                reviewPlatform={reviewPlatform}
                setReviewPlatform={setReviewPlatform}
                rate={ratingPlatformAverage[reviewPlatform]}
                reviewCount={reviewData[reviewPlatform].length}
                icon={
                    reviewPlatform === ReviewPlatform.TRIPADVISOR
                        ? Assets.tripadvisorIcon
                        : Assets.googleIcon
                }
                title={reviewPlatform}
                googleRating={ratingPlatformAverage[ReviewPlatform.GOOGLE]}
                tripAdvisorRating={ratingPlatformAverage[ReviewPlatform.TRIPADVISOR]}
            />

            <div className="mt-4" ref={containerRef}>
                <Carousel
                    slides={reviewData[reviewPlatform]}
                    hideDot
                    slideContainerClassName="backface-hidden flex touch-pan-y touch-pinch-zoom -ml-4"
                    slideClassName={classNames(
                        '!min-w-0 pl-2 lg:pl-4 flex-[0_0_25%] max-xl:flex-[0_0_50%] max-sm:flex-[0_0_100%]'
                    )}
                    className="rounded-[8px]"
                    style={{ maxWidth }}
                    showArrow={reviewData[reviewPlatform].length > 2}
                    buttonSize={30}
                    option={{
                        align: 'start',
                        loop: false,
                        slidesToScroll: 1,
                    }}
                    arrowClassName="!bg-greyScale-30 !text-white"
                >
                    {({ data }) => (
                        <ReviewCardItem
                            data={data}
                            key={data.id}
                            logo={
                                reviewPlatform === ReviewPlatform.TRIPADVISOR
                                    ? Assets.tripadvisorIcon
                                    : Assets.googleIcon
                            }
                        />
                    )}
                </Carousel>
            </div>
        </div>
    );
}

export default ReviewSection;
