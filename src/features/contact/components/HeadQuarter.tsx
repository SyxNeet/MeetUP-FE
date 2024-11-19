'use client';

import { useState } from 'react';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';
import { Icon } from '@/components/base/icon/icon';

const Location = [
    {
        name: 'Hanoi',
        phoneNumber: '(+84) 0999 555 555',
        description:
            '15th floor, Mercury building, 444 Hoang Hoa Tham, Thuy Khue ward, Tay Ho district, Hanoi city',
        latitude: '20.9682986',
        longitude: '105.7721018',
    },
    {
        name: 'Da Nang',
        phoneNumber: '(+84) 0999 555 555',
        description:
            '15th floor, Mercury building, 444 Hoang Hoa Tham, Thuy Khue ward, Tay Ho district, Hanoi city',
        latitude: '10.7454703',
        longitude: '106.6214477',
    },
    {
        name: 'Ho chi Minh',
        phoneNumber: '(+84) 0999 555 555',
        description:
            '15th floor, Mercury building, 444 Hoang Hoa Tham, Thuy Khue ward, Tay Ho district, Hanoi city',
        latitude: '10.7454703',
        longitude: '106.6277778',
    },
];
type ILocation = {
    name: string;
    phoneNumber: string;
    description: string;
    latitude: string;
    longitude: string;
};
const HeadQuarter = () => {
    const [location, setLocation] = useState<ILocation>(Location[0]);

    const googleMapSrc = `https://www.google.com/maps?q=${location.latitude},${location.longitude}&hl=es;z%3D14&amp&output=embed `;

    const handleClickItem = (data: ILocation) => () => {
        setLocation(data);
    };
    return (
        <div className="mt-[56px] max-md:mt-[32px]">
            <h4
                className={classNames(
                    'mb-[31px] text-greyScale-80 text-heading-4-semibold',
                    'max-xl:mb-4'
                )}
            >
                MeetUp headquarters
            </h4>
            <div
                className={classNames('flex gap-2 flex-center-between', 'max-xl:flex-col-reverse')}
            >
                <div className="h-full max-h-[367px] w-full max-w-[688px] max-xl:max-w-full">
                    <iframe
                        src={googleMapSrc}
                        loading="lazy"
                        className="min-h-[367px] rounded-[10px] max-md:min-h-[250px]"
                        width="100%"
                        height="100%"
                    ></iframe>
                </div>
                <div
                    className={classNames(
                        'flex flex-1 flex-col gap-2',
                        'w-full max-xl:flex-row max-xl:overflow-x-auto',
                        'pb-2'
                    )}
                >
                    {Location.map((item) => {
                        const active = item.name === location.name;

                        return (
                            <button
                                className={classNames(
                                    active ? 'bg-primary-blue-600' : 'bg-backgroundElevation-20',
                                    'rounded-[12px]',
                                    'p-[20px] max-xl:p-[10px]',
                                    'flex gap-2',
                                    'min-w-[450px] flex-1 max-xl:min-w-[255px]',
                                    'w-full cursor-pointer',
                                    'transition-colors duration-300 ease-in-out'
                                )}
                                key={item.name}
                                onClick={handleClickItem(item)}
                            >
                                <Icon
                                    url={Assets.locationIcon.src}
                                    className={classNames(
                                        'mt-1 bg-backgroundElevation-5',
                                        active ? 'text-greyScale-0' : 'text-greyScale-50',
                                        'transition-colors duration-300 ease-in-out',
                                        'max-xl:!hidden'
                                    )}
                                    size={20}
                                />
                                <div className="w-full">
                                    <div
                                        className={classNames(
                                            'flex-1',
                                            'flex flex-center-between',
                                            'max-xl:flex-col max-xl:items-start'
                                        )}
                                    >
                                        <div
                                            className={classNames(
                                                'text-heading-5-semibold',
                                                active ? 'text-greyScale-0' : 'text-greyScale-50',
                                                'transition-colors duration-300 ease-in-out',
                                                'flex max-xl:gap-2',
                                                'max-xl:pb-2'
                                            )}
                                        >
                                            <Icon
                                                url={Assets.locationIcon.src}
                                                className={classNames(
                                                    'mt-1 bg-backgroundElevation-5',
                                                    active
                                                        ? 'text-greyScale-0'
                                                        : 'text-greyScale-50',
                                                    'transition-colors duration-300 ease-in-out',
                                                    '!hidden max-xl:!block'
                                                )}
                                                size={20}
                                            />
                                            <div>{item.name}</div>
                                        </div>
                                        <div
                                            className={classNames(
                                                'flex rounded-[8px] px-2 py-[3px]',
                                                'flex-center text-body1-regular',
                                                active
                                                    ? 'bg-backgroundElevation-5 text-greyScale-80'
                                                    : 'bg-primary-blue-500 text-greyScale-0',
                                                'transition-colors duration-300 ease-in-out'
                                            )}
                                        >
                                            <Icon
                                                url={Assets.phoneIcon.src}
                                                className="bg-backgroundElevation-5"
                                                size={20}
                                            />
                                            <span className="mb-[0px] ml-2">
                                                {item.phoneNumber}
                                            </span>
                                        </div>
                                    </div>
                                    <div
                                        className={classNames(
                                            active ? 'text-greyScale-0' : 'text-greyScale-30',
                                            'mt-2 text-body1-regular',
                                            'text-left',
                                            'transition-colors duration-300 ease-in-out'
                                        )}
                                    >
                                        {item.description}
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default HeadQuarter;
