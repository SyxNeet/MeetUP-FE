import Image from 'next/image';
import React from 'react';

import { Assets } from '@/assets';
import { useContainerWidth } from '@/common/hook/useContainerWidth';
import Card from '@/components/card/card';

function TourProvider() {
    const { maxWidth, containerRef } = useContainerWidth();

    return (
        <Card className="mt-3 max-xl:hidden" subClassName="!p-0 flex w-full">
            <Card
                className="w-[225px] text-greyScale-80 text-body1-regular"
                subClassName="!px-3 !py-[25px]"
            >
                Trust by 100+ tours provider & 2000+ hotels
            </Card>
            <div className="flex-1 bg-[#fbfbfb] px-2" ref={containerRef}>
                <div
                    className="scroll-stable flex h-full max-w-0 flex-nowrap items-center gap-2 overflow-x-auto pb-2 "
                    style={{ maxWidth: `${maxWidth}px` }}
                >
                    {Array.from({ length: 4 }).map((_, index) => (
                        <div
                            key={index}
                            className="flex min-h-[48px] min-w-[48px] items-center justify-center overflow-hidden rounded-full"
                        >
                            <Image
                                src={Assets.giftImage}
                                alt=""
                                width={48}
                                height={48}
                                className="rounded-full bg-[#D9D9D9]"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </Card>
    );
}

export default TourProvider;
