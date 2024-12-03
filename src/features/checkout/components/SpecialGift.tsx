import { inRange } from 'lodash';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { Assets } from '@/assets';
import Card from '@/components/card/card';
import GiftModalDeskTop, {
    IGiftModalDesktopRef,
} from '@/features/tour/detail/rightSideBar/GiftModalDesktop';
import {
    giftSelector,
    removeGift,
    setGift,
    totalGiftSelector,
    totalQuantitySelector,
} from '@/features/tour/tour.reducer';
import { useAppDispatch, useAppSelector } from '@/plugins/redux-toolkit/hooks';

import { useCheckoutTour } from '../checkout.context';
import GiftItem from './GiftItem';

function SpecialGift() {
    const { giftList } = useCheckoutTour();
    const totalQuantity = useAppSelector(totalQuantitySelector);
    const total = useAppSelector(totalGiftSelector);
    const gift = useAppSelector(giftSelector);
    const dispatch = useAppDispatch();
    const [isDisableMax, setIsDisableMax] = useState(false);
    const modalRef = useRef<IGiftModalDesktopRef>(null);

    const handleChangeValue = (id: string) => (value: number) => {
        dispatch(setGift({ key: id, value }));
    };

    useEffect(() => {
        if (total === totalQuantity) {
            setIsDisableMax(true);
        } else if (total > totalQuantity) {
            dispatch(removeGift());
        } else {
            setIsDisableMax(false);
        }
    }, [total, totalQuantity]);

    if (!giftList.length) return;

    return (
        <Card className="mt-3">
            <div className="flex flex-center-between">
                <div className="text-greyScale-80 text-heading-5-semibold">Special gift</div>
                <div className="flex gap-[6px] rounded-[6px] bg-secondary-yellow-100 px-[10px] py-[6px] flex-center">
                    <span className="text-greyScale-80 text-sub1-semibold">
                        {totalQuantity} free gifts
                    </span>
                    <Image src={Assets.giftIcon} alt={''} />
                </div>
            </div>
            <div className="mt-1 text-greyScale-30 text-body1-regular">
                The number of gifts will be calculated based on the number of passengers.
            </div>
            <div className="mt-1 text-greyScale-30 text-body1-regular">
                Our customer support team will contact you to send your gift after you place the
                order.
            </div>

            <div className=" my-4 h-[1px] w-full bg-greyScale-5 max-xl:my-2 max-xl:bg-transparent" />

            <div className="grid grid-cols-2 gap-x-[24px] max-xl:grid-cols-1">
                {giftList.map((item, index) => {
                    return (
                        <div key={index}>
                            {/* desktop */}
                            <div className="max-xl:hidden">
                                {!inRange(index, 0, 2) && (
                                    <div className="my-3 h-[1px] w-full bg-greyScale-5" />
                                )}
                            </div>
                            {/* mobile */}
                            <div className="xxl:hidden">
                                {index !== 0 && (
                                    <div className="my-2 h-[1px] w-full bg-greyScale-5" />
                                )}
                            </div>
                            <div
                                className="cursor-pointer"
                                onClick={() => {
                                    modalRef.current?.open(item);
                                }}
                            >
                                <GiftItem
                                    data={item}
                                    counterProps={{
                                        value: gift[item.id],
                                        onValueChange: handleChangeValue(item.id),
                                        isDisableMax,
                                    }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
            {/* <GiftModalDeskTop ref={modalRef} /> */}
        </Card>
    );
}

export default SpecialGift;
