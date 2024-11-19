import { useEffect } from 'react';

import { useAppDispatch } from '@/plugins/redux-toolkit/hooks';

import {
    removeAdditionalService,
    removeGift,
    removeQuantity,
    setLocation,
    setQuantity,
} from '../../tour.reducer';
import { useTourDetail } from '../../tourDetail.context';
import AdditionalService from './AdditionService';
import Quantity from './Quantity';

function ServiceSection() {
    const { tourDetail } = useTourDetail();

    const dispatch = useAppDispatch();

    useEffect(() => {
        dispatch(removeQuantity());
        dispatch(removeAdditionalService());
        dispatch(removeGift());
        if (!!tourDetail?.prices.length) {
            dispatch(
                setQuantity({
                    key: tourDetail.prices[0].id,
                    value: 1,
                })
            );
        }
        if (!!tourDetail?.location_go.length) {
            dispatch(setLocation(tourDetail.location_go[0]));
        }
    }, []);

    return (
        <div>
            {tourDetail?.prices.length ? <Quantity data={tourDetail} /> : null}
            {tourDetail?.extra_service.length ? <AdditionalService data={tourDetail} /> : null}
        </div>
    );
}

export default ServiceSection;
