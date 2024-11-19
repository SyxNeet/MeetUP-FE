import Card from '@/components/card/card';

import { useTourDetail } from '../../tourDetail.context';
import GiftSlide from './GiftSlide';

function GiftSection() {
    const { giftList } = useTourDetail();
    if (!giftList?.length) return null;

    return (
        <Card className="mt-2 max-xl:hidden" subClassName="!pr-0">
            <div className="text-greyScale-80 text-sub2-semibold">Special gift</div>
            <div className="mt-1 text-greyScale-30 text-body2-regular">
                The number of gifts will be calculated based on the number of passengers.
            </div>
            <div className="mt-1 text-greyScale-30 text-body2-regular">
                Our customer support team will contact you to send your gift after you place the
                order.
            </div>
            <GiftSlide />
        </Card>
    );
}

export default GiftSection;
