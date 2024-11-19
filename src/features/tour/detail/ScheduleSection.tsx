import { Disclosure, Transition } from '@headlessui/react';

import { classNames } from '@/common/helpers';
import { useContainerWidth } from '@/common/hook/useContainerWidth';
import Carousel from '@/components/base/Carousel/Carousel';
import Image from '@/components/base/Image';

import { useTourDetail } from '../tourDetail.context';

const ScheduleSection = () => {
    const { containerRef, maxWidth } = useContainerWidth();

    const { tourDetail } = useTourDetail();
    const { schedules = [] } = tourDetail || {};

    const _schedules = schedules.filter(
        ({ content, description, images, food, accommodation, activities, transport }) =>
            content ||
            description ||
            images.length ||
            food.length ||
            accommodation.length ||
            activities.length ||
            transport.length
    );

    return (
        <div className="rounded-[12px]">
            <div className="mt-[32px]">
                <h5 className="text-greyScale-80 text-heading-5-semibold">Schedule:</h5>

                <div className="mx-auto w-full">
                    {_schedules?.map((item, index) => {
                        const options = [
                            {
                                title: 'Food',
                                value: item.food?.join(', '),
                            },
                            {
                                title: 'Accommodation',
                                value: item.accommodation?.join?.(', '),
                            },
                            {
                                title: 'Activities',
                                value: item.activities?.join(', '),
                            },
                            {
                                title: 'Transport',
                                value: item.transport?.join(', '),
                            },
                        ];

                        return (
                            <Disclosure key={index} defaultOpen={true}>
                                {({ open }) => (
                                    <>
                                        <Disclosure.Button
                                            className={classNames(
                                                'mt-6 w-full text-left text-greyScale-50 text-sub2-semibold',
                                                index !== 0 &&
                                                    'max-lg:mt-4 max-lg:border-t max-lg:border-[#F2F2F2] max-lg:pt-4',
                                                index === 0 && 'max-lg:mt-2'
                                            )}
                                        >
                                            <div className="flex items-center">
                                                <div className="relative flex h-4 w-4 rounded-[100%] bg-secondary-yellow-500 flex-center">
                                                    <div className="h-[6px] w-[6px] translate-x-[1%] translate-y-[1%] rounded-[100%] bg-secondary-yellow-100" />
                                                    <div className="absolute left-[50%] top-[50%] h-[50%] w-[2px] translate-x-[-51%] rounded-[2px] bg-secondary-yellow-100" />
                                                </div>
                                                <div className="ml-3">
                                                    {`${item.time}: ${item.name}`}
                                                </div>
                                            </div>
                                        </Disclosure.Button>
                                        <Transition
                                            show={open}
                                            enter="transition-all duration-300 ease-in-out"
                                            enterFrom="max-h-0 opacity-0"
                                            enterTo="max-h-[100vh] opacity-100"
                                            leave="transition-all duration-300 ease-in-out"
                                            leaveFrom="max-h-[100vh] opacity-100"
                                            leaveTo="max-h-0 opacity-0"
                                        >
                                            <Disclosure.Panel
                                                static
                                                className="translate-y-[-4px] overflow-hidden transition-all duration-300 ease-in-out"
                                            >
                                                <div className="ml-[7px] flex h-full items-center border-l-[2px] border-secondary-yellow-100">
                                                    <div className="ml-[18px] w-full pt-3 !text-greyScale-30 text-body1-regular">
                                                        <div
                                                            className="text-greyScale-80 [&_li]:list-inside [&_li]:list-disc"
                                                            dangerouslySetInnerHTML={{
                                                                __html: item.description.replace(
                                                                    /text-white/g,
                                                                    'text-greyScale-30'
                                                                ),
                                                            }}
                                                        ></div>
                                                        <div
                                                            ref={containerRef}
                                                            className="mt-3 w-full max-w-full gap-3 overflow-x-auto"
                                                        >
                                                            {item.images.length ? (
                                                                <>
                                                                    {item.images.length === 1 ? (
                                                                        <Image
                                                                            src={
                                                                                item.images[0]
                                                                                    ?.preview
                                                                            }
                                                                            className="mt-3 aspect-[442/248] w-full rounded-[12px] object-cover"
                                                                            alt=""
                                                                            width={925}
                                                                            height={530}
                                                                            key={item.id}
                                                                        />
                                                                    ) : (
                                                                        <div>
                                                                            <Carousel
                                                                                slides={item.images}
                                                                                hideDot
                                                                                slideContainerClassName="backface-hidden flex touch-pan-y touch-pinch-zoom -ml-4 -ml-6 lg:-ml-8"
                                                                                slideClassName={classNames(
                                                                                    '!min-w-0 pl-2 lg:pl-2 flex-[0_0_50%] max-sm:flex-[0_0_100%]'
                                                                                )}
                                                                                style={{ maxWidth }}
                                                                                showArrow
                                                                                buttonSize={30}
                                                                                option={{
                                                                                    align: 'start',
                                                                                    loop: false,
                                                                                }}
                                                                            >
                                                                                {({ data }) => {
                                                                                    return (
                                                                                        <Image
                                                                                            src={
                                                                                                data.preview
                                                                                            }
                                                                                            className="aspect-[442/248] w-full rounded-[12px] object-cover "
                                                                                            alt=""
                                                                                            width={
                                                                                                442
                                                                                            }
                                                                                            height={
                                                                                                248
                                                                                            }
                                                                                            key={
                                                                                                item.id
                                                                                            }
                                                                                            unoptimized={
                                                                                                true
                                                                                            }
                                                                                        />
                                                                                    );
                                                                                }}
                                                                            </Carousel>
                                                                        </div>
                                                                    )}
                                                                </>
                                                            ) : null}
                                                        </div>

                                                        <div className="mt-1">
                                                            {options
                                                                .filter((item) => item.value)
                                                                .map((item) => {
                                                                    return (
                                                                        <div
                                                                            className="mt-2"
                                                                            key={item.title}
                                                                        >
                                                                            <span className="text-sub2-semibold">
                                                                                {' '}
                                                                                {item.title}:{' '}
                                                                            </span>
                                                                            {item.value}
                                                                        </div>
                                                                    );
                                                                })}
                                                        </div>
                                                    </div>
                                                </div>
                                            </Disclosure.Panel>
                                        </Transition>
                                    </>
                                )}
                            </Disclosure>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ScheduleSection;
