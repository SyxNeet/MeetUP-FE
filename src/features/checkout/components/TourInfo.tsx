import dayjs from 'dayjs';
import { FunctionComponent } from 'react';

import { classNames, formatPrice } from '@/common/helpers';
import Image from '@/components/base/Image';
import Card from '@/components/card/card';

import { useCheckoutTour } from '../checkout.context';

interface TourInfoProps {}

const TourInfo: FunctionComponent<TourInfoProps> = () => {
    const { tourDetail } = useCheckoutTour();
    const { description, created_at, numberOfDays, price, prices } = tourDetail;
    return (
        <Card>
            <div className={classNames('flex items-center gap-2')}>
                <Image
                    src={tourDetail.images?.[0]?.preview || ''}
                    width={80}
                    height={80}
                    alt=""
                    className="aspect-square rounded-[8px] object-contain max-xl:max-h-[64px] max-xl:max-w-[64px]"
                />
                <div className="text-greyScale-80 text-heading-5-semibold">{tourDetail.name}</div>
            </div>

            <div
                className="mt-3 text-greyScale-30 text-body1-regular"
                dangerouslySetInnerHTML={{ __html: description }}
            />
            <div className="mt-1 text-greyScale-30 text-body1-regular">
                {dayjs(created_at).shortDateWithYear()}
            </div>
            {prices.map((item) => {
                return (
                    <div className="mb-2 mt-1 text-greyScale-30 text-body1-regular" key={item.id}>
                        {item.name}
                    </div>
                );
            })}
            <div className="h-[1px] w-full bg-greyScale-5" />

            <div className="mt-2 text-greyScale-80 text-heading-5-semibold">
                {formatPrice(price)}
                {/* <span className="pb-[5px] text-greyScale-30 text-body1-regular">$400</span> */}
                <span className="font-normal">{' |  '}</span>
                {numberOfDays} days
            </div>
        </Card>
    );
};

export default TourInfo;
