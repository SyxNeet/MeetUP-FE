import React from 'react';

import { classNames } from '@/common/helpers';
import { NoData } from '@/components/base/NoData';
import Loading from '@/components/loading/Loading';

import { useHomePage } from '../context/HomePageContext';
import SeeMoreButton from './SeeMoreButton';
import TourCard from './TourCard';

interface TourSectionProps {}

const TourCardList: React.FC<TourSectionProps> = () => {
    const { tourList, isTourLoading } = useHomePage();

    if (isTourLoading) return <Loading isLoading={true} />;

    if (!tourList.length) return <NoData />;

    return (
        <div className="">
            <div
                className={classNames(
                    'grid justify-center gap-[24px] sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4',
                    'max-md:flex max-md:flex-col max-md:gap-[16px]',
                    'w-full'
                )}
            >
                {tourList.map((tour) => (
                    <div key={tour.id} className="">
                        <TourCard data={tour} />
                    </div>
                ))}
            </div>
            <SeeMoreButton />
        </div>
    );
};

export default TourCardList;
