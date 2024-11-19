import Card from '@/components/card/card';
import { quantitySelector } from '@/features/tour/tour.reducer';
import { useAppSelector } from '@/plugins/redux-toolkit/hooks';

import { useCheckoutTour } from '../checkout.context';
import { customerInfoSelector } from '../checkout.reducer';
import CheckoutPaymentSection from './CheckoutPaymentSection';
import ConfirmationCard from './ConfirmationCard';

function ConfirmInformation() {
    return (
        <Card title="Confirm information:" titleClassName="!text-heading-5-semibold">
            <div className="pt-4 max-xl:pt-3">
                <CustomerInfo />
                <CheckoutPaymentSection />
            </div>
        </Card>
    );
}

function CustomerInfo() {
    const info = useAppSelector(customerInfoSelector);
    const { tourDetail } = useCheckoutTour();
    const quantity = useAppSelector(quantitySelector);

    return (
        <div>
            <ConfirmationCard tourDetail={tourDetail} info={info} quantity={quantity} />
        </div>
    );
}

export default ConfirmInformation;
