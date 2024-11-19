import { useMemo } from 'react';

import { ITourItem } from '@/features/home/interfaces';
import { calculateQuantityItemPrice } from '@/features/tour/helpers';
import {
    additionalServiceSelector,
    locationSelector,
    quantitySelector,
    totalQuantitySelector,
} from '@/features/tour/tour.reducer';
import { useAppSelector } from '@/plugins/redux-toolkit/hooks';

const DISCOUNT_DOLLAR_PER_PAX = 5;

export const useTourPrice = (props: { tourDetail?: ITourItem; isDiscount?: boolean }) => {
    const { tourDetail, isDiscount } = props;
    const { prices = [], extra_service = [] } = tourDetail || {};
    const quantity = useAppSelector(quantitySelector);
    const pax = useAppSelector(totalQuantitySelector);
    const additionalService = useAppSelector(additionalServiceSelector);
    const location = useAppSelector(locationSelector);

    const totalPrice = useMemo(() => {
        const quantityPrice = prices.reduce((sum, value) => {
            const quantityNumber = quantity[value.id];
            if (!quantityNumber) return sum;
            const price = calculateQuantityItemPrice(value.children, quantityNumber, value.price);
            return sum + price * quantityNumber;
        }, 0);

        const pickUpPrice = location.price * pax;

        const additionalServiceTotal = extra_service.reduce((sum, value) => {
            if (!additionalService[value.id]) return sum;
            return sum + value.price * additionalService[value.id];
        }, 0);

        const total = quantityPrice + additionalServiceTotal + pickUpPrice;
        return total || 0;
    }, [additionalService, pax, extra_service, location]);

    const discountedPrice = useMemo(() => {
        const priceAfterDiscount = totalPrice - pax * DISCOUNT_DOLLAR_PER_PAX;
        return isDiscount ? priceAfterDiscount : totalPrice;
    }, [totalPrice, pax]);

    return { totalPrice, pax, discountedPrice };
};
