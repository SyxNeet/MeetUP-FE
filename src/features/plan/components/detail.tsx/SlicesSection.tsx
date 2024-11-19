import useEmblaCarousel from 'embla-carousel-react';
import React, { useCallback, useRef, useState } from 'react';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';
import Carousel, { ICarouselHandle } from '@/components/base/Carousel/Carousel';
import { Icon } from '@/components/base/icon/icon';
import Image from '@/components/base/Image';
import { planBannerImage, tourImage } from '@/features/home/constants';

const images = [
    {
        id: '1',
        url: planBannerImage,
    },
    {
        id: '2',
        url: planBannerImage,
    },
    {
        id: '3',
        url: tourImage,
    },
    {
        id: '4',
        url: planBannerImage,
    },
    {
        id: '5',
        url: planBannerImage,
    },
    {
        id: '6',
        url: planBannerImage,
    },
    {
        id: '7',
        url: planBannerImage,
    },
    {
        id: '8',
        url: planBannerImage,
    },
    {
        id: '9',
        url: planBannerImage,
    },
];

function SlicesSection() {
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });
    const [selectedIndex, setSelectedIndex] = useState(0);

    const scrollTo = useCallback(
        (index: number) => emblaApi && emblaApi.scrollTo(index),
        [emblaApi]
    );

    const onSelect = useCallback(() => {
        if (!emblaApi) return;
        setSelectedIndex(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    React.useEffect(() => {
        if (!emblaApi) return;
        emblaApi.on('select', onSelect);
        onSelect();
    }, [emblaApi, onSelect]);

    const mobileCarouselRef = useRef<ICarouselHandle>(null);

    return (
        <div>
            <div className="overflow-hidden max-lg:hidden">
                <div className="w-full overflow-hidden" ref={emblaRef}>
                    <div className="flex gap-2">
                        {images.map((item, index) => {
                            return (
                                <div key={index} className="flex min-w-full ">
                                    {Array.from({ length: 3 }).map((_, index) => (
                                        <div
                                            className={classNames(
                                                'flex-shrink-0 origin-center px-[1px] transition-all duration-100',
                                                1 === index ? 'w-[60%]' : 'w-[20%]'
                                            )}
                                            key={index}
                                        >
                                            <Image
                                                src={item.url}
                                                className="h-[450px] w-full object-cover shadow-md"
                                                alt={`Slide ${index + 1}`}
                                                width={1920}
                                                height={1080}
                                            />
                                        </div>
                                    ))}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            <div className="relative overflow-hidden lg:hidden">
                <Carousel
                    slides={images}
                    ref={mobileCarouselRef}
                    onSwipe={(index) => {
                        setSelectedIndex(index);
                    }}
                    className="!rounded-[0]"
                >
                    {({ data }) => {
                        return (
                            <Image
                                src={data.url}
                                alt={`Tour`}
                                className="block aspect-[375/211] h-auto w-full object-cover"
                                width={375}
                                height={211}
                            />
                        );
                    }}
                </Carousel>

                <div className="absolute bottom-[16px] right-[16px] min-w-[48px] gap-[3px] overflow-hidden rounded-[39px] px-[8px] py-[5px] text-white flex-center">
                    <div className="absolute h-full w-full bg-black opacity-40" />
                    <div className="z-10 !opacity-[1] text-tag3-medium">
                        {`${selectedIndex + 1}/${images.length}`}
                    </div>
                    <Icon url={Assets.mediaIcon.src} size={16} />
                </div>
            </div>

            <div className="mx-auto mt-3 max-w-screen-xxl max-lg:hidden">
                <div className="flex gap-4 px-[100px] ">
                    {images.slice(0, 7).map((item, index) => {
                        return (
                            <div key={item.id} className=" ">
                                <Image
                                    src={item.url}
                                    className={classNames(
                                        'h-[105px] w-[186px] select-none object-cover shadow-md',
                                        ' aspect-[186/105] rounded-[12px] max-lg:aspect-[56/99]',
                                        'max-lg:h-[56px] max-lg:w-[99px]',
                                        selectedIndex === index
                                            ? ' ring-[4px] ring-secondary-yellow-500'
                                            : '',
                                        'cursor-pointer'
                                    )}
                                    draggable={false}
                                    alt={`Slide ${index + 1}`}
                                    width={1920}
                                    height={1080}
                                    onClick={() => {
                                        scrollTo(index);
                                    }}
                                />
                            </div>
                        );
                    })}

                    {images.length > 7 && (
                        <div className="relative">
                            <Image
                                src={images[7].url}
                                className={classNames(
                                    'h-[105px] w-[186px] select-none object-cover shadow-md',
                                    ' aspect-[186/105] rounded-[12px]',
                                    'max-lg:h-[56px] max-lg:w-[99px]',
                                    'cursor-pointer'
                                )}
                                draggable={false}
                                alt={``}
                                width={1920}
                                height={1080}
                            />

                            <div className="absolute inset-0 rounded-[12px] bg-black bg-opacity-50 flex-center">
                                <div className="gap-[3px] rounded-[8px] bg-white px-3 py-2 text-greyScale-80 flex-center">
                                    <div className="mt-[0.5px] text-tag1-semibold">
                                        {`+${images.length - 7}`}
                                    </div>
                                    <Icon url={Assets.mediaIcon.src} size={16} />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="pl-2">
                <div className="flex gap-2 overflow-x-auto px-1 py-2 lg:hidden">
                    {images.map((item, index) => {
                        return (
                            <div key={item.id} className="min-w-[99px]">
                                <Image
                                    src={item.url}
                                    className={classNames(
                                        'h-[105px] w-[186px] select-none object-cover shadow-md',
                                        ' aspect-[186/105] rounded-[12px] max-lg:aspect-[56/99]',
                                        'max-lg:h-[56px] max-lg:w-[99px]',
                                        selectedIndex === index
                                            ? ' ring-[3px] ring-secondary-yellow-500'
                                            : '',
                                        'cursor-pointer'
                                    )}
                                    draggable={false}
                                    alt={``}
                                    width={1920}
                                    height={1080}
                                    onClick={() => {
                                        mobileCarouselRef.current?.scrollToIndex(index);
                                    }}
                                />
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default SlicesSection;
