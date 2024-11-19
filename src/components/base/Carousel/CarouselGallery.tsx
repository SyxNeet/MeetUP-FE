import useEmblaCarousel from 'embla-carousel-react';
import React, {
    forwardRef,
    useCallback,
    useEffect,
    useImperativeHandle,
    useRef,
    useState,
} from 'react';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';
import { IImage } from '@/common/interfaces';
import Modal, { IModalRef } from '@/components/modal/Modal';

import Button from '../Button/Button';
import { Icon } from '../icon/icon';
import Image from '../Image';
import { CarouselButton } from './CarouselButton';

type IProps = {
    slides: IImage[];
};

export interface IGalleryHandle {
    open: (index?: number) => void;
}

const CarouselGallery = forwardRef<IGalleryHandle, IProps>((props, ref) => {
    const { slides } = props;
    const [openIndex, setOpenIndex] = useState(0);
    const [selectedIndex, setSelectedIndex] = useState(openIndex);
    const [emblaMainRef, emblaMainApi] = useEmblaCarousel({ loop: true, startIndex: openIndex });

    const modalRef = useRef<IModalRef>(null);
    const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({
        loop: true,
        containScroll: 'keepSnaps',
        dragFree: true,
        startIndex: openIndex,
    });

    const onThumbClick = useCallback(
        (index: number) => {
            if (!emblaMainApi || !emblaThumbsApi) return;
            emblaMainApi.scrollTo(index);
        },
        [emblaMainApi, emblaThumbsApi]
    );

    const onSelect = useCallback(() => {
        if (!emblaMainApi || !emblaThumbsApi) return;
        setSelectedIndex(emblaMainApi.selectedScrollSnap());
        emblaThumbsApi.scrollTo(emblaMainApi.selectedScrollSnap());
    }, [emblaMainApi, emblaThumbsApi, setSelectedIndex]);

    useEffect(() => {
        if (!emblaMainApi) return;
        onSelect();
        emblaMainApi.on('select', onSelect).on('reInit', onSelect);
    }, [emblaMainApi, onSelect]);

    useImperativeHandle(ref, () => ({
        open(_index = 0) {
            setOpenIndex(_index);
            modalRef.current?.open();
        },
    }));

    return (
        <Modal
            ref={modalRef}
            className="!p-0"
            modalClassName="!bg-transparent"
            contentComponent={({ close }) => (
                <div className="h-[100vh] w-screen">
                    <div className="group relative mx-[100px] flex h-full flex-col overflow-hidden rounded-[10px] ">
                        <div className="absolute left-[50%] top-[20px] translate-x-[-50%] rounded-[12px] bg-opacity-50 flex-center">
                            <div className="gap-[3px] rounded-[8px] px-3 py-2 text-greyScale-80 flex-center">
                                <div className="mt-[0.5px] text-white text-tag1-semibold">{`${
                                    selectedIndex + 1
                                }/${slides.length}`}</div>
                            </div>
                        </div>

                        <Button
                            onClick={close}
                            className="my-[10px] h-full max-h-[50px] w-full max-w-[50px] cursor-pointer self-end rounded-full border-white !p-4 hover:text-greyScale-5"
                        >
                            <Icon
                                url={Assets.closeIcon.src}
                                className="aspect-square text-white"
                                size={20}
                            />
                        </Button>
                        <div
                            className="relative flex flex-1 items-center overflow-hidden"
                            ref={emblaMainRef}
                        >
                            <div className="-ml-16 flex touch-pan-y touch-pinch-zoom">
                                {slides.map((item, index) => (
                                    <div
                                        className="translate-z-0 min-w-0 flex-[0_0_100%] transform pl-16"
                                        key={item._id || index}
                                    >
                                        <div className="flex h-full select-none items-center justify-center rounded-[28.8px] text-[64px] font-semibold shadow-[inset_0_0_0_3.2px_var(--detail-medium-contrast)]">
                                            <Image
                                                src={item.preview}
                                                alt=""
                                                width={1000}
                                                height={600}
                                                className="aspect-[300/200] h-full w-auto object-contain flex-center"
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <CarouselButton
                                onClickPrev={() => {
                                    emblaMainApi?.scrollPrev();
                                }}
                                onClickNext={() => {
                                    emblaMainApi?.scrollNext();
                                }}
                                buttonSize={50}
                                alwayShowButton
                            />
                        </div>

                        <div className="my-3">
                            <div className="" ref={emblaThumbsRef}>
                                <div className="-ml-[12.8px] flex">
                                    {slides.map((item, index) => (
                                        <div
                                            className={`min-w-[100px] flex-[0_0_22%] sm:flex-[0_0_15%] ${
                                                index === selectedIndex
                                                    ? 'color-[var(--text-body)] outline-2 outline-primary-blue-800'
                                                    : ''
                                            }`}
                                            key={item.id || index}
                                        >
                                            <Button
                                                onClick={() => onThumbClick(index)}
                                                className={classNames(
                                                    'flex w-full cursor-pointer items-center justify-center !border-2',
                                                    index === selectedIndex
                                                        ? 'border-primary-blue-500'
                                                        : ''
                                                )}
                                            >
                                                <Image
                                                    src={item.preview}
                                                    alt={''}
                                                    width={1000}
                                                    height={600}
                                                    className={classNames(
                                                        index === selectedIndex
                                                            ? 'ring-primary-blue-500'
                                                            : 'ring-transparent',
                                                        'aspect-[150/70] w-full rounded-[8px] ring-4',
                                                        'object-cover'
                                                    )}
                                                />
                                            </Button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        />
    );
});
CarouselGallery.displayName = 'CarouselGallery';
export default CarouselGallery;
