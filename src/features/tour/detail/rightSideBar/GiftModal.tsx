import Image from 'next/image';
import { useRef, useState } from 'react';

import { Assets } from '@/assets';
import { IGift } from '@/common/interfaces';
import BottomSheet, { BottomSheetHandle } from '@/components/modal/BottomSheet';

import { useTourDetail } from '../../tourDetail.context';
import GiftDetail from './GiftDetail';
import { GiftItem } from './GiftItem';

function GiftModal() {
    const { giftList } = useTourDetail();
    const bottomSheetRef = useRef<BottomSheetHandle>(null);

    const [selectedGift, setSelectedGift] = useState<IGift>();

    if (!giftList?.length) return null;

    const renderListGift = (
        <div>
            <div className="mb-2 text-left text-greyScale-30 text-body2-regular">
                Our customer support team will contact you to send your gift after you place the
                order.
            </div>

            <div className="hide-scroll mt-1 grid max-h-[65vh] grid-cols-2 gap-[12px] overflow-y-auto pb-10 text-black">
                {giftList.map((item) => {
                    return (
                        <div
                            className="flex-center"
                            key={item.id}
                            onClick={() => {
                                setSelectedGift(item);
                            }}
                        >
                            <GiftItem key={item.id} data={item} className="max-w-full" />
                        </div>
                    );
                })}
            </div>
        </div>
    );

    const renderGiftDetail = (
        <div className="flex flex-col">
            <div
                className="max-w-[24px] rounded-full bg-backgroundElevation-30 p-1"
                onClick={() => {
                    setSelectedGift(undefined);
                }}
            >
                <Image src={Assets.arrowLeftIcon} alt="" width={20} height={20} />
            </div>
            <div className="mt-2">{selectedGift && <GiftDetail gift={selectedGift} />}</div>
        </div>
    );

    return (
        <div>
            <div
                className=" flex cursor-pointer items-center gap-2 self-start rounded-[8px] bg-backgroundElevation-30 px-2 py-[6px] md:hidden"
                onClick={() => {
                    bottomSheetRef.current?.open();
                }}
            >
                <div className="text-greyScale-40 text-tag2-medium">Local gifts</div>

                <Image src={Assets.giftIcon} width={20} height={20} alt="" />
            </div>
            <BottomSheet ref={bottomSheetRef} title={'Special gift'} showCloseIcon>
                <div className="h-[70vh]">{!selectedGift ? renderListGift : renderGiftDetail}</div>
            </BottomSheet>
        </div>
    );
}

export default GiftModal;
