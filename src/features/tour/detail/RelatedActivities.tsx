import { useEffect, useState } from 'react';

import TourCard from '@/features/home/components/TourCard';
import { convertToTourListData } from '@/features/home/helper';
import { ITourItem } from '@/features/home/interfaces';
import { tourService } from '@/features/home/services/tour.service';

import { useTourDetail } from '../tourDetail.context';

const RelatedActivities = () => {
    const { tourDetail } = useTourDetail();
    const [relatedTours, setRelatedTours] = useState<ITourItem[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            const response = await tourService.getRelatedTours(tourDetail?.id || '');
            const _relatedTours = convertToTourListData(response?.data?.items);
            setRelatedTours(_relatedTours);
        };

        fetchData();
    }, []);
    return (
        <div className="mt-[32px] px-[100px] max-lg:mt-[32px] max-lg:px-4">
            <h5 className="mb-4 text-greyScale-80 text-heading-5-semibold">Related activities:</h5>

            <div className="grid justify-center gap-[24px] max-md:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {relatedTours.map((tour, index) => (
                    <div key={index} className="">
                        <TourCard data={tour} />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default RelatedActivities;
