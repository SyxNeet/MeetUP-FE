import { ChangeEvent, useEffect, useRef } from 'react';

import { classNames } from '@/common/helpers';

import { useTourDetail } from '../../tourDetail.context';
import { GiftItem } from './GiftItem';
import GiftModalDeskTop, { IGiftModalDesktopRef } from './GiftModalDesktop';
import styles from './GiftSlide.module.scss';

const GiftSlide: React.FC = () => {
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const progressRef = useRef<HTMLDivElement>(null);
    const inputRangeRef = useRef<HTMLInputElement>(null);

    const handleRangeChange = (event: ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(event.target.value, 10);
        const container = scrollContainerRef.current;

        if (container) {
            const scrollWidth = container.scrollWidth;
            const maxScroll = scrollWidth - container.clientWidth;
            const scrollPosition = (value / 100) * maxScroll;
            container.scrollLeft = scrollPosition;
        }
    };

    // Effect to update input range when container is scrolled
    useEffect(() => {
        const container = scrollContainerRef.current;
        const progressBar = progressRef.current;
        const handleScroll = () => {
            if (container && progressBar) {
                const scrollWidth = container.scrollWidth;
                const maxScroll = scrollWidth - container.clientWidth;
                const currentScrollLeft = container.scrollLeft;
                const percentage = (currentScrollLeft / maxScroll) * 100;

                if (inputRangeRef.current) {
                    inputRangeRef.current.value = percentage.toString();
                }

                progressBar.style.width = `${percentage}%`;
            }
        };

        if (container) {
            container.addEventListener('scroll', handleScroll);
        }

        return () => {
            if (container) {
                container.removeEventListener('scroll', handleScroll);
            }
        };
    }, []);

    const { giftList } = useTourDetail();
    const modalRef = useRef<IGiftModalDesktopRef>(null);

    return (
        <div className="">
            <div>
                <div
                    className={classNames(
                        'mt-3 flex w-full gap-[9px] overflow-x-auto bg-white pb-[9px] pr-2',
                        styles['scrollbar-custom']
                    )}
                    ref={scrollContainerRef}
                >
                    {giftList?.map((item) => {
                        return (
                            <div
                                key={item.id}
                                onClick={() => {
                                    modalRef.current?.open(item);
                                }}
                                className="cursor-pointer"
                            >
                                <GiftItem data={item} />
                            </div>
                        );
                    })}
                </div>
            </div>
            {/* <GiftModalDeskTop ref={modalRef} /> */}
            <div className="mt-3 flex flex-center">
                <div className="relative h-[6px] w-[160px] rounded-[13px] bg-greyScale-5">
                    <div
                        className="absolute left-0 top-0 z-0 h-full rounded-[13px] bg-secondary-yellow-500"
                        ref={progressRef}
                    />
                    <input
                        ref={inputRangeRef}
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        className={classNames(
                            'absolute left-0 top-0 z-10 h-[6px] w-[160px]',
                            ' appearance-none bg-transparent',
                            styles['custom-range-slider']
                        )}
                        onChange={handleRangeChange}
                    />
                </div>
            </div>
        </div>
    );
};

export default GiftSlide;
