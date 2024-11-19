import dayjs from 'dayjs';
import { round } from 'lodash';
import { useEffect, useState } from 'react';

import { classNames } from '@/common/helpers';
import { useContainerWidth } from '@/common/hook/useContainerWidth';
import Image from '@/components/base/Image';
import { tourService } from '@/features/home/services/tour.service';

import { weatherIconMapping } from '../constants';
import { convertToDailyWeatherData } from '../helpers';
import { IDailyWeather } from '../interface';
import { useTourDetail } from '../tourDetail.context';

const WeatherSection = () => {
    const { tourDetail } = useTourDetail();
    const [weather, setWeather] = useState<IDailyWeather>();
    const { containerRef, maxWidth } = useContainerWidth({
        deps: [weather],
    });

    useEffect(() => {
        const fetchData = async () => {
            const response = await tourService.getWeather(tourDetail?.id || '');
            const weather = convertToDailyWeatherData(response?.data);
            setWeather(weather);
        };
        fetchData();
    }, []);

    if (!weather) return null;

    return (
        <div className="mt-[32px] max-lg:pl-4" ref={containerRef}>
            <h5 className="text-greyScale-80 text-heading-5-semibold">Weather:</h5>

            <div
                className={classNames(
                    'mt-4 flex gap-3 overflow-auto max-lg:mt-3',
                    'pb-2 pr-2 max-lg:!max-w-[100%]'
                )}
                style={{ maxWidth }}
            >
                {weather.daily?.slice(0, 7).map((item, index) => {
                    const icon =
                        weatherIconMapping?.[item.type as keyof typeof weatherIconMapping] ?? '01d';
                    return (
                        <WeatherItem
                            time={
                                dayjs().day() === item.day
                                    ? 'Today'
                                    : dayjs().day(item.day).format('dddd')
                            }
                            content={`${round(item.min)} - ${round(item.max)}`}
                            icon={icon}
                            key={`${item.day}${item.max}${index}`}
                            isActive={dayjs().day() === item.day}
                        />
                    );
                })}
            </div>
        </div>
    );
};

interface IWeatherItem {
    isActive?: boolean;
    time: string;
    content: string;
    icon: string;
}
const WeatherItem = ({ isActive, time, icon, content }: IWeatherItem) => {
    return (
        <div
            className={classNames(
                'flex flex-col bg-backgroundElevation-30 flex-center',
                'rounded-[12px]',
                'h-full max-h-[120px] min-h-[120px] w-full min-w-[120px]',
                'max-w-[120px] max-lg:min-h-[78px] max-lg:min-w-[78px]',
                'border-2 max-lg:max-h-[78px] max-lg:max-w-[78px]',
                isActive ? 'border-primary-blue-500' : 'border-backgroundElevation-20'
            )}
        >
            <div
                className={classNames(
                    'text-center text-sub2-semibold max-lg:text-tag3-medium',
                    isActive ? 'text-primary-blue-700' : 'text-greyScale-30'
                )}
            >
                {time}
            </div>
            <div>
                <Image
                    src={icon}
                    alt=""
                    width={48}
                    height={48}
                    className="h-[48px] w-[48px] max-lg:h-[24px] max-lg:w-[24px]"
                />
            </div>

            <div
                className={classNames(
                    'text-center text-sub1-semibold max-lg:text-button2-semibold',
                    isActive ? 'text-primary-blue-700' : 'text-greyScale-80'
                )}
            >
                {content}
                <span className={classNames('text-sub2-regular')}>°C</span>
            </div>
        </div>
    );
};

export default WeatherSection;
