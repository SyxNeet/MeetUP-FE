import Link from 'next/link';

import { Assets } from '@/assets';
import { classNames, formatPrice, showErrorMessage } from '@/common/helpers';
import { useTourPrice } from '@/common/hook/useTourPrice';
import Image from '@/components/base/Image';
import Card from '@/components/card/card';
import Modal from '@/components/modal/Modal';
import { useAppSelector } from '@/plugins/redux-toolkit/hooks';

import { totalQuantitySelector } from '../../tour.reducer';
import { useTourDetail } from '../../tourDetail.context';
import GiftModal from './GiftModal';

function PaymentSection() {
    const { tourDetail } = useTourDetail();
    const { numberOfDays, isDiscount } = tourDetail || {};
    const totalQuantity = useAppSelector(totalQuantitySelector);
    const { totalPrice, discountedPrice } = useTourPrice({ tourDetail, isDiscount });

    return (
        <div>
            <div className="my-3 text-greyScale-30 text-body2-regular">
                After payment, you and your tour guide will receive each others emails and WhatsApp
                to plan the trip in detail!
            </div>

            <Card className="mt-2">
                <div className="flex flex-col gap-3">
                    <div className="flex gap-2">
                        <Modal
                            contentComponent={() => (
                                <div className="w-full min-w-[342px] max-w-[342px]">
                                    {tourDetail?.prices?.map((item) => {
                                        return (
                                            <div key={item.id} className="mt-1">
                                                <div className="text-greyScale-80 text-body2-semibold">
                                                    {item.name}
                                                </div>
                                                <div
                                                    className={classNames(
                                                        'mt-[2px] flex gap-2 rounded-[8px]',
                                                        'bg-primary-blue-600 px-[12px] py-[10px]',
                                                        item.children?.length
                                                            ? 'justify-between'
                                                            : 'justify-end'
                                                    )}
                                                >
                                                    {item.children?.length ? (
                                                        <div className="text-greyScale-0 text-sub3-semibold">
                                                            Group of 1
                                                        </div>
                                                    ) : null}
                                                    <div className="text-greyScale-0 text-sub3-semibold">
                                                        {`${formatPrice(item.price)}/Person`}
                                                    </div>
                                                </div>
                                                {item.children?.map((child, index) => {
                                                    return (
                                                        <div key={index}>
                                                            <div className="mt-1 flex justify-between gap-2 rounded-[8px] bg-primary-blue-600 px-3 py-2.5">
                                                                <div className="text-greyScale-0 text-sub3-semibold">
                                                                    {`Group of ${child.number}`}
                                                                </div>
                                                                <div className="text-greyScale-0 text-sub3-semibold">
                                                                    {`${formatPrice(
                                                                        child.price
                                                                    )}/Person`}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                            headerProps={{
                                title: 'See price detail',
                            }}
                        >
                            <div className="flex items-center gap-2 self-start rounded-[8px] bg-backgroundElevation-30 px-2 py-[6px]">
                                <div className="text-greyScale-40 text-tag2-medium">
                                    See price detail
                                </div>
                                <Image
                                    src={Assets.questionMarkIcon}
                                    width={20}
                                    height={20}
                                    alt=""
                                />
                            </div>
                        </Modal>
                        {/* <GiftModal /> */}
                    </div>

                    <div className="flex rounded-[6px] bg-primary-blue-500 px-2 py-1 flex-center-between">
                        <div>
                            <div className="text-greyScale-0 text-body1-regular">
                                Total{' '}
                                {isDiscount && (
                                    <span className="line-through">{formatPrice(totalPrice)}</span>
                                )}
                            </div>

                            <div className="text-greyScale-0 text-sub1-semibold">
                                {formatPrice(discountedPrice)} | {numberOfDays} days
                            </div>
                        </div>

                        <Link
                            className="rounded-[4px] bg-backgroundElevation-5 !p-[9px] text-primary-blue-900 text-button1-semibold"
                            href={`/checkout/${tourDetail?.id || ''}`}
                            onClick={(e) => {
                                if (!totalQuantity) {
                                    showErrorMessage('Select at least one in the quantity section');
                                    e.preventDefault();
                                }
                            }}
                        >
                            Confirm
                        </Link>
                    </div>
                </div>
            </Card>
        </div>
    );
}

export default PaymentSection;
