import { useState } from 'react';

import { classNames, formatPrice } from '@/common/helpers';
import { IGift } from '@/common/interfaces';
import Image from '@/components/base/Image';
import Card from '@/components/card/card';

interface IProps {
    gift: IGift;
    mainImageSize?: number;
    smallImageSize?: number;
    maxHeightName?: number;
    maxHeightContent?: number;
}
function GiftDetail(props: IProps) {
    const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);
    const {
        gift,
        smallImageSize = 77,
        mainImageSize = 254,
        maxHeightContent = 150,
        maxHeightName = 50,
    } = props;

    const { name, images, description, price } = gift;

    return (
        <div className="flex flex-col">
            <div
                className="flex gap-[12px]"
                style={{
                    maxHeight: mainImageSize,
                }}
            >
                <div className="h-full w-full rounded-[8px] flex-center">
                    <Image
                        src={images[selectedImageIndex].url || ''}
                        alt=""
                        width={mainImageSize}
                        height={mainImageSize}
                        className="aspect-square object-contain"
                    />
                </div>
                <div
                    className="flex  flex-col items-center gap-2 overflow-auto pb-2 pr-2"
                    style={{
                        width: smallImageSize + 20,
                    }}
                >
                    {images?.map((item, index) => {
                        return (
                            <div
                                key={index}
                                onClick={() => {
                                    setSelectedImageIndex(index);
                                }}
                                className={classNames(
                                    'bg-backgroundElevation-30',
                                    'rounded-[12px]',
                                    index === selectedImageIndex
                                        ? 'border-[2px] !border-primary-blue-500'
                                        : '!border-greyScale-30] border-[2px]'
                                )}
                            >
                                <Image
                                    src={item.url || ''}
                                    alt=""
                                    width={smallImageSize}
                                    height={smallImageSize}
                                    className="aspect-square rounded-[10px] object-contain"
                                />
                            </div>
                        );
                    })}
                </div>
            </div>

            <Card className="mb-[20px] mt-3">
                <div className="gap-4 flex-center-between">
                    <div
                        className="overflow-auto text-start text-greyScale-80 text-sub1-semibold"
                        style={{ maxHeight: maxHeightName }}
                    >
                        {name}
                    </div>
                    <div className="text-primary-blue-600 text-sub1-semibold">
                        {formatPrice(price)}
                    </div>
                </div>
                <div className="my-[10px] h-[1px] w-full bg-[#D9D9D999]" />
                <div
                    className="overflow-auto pr-[4px] text-start text-greyScale-40 text-body1-regular"
                    style={{ maxHeight: maxHeightContent }}
                >
                    {description}
                </div>
            </Card>
        </div>
    );
}

export default GiftDetail;
