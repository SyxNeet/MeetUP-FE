import { compact, flatten, keyBy, mapValues, toNumber } from 'lodash';
import { useRouter } from 'next/router';
import { useMemo } from 'react';

import { DURATIONS_OPTIONS, MONTH_OPTIONS, PlanQuery, province } from '../constants';
import BudgetSelect from './BudgetSelect';
import DurationSelect from './DurationSelect';
import IncludeSelect from './IncludeSelect';
import MonthSelect from './MonthSelect';
import TagItem, { TagOption } from './TagItem';

function TagFilter() {
    const router = useRouter();
    const {
        months: _months,
        durations: _durations,
        minPrice: _minPrice,
        maxPrice: _maxPrice,
        includes: _includes,
    } = router.query;
    const months = flatten([_months].filter(Boolean));
    const durations = flatten([_durations]).filter(Boolean);
    const includes = flatten([_includes]).filter(Boolean);

    const [minPrice, maxPrice] = useMemo(() => {
        const minPrice = toNumber(_minPrice) || 0;
        const maxPrice = toNumber(_maxPrice) || 0;
        let min = minPrice;
        let max = maxPrice;
        if (minPrice > maxPrice) {
            min = 0;
            max = 0;
        }
        return [min, max];
    }, [_minPrice, _maxPrice]);

    const tagList: TagOption[] = useMemo(() => {
        const monthMapping = mapValues(keyBy(MONTH_OPTIONS, 'value'), 'label');
        const durationMapping = mapValues(keyBy(DURATIONS_OPTIONS, 'value'), 'label');
        const includesMapping = mapValues(keyBy(province, 'value'), 'label');

        const monthTags: TagOption[] =
            months?.map((item) => {
                return {
                    label: item ? monthMapping[item] : '',
                    value: item,
                    query: PlanQuery.MONTH,
                };
            }) || [];

        const durationTags: TagOption[] =
            durations?.map((item) => {
                return {
                    label: item ? durationMapping[item] : '',
                    value: item,
                    query: PlanQuery.DURATION,
                };
            }) || [];

        const includeTags: TagOption[] =
            includes?.map((item) => {
                return {
                    label: item ? includesMapping[item] : '',
                    value: item,
                    query: PlanQuery.INCLUDES,
                };
            }) || [];
        let minMaxPriceTag: TagOption | undefined;
        if (minPrice || maxPrice) {
            minMaxPriceTag = {
                label: `$${minPrice} - $${maxPrice}`,
                value: {
                    min: minPrice,
                    max: maxPrice,
                },
                query: PlanQuery.MIN_MAX_PRICE,
            };
        }

        return compact([...monthTags, ...durationTags, ...includeTags, minMaxPriceTag]);
    }, [months, durations, maxPrice, minPrice, includes]);

    const handleCloseTag = (option: TagOption) => {
        const query: any = router.query;
        switch (option.query) {
            case PlanQuery.MONTH: {
                query.months = flatten([months].filter(Boolean)).filter(
                    (value) => `${option.value}` !== value
                );
                break;
            }
            case PlanQuery.DURATION: {
                query.durations = flatten([durations].filter(Boolean)).filter(
                    (value) => `${option.value}` !== value
                );
                break;
            }
            case PlanQuery.INCLUDES: {
                query.includes = flatten([includes].filter(Boolean)).filter(
                    (value) => `${option.value}` !== value
                );
                break;
            }
            case PlanQuery.MIN_MAX_PRICE: {
                delete query.minPrice;
                delete query.maxPrice;
                break;
            }
        }

        router.push(
            {
                pathname: '/plan',
                query,
            },
            undefined,
            { scroll: false }
        );
    };

    return (
        <div className="flex flex-col">
            <div className="mb-4 text-greyScale-80 text-heading-4-semibold max-lg:mb-3">Plan</div>

            <div className="mb-6 grid grid-cols-4 flex-wrap gap-[24px] max-xl:gap-[8px] max-lg:mb-3 max-lg:grid-cols-2">
                <DurationSelect
                    values={durations as string[]}
                    options={DURATIONS_OPTIONS}
                    label="Durations"
                    onChangeOption={(options) => {
                        router.push(
                            {
                                pathname: '/plan',
                                query: {
                                    ...router.query,
                                    [PlanQuery.DURATION]: options,
                                },
                            },
                            undefined,
                            { scroll: false }
                        );
                    }}
                />

                <BudgetSelect
                    inputRangeProps={{
                        min: 0,
                        max: 100,
                        values: [minPrice, Math.min(maxPrice, 100)],
                    }}
                    onChangeValue={([min, max]) => {
                        router.push(
                            {
                                pathname: '/plan',
                                query: {
                                    ...router.query,
                                    minPrice: min,
                                    maxPrice: max,
                                },
                            },
                            undefined,
                            { scroll: false }
                        );
                    }}
                />

                <MonthSelect
                    values={months as string[]}
                    options={MONTH_OPTIONS}
                    label="Tourism month"
                    onChangeOption={(options) => {
                        router.push(
                            {
                                pathname: '/plan',
                                query: {
                                    ...router.query,
                                    [PlanQuery.MONTH]: options,
                                },
                            },
                            undefined,
                            { scroll: false }
                        );
                    }}
                />

                <IncludeSelect
                    options={province}
                    values={includes}
                    label="Include"
                    onChangeOption={(options) => {
                        router.push(
                            {
                                pathname: '/plan',
                                query: {
                                    ...router.query,
                                    [PlanQuery.INCLUDES]: options,
                                },
                            },
                            undefined,
                            { scroll: false }
                        );
                    }}
                />
            </div>
            {tagList.length > 0 && (
                <div>
                    <div className="mb-4 text-greyScale-80 text-heading-4-semibold max-lg:mb-3 ">
                        Filtering By
                    </div>

                    <div className="mb-[24px] flex flex-wrap gap-3 overflow-x-auto pb-2 max-lg:mb-2 max-lg:flex-nowrap">
                        {tagList.map((item) => {
                            return (
                                <TagItem
                                    key={`${item.value}`}
                                    data={item}
                                    onClose={() => {
                                        handleCloseTag(item);
                                    }}
                                    className="max-lg:whitespace-nowrap"
                                />
                            );
                        })}
                        <TagItem
                            data={{
                                label: 'Clean all',
                                value: '',
                            }}
                            className="!bg-backgroundElevation-30 !text-greyScale-80 max-lg:whitespace-nowrap "
                            onClose={() => {
                                router.push(
                                    {
                                        pathname: '/plan',
                                    },
                                    undefined,
                                    { scroll: false }
                                );
                            }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}

export default TagFilter;
