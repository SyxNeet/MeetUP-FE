import { EmblaOptionsType } from 'embla-carousel';
import { EmblaPluginType } from 'embla-carousel';
import useEmblaCarousel from 'embla-carousel-react';
import React, { forwardRef, Ref, useCallback, useImperativeHandle, useState } from 'react';

import { classNames } from '@/common/helpers';

import { CarouselButton } from './CarouselButton';

export interface ICarouselProps<T> {
    slides: T[];
    dotContainerClassName?: string;
    dotClassName?: (isActive: boolean) => string;
    className?: string;
    children?: (data: { data: T; selectedIndex: number; index: number }) => React.ReactNode;
    onSwipe?: (index: number) => void;
    hideDot?: boolean;
    showArrow?: boolean;
    slideContainerClassName?: string;
    slideClassName?: string;
    style?: React.CSSProperties;
    pluginType?: EmblaPluginType[];
    buttonSize?: number;
    option?: EmblaOptionsType;
    arrowClassName?: string;
}

export interface ICarouselHandle {
    scrollToIndex: (index: number) => void;
    reInit: (option: EmblaOptionsType) => void;
}

function Carousel<T>(
    {
        slides,
        dotContainerClassName,
        slideContainerClassName,
        slideClassName,
        dotClassName,
        children,
        className,
        onSwipe,
        hideDot,
        showArrow,
        style,
        pluginType,
        option = { loop: true, align: 'start' },
        buttonSize = 40,
        arrowClassName,
    }: ICarouselProps<T>,
    ref: Ref<ICarouselHandle>
) {
    const [emblaRef, emblaApi] = useEmblaCarousel(
        {
            ...option,
            startIndex: 0,
        },
        pluginType
    );

    const [selectedIndex, setSelectedIndex] = useState(0);

    const scrollTo = useCallback(
        (index: number) => emblaApi && emblaApi.scrollTo(index),
        [emblaApi]
    );

    const onSelect = useCallback(() => {
        if (!emblaApi) return;

        setSelectedIndex(emblaApi.selectedScrollSnap());
        onSwipe?.(emblaApi.selectedScrollSnap());
    }, [emblaApi]);

    React.useEffect(() => {
        if (!emblaApi) return;
        emblaApi.on('select', onSelect);
        onSelect();
    }, [emblaApi, onSelect]);

    useImperativeHandle(
        ref,
        () => ({
            scrollToIndex: (index: number) => {
                if (emblaApi) {
                    scrollTo(index);
                }
            },
            reInit: (option) => {
                emblaApi?.reInit(option);
            },
        }),
        [emblaApi]
    );

    return (
        <div
            className={classNames('group relative overflow-hidden rounded-[16px]', className)}
            style={style}
        >
            <div className="w-full overflow-hidden " ref={emblaRef}>
                <div className={classNames('flex', slideContainerClassName)}>
                    {slides.map((slide, index) => (
                        <div
                            className={classNames(
                                'relative min-w-full overflow-hidden',
                                slideClassName
                            )}
                            key={index}
                        >
                            {children?.({ data: slide, selectedIndex, index })}
                        </div>
                    ))}
                </div>
            </div>

            {showArrow ? (
                <CarouselButton
                    canScrollPrev={emblaApi?.canScrollPrev()}
                    canScrollNext={emblaApi?.canScrollNext()}
                    onClickPrev={() => {
                        emblaApi?.scrollPrev();
                    }}
                    onClickNext={() => {
                        emblaApi?.scrollNext();
                    }}
                    buttonSize={buttonSize}
                    className={arrowClassName}
                />
            ) : null}
            {(!hideDot && (
                <div
                    className={classNames(
                        'absolute bottom-[16px] left-0 right-0 flex justify-center',
                        dotContainerClassName
                    )}
                >
                    {slides.map((_, index) => (
                        <button
                            key={index}
                            className={classNames(
                                `mx-1 rounded-full transition-all duration-300 ${
                                    index === selectedIndex
                                        ? 'h-1.5 w-8 bg-yellow-400'
                                        : 'h-1.5 w-1.5 bg-white'
                                }`,
                                dotClassName?.(index === selectedIndex)
                            )}
                            onClick={() => scrollTo(index)}
                        />
                    ))}
                </div>
            )) ||
                null}
        </div>
    );
}

export default forwardRef(Carousel) as <T>(
    props: ICarouselProps<T> & { ref?: Ref<ICarouselHandle> }
) => JSX.Element;
