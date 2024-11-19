import { useEffect, useMemo, useRef } from 'react';

import { Assets } from '@/assets';
import { classNames, formatPrice, showErrorMessage } from '@/common/helpers';
import { IOption } from '@/common/interfaces';
import { storage, StorageKey } from '@/common/localStorage/localStore.service';
import { AppEvent, emitter } from '@/common/utils/event';
import DateSelectController from '@/components/base/form/DateSelectController';
import InputNumberController from '@/components/base/form/InputNumberController';
import InputTextAreaController from '@/components/base/form/InputTextAreaController';
import InputTextController from '@/components/base/form/InputTextController';
import { Icon } from '@/components/base/icon/icon';
import Card from '@/components/card/card';
import SecondaryListItem from '@/components/list-item/SecondaryListItem';
import SingleSelect from '@/components/select/SingleSelect';
import { ILocation } from '@/features/home/interfaces';
import AdditionalService from '@/features/tour/detail/rightSideBar/AdditionService';
import Quantity from '@/features/tour/detail/rightSideBar/Quantity';
import { locationSelector, setLocation, tourDetailSetup } from '@/features/tour/tour.reducer';
import dayjs from '@/plugins/dayjs';
import { useForm } from '@/plugins/hook-form';
import { useAppDispatch, useAppSelector } from '@/plugins/redux-toolkit/hooks';

import { useCheckoutTour } from '../checkout.context';
import { setCustomerInfo } from '../checkout.reducer';
import { ICustomerInfo } from '../interface';
import { CustomerInfoResolver } from '../schema';
const defaultValue: ICustomerInfo = {
    date: dayjs().fmDDMMYYYY(),
    address: '',
    whatsapp: '',
    name: '',
    email: '',
    messenger: '',
};

function CheckoutForm() {
    const { tourDetail, unavailableDates } = useCheckoutTour();
    const dispatch = useAppDispatch();
    const location = useAppSelector(locationSelector);
    const { numberOfDays, location_go } = tourDetail;
    const containerRef = useRef<HTMLDivElement>(null);
    const { control, watch, handleSubmit, setValue } = useForm<ICustomerInfo>({
        defaultValues: defaultValue,
        resolver: CustomerInfoResolver,
    });

    useEffect(() => {
        dispatch(tourDetailSetup());
        const persistedInfo = storage.getItem(StorageKey.CUSTOMER_INFO);

        if (persistedInfo) {
            const { address, name, email, whatsapp, messenger } = persistedInfo;
            setValue('address', address);
            setValue('name', name);
            setValue('email', email);
            setValue('whatsapp', whatsapp);
            setValue('messenger', messenger);
            dispatch(setCustomerInfo(persistedInfo));
        }

        emitter.on(AppEvent.PAYMENT, ({ callback }) => {
            handleSubmit(
                (data) => {
                    callback?.(data);
                },
                () => {
                    showErrorMessage('Please fill all required fields!');
                    storage.removeItem(StorageKey.CUSTOMER_INFO);
                    const width = window.innerWidth;
                    const isMobile = width < 768;
                    if (containerRef.current && isMobile) {
                        const topOffset =
                            containerRef?.current?.getBoundingClientRect()?.top + window.scrollY;
                        window.scrollTo({ top: topOffset - 200, behavior: 'instant' });
                    }
                }
            )();
        });

        return () => {
            emitter.off(AppEvent.PAYMENT);
        };
    }, []);

    watch((data) => {
        dispatch(
            setCustomerInfo({
                date: data.date || dayjs().fmDDMMYYYY(),
                address: data.address || '',
                whatsapp: data.whatsapp || '',
                name: data.name || '',
                email: data.email || '',
                messenger: data.messenger || '',
            })
        );
    });

    const pickupOptions: IOption<ILocation>[] = useMemo(() => {
        return location_go
            .map((item) => {
                return {
                    label: item.name,
                    value: item,
                };
            })
            .filter((item) => !!item.label);
    }, [location_go]);

    const handleSelectLocation = (item: ILocation) => () => {
        dispatch(setLocation(item));
    };

    return (
        <div>
            <Card
                className={classNames('mt-3', 'max-xl:shadow-none')}
                title="Pick date & time"
                titleClassName={classNames(
                    '!text-heading-5-semibold max-xl:!text-heading-5-semibold max-xl:mt-[20px]'
                )}
                subClassName={classNames('max-xl:!p-0 max-xl:shadow-none')}
            >
                <div className="mt-4">
                    <DateSelectController
                        control={control}
                        name="date"
                        unavailableDates={unavailableDates}
                        distanceDate={numberOfDays}
                    />
                </div>
                <div className="my-[20px] h-[1px] w-full bg-greyScale-5 max-xl:my-[16px] max-xl:h-[0px] max-xl:bg-transparent" />

                <div className={classNames('rounded-[8px] max-xl:shadow-sm')}>
                    <div className={classNames('rounded-[8px] max-xl:p-4 max-xl:shadow-xs')}>
                        <h4
                            className={classNames(
                                'text-greyScale-80 text-sub2-semibold',
                                'max-xl:mt-[0px]'
                            )}
                        >
                            Pick-up
                        </h4>

                        {/* <div className="mt-1 text-greyScale-30 text-body2-regular">
                            Please select at most is 15
                        </div> */}

                        <div
                            className={classNames(
                                ' mt-3 flex flex-center-between',
                                'w-full max-xl:flex-col',
                                'mb-[20px] max-xl:mb-[0px]',
                                'gap-[24px] max-xl:gap-[8px]'
                            )}
                        >
                            <div className="w-full flex-1">
                                <div className="mb-2 mt-1 text-greyScale-40 text-label2-medium">
                                    Location
                                </div>
                                <SingleSelect
                                    options={pickupOptions}
                                    value={location}
                                    className={classNames(
                                        'focus-effect w-full bg-backgroundElevation-30 py-2 pl-3',
                                        'pr-10 ring-1 ring-backgroundElevation-30',
                                        '!justify-start text-greyScale-80 shadow-sm sm:text-sm',
                                        '!rounded-[10px]'
                                    )}
                                    optionContainerClassName="w-full !p-0 !gap-0"
                                    onCheckActive={(a, b) => {
                                        return a.name === b.name;
                                    }}
                                    renderOptionItem={({ label, value }, { isActive }, index) => {
                                        return (
                                            <SecondaryListItem
                                                hasDivider={index !== 0}
                                                isActive={isActive}
                                                label={`${label} ${
                                                    value.price
                                                        ? `(${formatPrice(value.price)})`
                                                        : ''
                                                }`}
                                                onClick={handleSelectLocation(value)}
                                            />
                                        );
                                    }}
                                >
                                    {({ value }) => {
                                        return (
                                            <div className="">
                                                <span className="block truncate !text-left text-body1-regular">
                                                    {value.name}{' '}
                                                    {value.price
                                                        ? `(${formatPrice(value.price)})`
                                                        : ''}
                                                </span>
                                                <span className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2">
                                                    <Icon
                                                        url={Assets.chevronDownIcon.src}
                                                        className="text-greyScale-80"
                                                    />
                                                </span>
                                            </div>
                                        );
                                    }}
                                </SingleSelect>
                            </div>

                            <InputTextController
                                name="address"
                                control={control}
                                label={'Address'}
                                labelClassName="!text-greyScale-40 !text-label2-medium"
                                placeholder={'Enter your details address'}
                                className="w-full flex-1"
                            />
                        </div>
                    </div>
                </div>

                <div className="h-[1px] w-full bg-greyScale-5 max-xl:h-[0px] max-xl:bg-transparent" />

                <div
                    className={classNames(
                        'mt-[20px] flex items-start gap-[24px]',
                        'max-xl:flex-col max-xl:gap-[12px]'
                    )}
                >
                    {tourDetail.prices.length ? (
                        <div className="w-full flex-1">
                            <Quantity
                                cardProps={{
                                    className: 'xl:shadow-none',
                                    subClassName: 'xl:shadow-none xl:!p-0',
                                }}
                                titleClassName="flex-col xl:gap-[4px]"
                                contentClassName="!gap-3"
                                data={tourDetail}
                            />
                        </div>
                    ) : null}
                    {tourDetail.extra_service.length ? (
                        <div className="w-full flex-1">
                            <AdditionalService
                                cardProps={{
                                    className: 'xl:shadow-none',
                                    subClassName: 'xl:shadow-none xl:!p-0',
                                }}
                                titleClassName="flex-col xl:gap-[4px]"
                                data={tourDetail}
                            />
                        </div>
                    ) : null}
                </div>
            </Card>
            <Card
                className="mt-3 max-xxl:shadow-none"
                subClassName="max-xxl:shadow-none max-xxl:!p-0"
                title="Communications"
                titleClassName="!text-heading-5-semibold"
            >
                <div
                    className={classNames(
                        'mt-4 gap-4 max-xl:mt-3 max-xl:gap-3',
                        'flex max-xl:flex-col'
                    )}
                    ref={containerRef}
                >
                    <InputTextController
                        name="name"
                        control={control}
                        label={'Name'}
                        placeholder={'Enter your name'}
                        className="flex-1"
                        required
                    />
                    <InputTextController
                        name="email"
                        control={control}
                        label={'Email'}
                        placeholder={'Enter your email'}
                        className="flex-1"
                        required
                    />
                    <InputNumberController
                        name="whatsapp"
                        control={control}
                        label={'Whatsapp number'}
                        placeholder={'Enter your Whatsapp number'}
                        className="flex-1"
                        required
                    />
                </div>
                <InputTextAreaController
                    control={control}
                    name={'messenger'}
                    label={'Messenger'}
                    placeholder={'Messenger'}
                    className={'mt-4 max-xl:mt-3'}
                />
            </Card>
        </div>
    );
}

export default CheckoutForm;
