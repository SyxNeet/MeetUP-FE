import { Dialog, Transition } from '@headlessui/react';
import { capitalize } from 'lodash';
import React, { useState } from 'react';
import { Fragment } from 'react';
import DatePicker, { ReactDatePickerCustomHeaderProps } from 'react-datepicker';

import { Assets } from '@/assets';
import { classNames, generateWeekDays } from '@/common/helpers';
import { IWeek } from '@/common/interfaces';
import Image from '@/components/base/Image';
import dayjs from '@/plugins/dayjs';

import Button from '../base/Button/Button';
import { Icon } from '../base/icon/icon';

export interface IDateSelectProps {
    value: string;
    onValueChange: (value: string) => void;
    unavailableDates: string[];
    distanceDate?: number;
}

const DateSelect = (props: IDateSelectProps) => {
    const { value, onValueChange, unavailableDates, distanceDate } = props;
    const [isModalOpen, setIsModalOpen] = useState(false);
    const selectedDate = dayjs(value, 'DD-MM-YYYY').toDate();

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleDateChange = (date: Date | null) => {
        if (!date) return;
        setIsModalOpen(false); // Close modal after date selection
        onValueChange(dayjs(date).fmDDMMYYYY());
    };

    const isAvailableDay = (date: Date): boolean => {
        const _date = dayjs(date).fmDDMMYYYY();
        const isValidDay =
            !unavailableDates.some((date) => dayjs(date, 'DD-MM-YYYY').fmDDMMYYYY() === _date) &&
            !dayjs(date).isBefore(dayjs().startOf('date'));
        return isValidDay;
    };

    const dayClassName = (date: Date): string => {
        return isAvailableDay(date) ? '' : '!text-greyScale-30 hover:!bg-transparent line-through';
    };

    const filterDate = (date: Date): boolean => {
        return isAvailableDay(date);
    };

    const renderDayContents = (day: number) => {
        return <div>{day}</div>;
    };

    const dates = React.useMemo(() => {
        return generateWeekDays(selectedDate || new Date());
    }, [selectedDate]);

    const content = React.useMemo(() => {
        const startDate = dayjs(selectedDate).shortDateWithYear();
        if (!distanceDate) return startDate;

        return `${startDate} - ${dayjs(selectedDate)
            .add(distanceDate, 'days')
            .shortDateWithYear()}`;
    }, [selectedDate, distanceDate]);

    return (
        <>
            <div className="flex w-full gap-[1.5px] overflow-x-auto max-xl:pb-[6px] ">
                <button
                    onClick={handleOpenModal}
                    className="flex rounded-[8px] bg-secondary-yellow-200 px-[18px] py-[28px] text-white flex-center"
                >
                    <Icon url={Assets.calendarIcon.src} size={16} className="text-greyScale-80" />
                </button>

                {dates.map((item) => {
                    const isActive = dayjs(selectedDate).isSame(item.date, 'day');
                    const isValid = isAvailableDay(item.date);
                    return (
                        <DateSelectItem
                            item={item}
                            isActive={isActive}
                            isValid={isValid}
                            onValueChange={onValueChange}
                            key={item.name}
                        />
                    );
                })}
            </div>
            <Transition show={isModalOpen} as={Fragment}>
                <Dialog
                    as="div"
                    className="fixed inset-0 z-10 overflow-y-auto"
                    onClose={handleCloseModal}
                >
                    <div className="flex min-h-[100vh] items-center justify-center px-4 transition-all duration-300">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <Dialog.Overlay className="fixed inset-0 bg-black opacity-30" />
                        </Transition.Child>

                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-0"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-0"
                        >
                            <div className="relative mx-auto max-w-md rounded-lg bg-white p-[20px] shadow-lg">
                                <DatePicker
                                    selected={selectedDate}
                                    onChange={handleDateChange}
                                    inline
                                    dayClassName={dayClassName}
                                    filterDate={filterDate}
                                    renderDayContents={renderDayContents}
                                    calendarClassName={'datePicker'}
                                    calendarStartDay={1}
                                    renderCustomHeader={(props) => {
                                        return (
                                            <CustomHeader headerProps={props} content={content} />
                                        );
                                    }}
                                />
                            </div>
                        </Transition.Child>
                    </div>
                </Dialog>
            </Transition>
        </>
    );
};

const CustomHeader = (props: {
    headerProps: ReactDatePickerCustomHeaderProps;
    content: string;
}) => {
    const { headerProps, content } = props;
    const { date, decreaseMonth, increaseMonth } = headerProps;

    return (
        <div className="mt-[-20px]">
            <div className="flex-center-between">
                <Button onClick={decreaseMonth}>
                    <Image src={Assets.arrowLeftIcon} alt="" className="" width={24} height={24} />
                </Button>
                <div className="text-black text-sub1-semibold">
                    {dayjs(date).format('MMMM YYYY').toUpperCase()}
                </div>
                <Button onClick={increaseMonth}>
                    <Image src={Assets.arrowRightIcon} alt="" className="" width={24} height={24} />
                </Button>
            </div>

            <div className="w-full rounded-[8px] bg-backgroundElevation-20 py-2 text-body1-regular">
                {content}
            </div>
        </div>
    );
};

const DateSelectItem = (props: {
    item: IWeek;
    isValid: boolean;
    isActive: boolean;
    onValueChange: (value: string) => void;
}) => {
    const { isValid, onValueChange, item, isActive } = props;

    return (
        <button
            onClick={() => {
                if (!isValid) return;
                onValueChange(dayjs(item.date).format('DD-MM-YYYY'));
            }}
            className={classNames(isValid ? '' : 'cursor-default')}
        >
            <div
                className={classNames(
                    'text-greyScale-80 transition-all duration-300',
                    'flex flex-col ',
                    isActive ? '!bg-primary-blue-500' : 'bg-backgroundElevation-30',
                    isValid ? 'hover:bg-primary-blue-200' : '',
                    'px-[16px] py-[20px]',
                    'items-center justify-center rounded-[8px]'
                )}
            >
                <div
                    className={classNames(
                        'transition-all duration-300 text-caption2-regular',
                        isActive ? 'text-greyScale-0' : 'text-greyScale-30'
                    )}
                >
                    {capitalize(item.name)}
                </div>
                <div
                    className={classNames(
                        'transition-all duration-300 text-button2-semibold',
                        isActive ? 'text-greyScale-0' : 'text-greyScale-80',
                        'mt-1'
                    )}
                >
                    {item.date.getDate()}
                </div>

                <div
                    className={classNames(
                        'mt-1 transition-all duration-300 text-caption2-regular',
                        isActive ? 'text-greyScale-0' : 'text-greyScale-30'
                    )}
                >
                    {dayjs(item.date).format('MMM')}
                </div>
            </div>
        </button>
    );
};

export default DateSelect;
