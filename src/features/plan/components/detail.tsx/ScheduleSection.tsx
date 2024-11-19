import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';
import { useContainerWidth } from '@/common/hook/useContainerWidth';
import Image from '@/components/base/Image';
import Card from '@/components/card/card';
import { tourImage } from '@/features/home/constants';

import BudgetSection from './BudgetSection';

const ScheduleCard = (props: { name: string; days: string; vehicle?: any }) => {
    const { name, days, vehicle } = props;

    return (
        <Card
            className={'rounded-[12px]'}
            subClassName={classNames(
                'rounded-[12px] flex flex-col items-center justify-center relative ',
                'max-w-[122px] w-full  max-xl:max-w-[100px]',
                'min-w-[122px] max-xl:min-w-[100px] !p-0'
            )}
        >
            <Image
                src={tourImage}
                alt=""
                width={122}
                height={122}
                className="rounded-[10px]"
                draggable={false}
            />
            <div className="mt-2 text-greyScale-80 text-sub1-semibold">{name}</div>
            <div className="text-caption-regular-semibold mt-[2px] pb-[12px] text-greyScale-30">
                {days}
            </div>
            <div
                className={classNames(
                    'absolute left-1/2 top-[100%] h-[46px] w-[2px] translate-x-[-50%] bg-primary-gradient',
                    'max-xl:h-[22px]'
                )}
            >
                <div className="relative h-full w-full">
                    <div className="absolute left-1/2 top-[100%] h-[8px] w-[8px] translate-x-[-50%] rounded-full bg-yellow-300 "></div>
                </div>
            </div>

            {vehicle ? (
                <div
                    className={classNames(
                        'absolute left-[100%] top-[100%] translate-x-[-50%] ',
                        'min-h-[36px] min-w-[36px] max-xl:min-h-[26px] max-xl:min-w-[26px]',
                        'translate-y-[32px] max-xl:translate-y-[12px]'
                    )}
                >
                    <div className="translate-x-[4px] rounded-full bg-primary-blue-500 p-2 flex-center">
                        <Image
                            src={vehicle}
                            alt=""
                            width={20}
                            height={20}
                            className="max-xl:min-h-[14px] max-xl:min-w-[14px]"
                        />
                    </div>
                </div>
            ) : (
                <div />
            )}
        </Card>
    );
};

const scheduleList = [
    {
        name: 'Ha Noi',
        days: '3-4 days',
        vehicle: Assets.planeIcon,
    },
    {
        name: 'Ha Noi',
        days: '3-4 days',
        vehicle: Assets.trainIcon,
    },
    {
        name: 'Ha Noi',
        days: '3-4 days',
        vehicle: Assets.busIcon,
    },
    {
        name: 'Ha Noi',
        days: '3-4 days',
        vehicle: Assets.shipIcon,
    },
    {
        name: 'Ha Noi',
        days: '3-4 days',
        vehicle: Assets.shipIcon,
    },
    {
        name: 'Ha Noi',
        days: '3-4 days',
        vehicle: Assets.shipIcon,
    },
    {
        name: 'Ha Noi',
        days: '3-4 days',
        vehicle: Assets.shipIcon,
    },
    {
        name: 'Ha Noi',
        days: '3-4 days',
    },
];
function ScheduleSection() {
    const { maxWidth, containerRef } = useContainerWidth();

    return (
        <div className="max-w-full" ref={containerRef}>
            <h4 className="mb-[32px] text-greyScale-80 text-heading-4-semibold max-xl:mb-3">
                8-10 days North Vietnam for couple 8-10 days North Vietnam for couple
            </h4>
            <BudgetSection className={'max-xl:mb-[32px] xl:hidden'} />

            <h5 className="mb-4 text-greyScale-80 text-heading-5-semibold max-xl:mb-3">
                Schedule:
            </h5>
            <div className="max-w-full rounded-[12px] shadow-sm max-xl:shadow-none">
                <div
                    className={classNames(
                        'max-w-full overflow-x-auto rounded-[12px] bg-backgroundElevation-5',
                        'pb-2 pl-4 pt-4 max-xl:px-0 max-xl:py-0',
                        'shadow-xs max-xl:shadow-none'
                    )}
                >
                    <div className="w-full max-w-0 overflow-x-auto pb-2" style={{ maxWidth }}>
                        <div className="w-fit ">
                            <div className="flex w-fit gap-2">
                                {scheduleList.map((item, index) => {
                                    return <ScheduleCard {...item} key={index} />;
                                })}
                            </div>
                            <div className="px-[60px] pb-4 max-xl:px-[50px]">
                                <div className="mt-[49px] h-[3px] w-full bg-yellow-300 max-xl:mt-[25px]" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ScheduleSection;
