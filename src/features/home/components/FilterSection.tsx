import { map, toNumber } from 'lodash';
import { useRouter } from 'next/router';
import { useMemo, useRef, useState } from 'react';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';
import { IOption } from '@/common/interfaces';
import Button from '@/components/base/Button/Button';
import { Icon } from '@/components/base/icon/icon';
import Image from '@/components/base/Image';
import ListItem from '@/components/list-item/ListItem';
import BottomSheet, { BottomSheetHandle } from '@/components/modal/BottomSheet';
import SingleSelect from '@/components/select/SingleSelect';

import { defaultTourParams } from '../constants';
import { useHomePage } from '../context/HomePageContext';
import { updateTourParamsUrl } from '../helper';
import { ISettingFilter, ITourParams, ITravelType } from '../interfaces';

const Tabs: ITravelType[] = [
    {
        name: 'All',
        id: 'all',
    },
];
const TRAVEL_TYPE_SHOW_NUMBER = 10;

const FilterSection = () => {
    const filterModalRef = useRef<BottomSheetHandle>(null);
    const durationModalRef = useRef<BottomSheetHandle>(null);
    const priceModalRef = useRef<BottomSheetHandle>(null);
    const router = useRouter();
    const { tourSettingFilter, action } = useHomePage();

    const tourParams = useRef<ITourParams>({
        sort: router.query.toString() || defaultTourParams.sort,
        duration: router.query.duration?.toString() || defaultTourParams.duration,
        travel_type: router.query.travel_type?.toString() || defaultTourParams.travel_type,
        duration_symbol:
            router.query.duration_symbol?.toString() || defaultTourParams.duration_symbol,
        keyword: router.query.keyword?.toString() || defaultTourParams.keyword,
        page: toNumber(router.query.page) || defaultTourParams.page,
    });

    const durationOptions = useMemo(() => {
        return map(tourSettingFilter.duration, (item) => {
            return { label: item.name, value: item };
        });
    }, [tourSettingFilter.duration]);

    const priceOptions = useMemo(() => {
        return map(tourSettingFilter.sort, (item) => {
            return { label: item.name, value: item.key };
        });
    }, [tourSettingFilter.sort]);

    const initialPriceOption = useMemo(() => {
        return priceOptions.find((item) => router.query?.sort === item.value) || priceOptions?.[0];
    }, [priceOptions]);

    const initialDurationOption = useMemo(() => {
        return (
            durationOptions.find((item) => router.query?.duration === item.value.key) ||
            durationOptions?.[0]
        );
    }, [durationOptions]);

    const [selectedPrice, setSelectedPrice] = useState<IOption<string>>(initialPriceOption);
    const [selectedDuration, setSelectedDuration] =
        useState<IOption<ISettingFilter>>(initialDurationOption);

    const handleLoadTour = (params: Partial<ITourParams>) => {
        const { isUpdated, data } = updateTourParamsUrl(params);
        if (isUpdated) {
            tourParams.current = data;
            action.loadTours(data);
        }
    };

    const handleOpenFilter = () => {
        setSelectedPrice(initialPriceOption);
        setSelectedDuration(initialDurationOption);
        filterModalRef.current?.open();
    };

    const handleApply = () => {
        filterModalRef.current?.close();
        handleLoadTour({
            duration: selectedDuration?.value?.key,
            duration_symbol: selectedDuration?.value?.symbol,
            sort: selectedPrice?.value,
            page: 1,
        });
    };

    const categoryList = useMemo(() => {
        const travelTypes = tourSettingFilter?.travelType?.filter(
            (item) => item.id !== 'recently-viewed'
        );
        return [...Tabs, ...travelTypes];
    }, [tourSettingFilter.travelType]);

    const {
        sort = defaultTourParams.sort,
        duration = defaultTourParams.duration,
        travel_type = defaultTourParams.travel_type,
        duration_symbol = defaultTourParams.duration_symbol,
    } = tourParams.current;

    const isActiveCategory = (id: string) => {
        return (travel_type || 'all') === id;
    };

    const handleSelectCategory = (id: string) => {
        if (isActiveCategory(id)) return;
        handleLoadTour({
            travel_type: id,
            page: 1,
        });
    };

    const handleSelectDuration = (option: IOption<ISettingFilter>) => {
        handleLoadTour({
            duration: option.value.key,
            duration_symbol: option.value.symbol,
            page: 1,
        });
    };

    const handleSelectPriceSorting = (option: IOption<string>) => {
        handleLoadTour({
            sort: option.value,
            page: 1,
        });
    };

    return (
        <div>
            {/* Mobile */}
            <div className="relative md:hidden">
                <div className="mb-3 flex">
                    <div className="flex w-full flex-1 gap-4 overflow-x-auto pb-2">
                        {categoryList.map((item) => {
                            return (
                                <div
                                    className={classNames(
                                        'whitespace-nowrap text-body1-regular',
                                        'flex gap-[5px] flex-center',
                                        isActiveCategory(item.id)
                                            ? 'border-b-[1px] border-primary-blue-500 pb-[2px] text-primary-blue-500'
                                            : 'text-greyScale-20',
                                        'transition-all duration-300'
                                    )}
                                    key={item.id}
                                >
                                    <Button
                                        className={classNames('!p-0')}
                                        onClick={() => {
                                            handleSelectCategory(item.id);
                                        }}
                                        leftIcon={
                                            item.images && (
                                                <div className="h-4 w-4">
                                                    <Image
                                                        src={item.images}
                                                        alt=""
                                                        width={16}
                                                        height={16}
                                                        className="min-w-4 min-h-4"
                                                    />
                                                </div>
                                            )
                                        }
                                    >
                                        {item.name}
                                    </Button>
                                </div>
                            );
                        })}
                    </div>
                    <Button
                        className="mb-2 ml-2 !h-[32px] !w-[32px] !rounded-full !bg-backgroundElevation-5 !p-[0px] shadow-xs "
                        onClick={handleOpenFilter}
                    >
                        <div className="flex !rounded-full !p-[6px] shadow-xs flex-center">
                            <Icon
                                url={Assets.filterIcon.src}
                                className="text-primary-blue-900"
                                size={20}
                            />
                        </div>
                    </Button>
                </div>

                <BottomSheet ref={filterModalRef} title="Filter" showCloseIcon>
                    <div className="w-full pb-1">
                        <Button
                            className="h-[44px] max-h-[44px] w-full bg-backgroundElevation-30 text-greyScale-20"
                            leftIcon={<Icon url={Assets.calendarIcon.src} size={16} />}
                            rightIcon={<Icon url={Assets.chevronDownIcon.src} size={16} />}
                            onClick={() => {
                                durationModalRef.current?.open();
                            }}
                        >
                            <span className="mr-3 w-full text-left">
                                {selectedDuration?.label || 'Durations'}
                            </span>
                        </Button>

                        <Button
                            className="mt-2 h-[44px] max-h-[44px] w-full bg-backgroundElevation-30 text-greyScale-20"
                            rightIcon={<Icon url={Assets.arrangeIcon.src} size={16} />}
                            onClick={() => {
                                priceModalRef.current?.open();
                            }}
                        >
                            <span className="mr-3 w-full text-left">
                                {selectedPrice?.label || priceOptions?.[0]?.label}
                            </span>
                        </Button>

                        <Button
                            className="mt-2 h-[40px] max-h-[40px] w-full bg-backgroundElevation-30 text-greyScale-20"
                            presetType="primary"
                            onClick={handleApply}
                        >
                            <span className="mr-3 w-full text-greyScale-0 text-button1-semibold">
                                Apply
                            </span>
                        </Button>

                        <BottomSheet ref={durationModalRef}>
                            <div className="flex flex-col gap-2">
                                {durationOptions.map((item) => {
                                    return (
                                        <ListItem
                                            label={item.label}
                                            isActive={
                                                item.value.key ===
                                                (selectedDuration.value.key || 'all')
                                            }
                                            key={item.value.key}
                                            onClick={() => {
                                                setSelectedDuration(item);
                                                durationModalRef.current?.close();
                                            }}
                                            className="h-[40px] flex-center"
                                        />
                                    );
                                })}
                            </div>
                        </BottomSheet>

                        <BottomSheet ref={priceModalRef}>
                            <div className="flex flex-col gap-2">
                                {priceOptions.map((item) => {
                                    return (
                                        <ListItem
                                            label={item.label}
                                            isActive={item.value === selectedPrice.value}
                                            key={item.value}
                                            onClick={() => {
                                                setSelectedPrice(item);
                                                priceModalRef.current?.close();
                                            }}
                                            className="h-[40px] flex-center"
                                        />
                                    );
                                })}
                            </div>
                        </BottomSheet>
                    </div>
                </BottomSheet>
            </div>

            {/* Desktop */}
            <div className="max-md:hidden">
                <h2 className="mb-[24px] mt-[56px] text-greyScale-80 text-heading-4-semibold max-md:hidden">
                    Tours
                </h2>

                <div className="mb-[24px] flex flex-wrap justify-between gap-2">
                    <div className="flex flex-wrap gap-2">
                        {categoryList.slice(0, TRAVEL_TYPE_SHOW_NUMBER).map((item) => {
                            return (
                                <Button
                                    className="x-[10px] h-[46px] max-h-[46px] py-[16px]"
                                    presetType={isActiveCategory(item.id) ? 'primary' : 'secondary'}
                                    key={item.id}
                                    leftIcon={
                                        item.images && (
                                            <Image
                                                src={item.images}
                                                width={16}
                                                height={16}
                                                alt=""
                                                className="mb-1 flex-center"
                                            />
                                        )
                                    }
                                    onClick={() => {
                                        handleSelectCategory(item.id);
                                    }}
                                >
                                    <div className="whitespace-nowrap">{item.name}</div>
                                </Button>
                            );
                        })}
                        {categoryList.length - TRAVEL_TYPE_SHOW_NUMBER > 0 && (
                            <SingleSelect
                                value={travel_type as string}
                                options={categoryList.slice(TRAVEL_TYPE_SHOW_NUMBER).map((item) => {
                                    return {
                                        label: item.name,
                                        value: item.id,
                                    };
                                })}
                                onClickItem={(data) => {
                                    handleSelectCategory(data.value);
                                }}
                            >
                                {() => (
                                    <div className="h-[46px] rounded-[8px] bg-backgroundElevation-30 px-[10px] py-[16px] text-greyScale-30 text-button2-semibold">
                                        <div className="whitespace-nowrap">
                                            +{categoryList.length - TRAVEL_TYPE_SHOW_NUMBER}
                                        </div>
                                    </div>
                                )}
                            </SingleSelect>
                        )}
                    </div>

                    <div className="flex gap-3">
                        <SingleSelect
                            value={
                                {
                                    key: duration,
                                    name: '',
                                    symbol: duration_symbol,
                                } || durationOptions?.[0]?.value
                            }
                            onClickItem={(item) => {
                                handleSelectDuration(item);
                            }}
                            options={durationOptions}
                            className="w-[165px] rounded-[12px] bg-backgroundElevation-30 p-3 text-greyScale-20 flex-center-between"
                            onCheckActive={(val1, val2) =>
                                val1.key === val2.key && val1.symbol === val2.symbol
                            }
                        >
                            {({}) => {
                                return (
                                    <>
                                        <div className="flex-center">
                                            <Icon url={Assets.calendarIcon.src} size={16} />
                                            <div className="ml-1 text-body1-regular">
                                                {tourSettingFilter.duration.find(
                                                    (item) => item.key === duration
                                                )?.name ?? `Durations`}{' '}
                                            </div>
                                        </div>
                                        <Icon
                                            url={Assets.chevronDownIcon.src}
                                            size={16}
                                            className="text-greyScale-20 "
                                        />
                                    </>
                                );
                            }}
                        </SingleSelect>

                        <SingleSelect
                            value={(sort || priceOptions?.[0]?.value) as any}
                            onClickItem={(item) => {
                                handleSelectPriceSorting(item);
                            }}
                            options={priceOptions}
                            className="w-[165px] rounded-[12px] bg-backgroundElevation-30 p-3 text-greyScale-20 flex-center-between"
                        >
                            {() => {
                                return (
                                    <>
                                        <div className="flex-center">
                                            <div className="ml-1 text-body1-regular">
                                                {tourSettingFilter.sort.find(
                                                    (item) => item.key === sort
                                                )?.name || priceOptions?.[0]?.label}{' '}
                                            </div>
                                        </div>
                                        <Icon
                                            url={Assets.arrangeIcon.src}
                                            size={16}
                                            className="text-greyScale-20 "
                                        />
                                    </>
                                );
                            }}
                        </SingleSelect>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FilterSection;
