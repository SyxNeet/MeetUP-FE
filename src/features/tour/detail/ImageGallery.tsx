// components/ImageGallery.tsx
import React, { useRef, useState } from 'react';

import { Assets } from '@/assets';
import Carousel, { ICarouselHandle } from '@/components/base/Carousel/Carousel';
import CarouselGallery, { IGalleryHandle } from '@/components/base/Carousel/CarouselGallery';
import { Icon } from '@/components/base/icon/icon';
import Image from '@/components/base/Image';

import { useTourDetail } from '../tourDetail.context';

const ImageGallery = () => {
    const [selectedIndex, setSelectedIndex] = useState(0);

    const mobileCarouselRef = useRef<ICarouselHandle>(null);
    const { tourDetail } = useTourDetail();
    const { images = [] } = tourDetail || {};

    const modalRef = useRef<IGalleryHandle>(null);

    return (
        <div>
            {/* Desktop */}
            <div className="mx-auto max-w-screen-xxl px-[100px] max-lg:hidden">
                <div className="flex h-[400px] ">
                    {/* Left Image */}
                    <div className="relative h-[395px] w-full flex-1 overflow-hidden rounded-[12px]">
                        <Carousel
                            ref={mobileCarouselRef}
                            slides={images}
                            onSwipe={(index) => {
                                setSelectedIndex(index);
                            }}
                            hideDot
                            showArrow
                        >
                            {({ data }) => {
                                return (
                                    <Image
                                        src={data.url}
                                        width={700}
                                        height={395}
                                        className="h-[395px] w-full cursor-pointer rounded-[12px] object-cover"
                                        alt="Left Image"
                                        draggable={false}
                                    />
                                );
                            }}
                        </Carousel>

                        <div className="absolute bottom-[16px] right-[16px] rounded-[12px] bg-black bg-opacity-50 flex-center">
                            <div className="gap-[3px] rounded-[8px] bg-white px-3 py-2 text-greyScale-80 flex-center">
                                <div className="mt-[0.5px] text-tag1-semibold">{`${
                                    selectedIndex + 1
                                }/${images.length}`}</div>
                                <Icon url={Assets.mediaIcon.src} size={16} />
                            </div>
                        </div>
                    </div>

                    {/* Right Images */}
                    <div className="ml-[12px] grid flex-1 grid-cols-2 gap-[12px] overflow-hidden">
                        {images.slice(0, 4).map((item, index) => (
                            <div
                                key={index}
                                className="h-[190px] overflow-hidden rounded-[12px]"
                                onClick={() => {
                                    modalRef.current?.open(index);
                                }}
                            >
                                <Image
                                    src={item.preview}
                                    width={300}
                                    height={200}
                                    className="h-[190px] w-full cursor-pointer overflow-hidden rounded-[12px] object-cover"
                                    alt={`Image ${index}`}
                                    draggable={false}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <CarouselGallery slides={images} ref={modalRef} />

            {/* Mobile */}
            <div className="relative overflow-hidden lg:hidden">
                <Carousel
                    slides={images}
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
        </div>
    );
};

export default ImageGallery;
