'use client';
import { Listbox, Transition } from '@headlessui/react';
import { Fragment, useRef, useState } from 'react';

import { Assets } from '@/assets';
import { classNames, isSameArray } from '@/common/helpers';
import useOutsideClick from '@/common/hook/useOutsideClick';
import { IOption } from '@/common/interfaces';

import { Icon } from '../base/icon/icon';
import CheckboxItem from '../list-item/CheckboxItem';

export interface IMultiSelectProps {
    children?: (data: { open?: boolean }) => React.ReactNode;
    className?: string;
    listBoxClassName?: string;
    label?: string;
    options: IOption[];
    onChangeOption?: (options: IOption['value'][]) => void;
    values: IOption['value'][];
    renderOptionItem?: (
        data: IOption,
        option: { active: boolean; selected: boolean }
    ) => JSX.Element;
    topComponent?: React.ReactNode;
    disabled?: boolean;
}

export function MultiSelect(props: IMultiSelectProps) {
    const {
        children,
        className,
        label,
        options,
        onChangeOption,
        values,
        listBoxClassName,
        renderOptionItem,
        topComponent,
        disabled,
    } = props;
    const [selectedOptions, setSelectedOptions] = useState<IOption[]>(
        options.filter((item) => values?.includes(`${item.value}`))
    );
    const containerRef = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);

    useOutsideClick(containerRef, () => {
        if (isOpen) {
            const newValues = selectedOptions.map((item) => `${item.value}`);
            if (!isSameArray(newValues, values)) {
                onChangeOption?.(selectedOptions.map((item) => item.value));
            }
            setIsOpen(false);
        }
    });

    return (
        <Listbox
            value={selectedOptions}
            onChange={setSelectedOptions}
            name="people"
            multiple
            disabled={disabled}
        >
            <div className="relative flex-1" ref={containerRef}>
                <Listbox.Button
                    className={classNames(
                        'inline-flex items-center justify-center focus:bg-none ',
                        'w-full rounded-[12px] bg-backgroundElevation-20 p-3 text-greyScale-20 flex-center-between',
                        isOpen ? 'active-effect' : '',
                        className
                    )}
                    onClick={() => {
                        setIsOpen(!isOpen);
                    }}
                >
                    {children?.({ open: isOpen }) ?? (
                        <>
                            <div className="flex-center">
                                <div className="ml-1 text-body1-regular">{label}</div>
                            </div>
                            <Icon
                                url={Assets.chevronDownIcon.src}
                                size={16}
                                className="text-greyScale-20 "
                            />
                        </>
                    )}
                </Listbox.Button>
                <Transition
                    show={isOpen}
                    as={Fragment}
                    leave="transition ease-in duration-100"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="absolute z-10 mt-1 w-full rounded-md bg-white shadow-lg">
                        <div
                            className={classNames(
                                'absolute z-[10] mt-1 max-h-[300px] origin-top-right overflow-auto',
                                'ring-1 ring-black ring-opacity-5',
                                'focus:outline-none',
                                'bg-white p-4 shadow-lg',
                                'rounded-[12px] focus:outline-none'
                            )}
                        >
                            {topComponent}

                            <Listbox.Options static className={classNames(listBoxClassName)}>
                                {options.map((option) => (
                                    <Listbox.Option
                                        key={option.value}
                                        value={option}
                                        className={({ active }) => {
                                            return classNames(
                                                'relative cursor-default select-none focus:outline-none',
                                                active ? ' text-white' : 'text-gray-900'
                                            );
                                        }}
                                    >
                                        {({ active, selected }) => {
                                            return renderOptionItem ? (
                                                renderOptionItem?.(option, { active, selected })
                                            ) : (
                                                <>
                                                    <CheckboxItem
                                                        label={`${option.label} `}
                                                        checked={selected}
                                                        className={classNames(
                                                            'flex-1 rounded-[12px] px-[36px]',
                                                            active ? 'bg-primary-blue-50' : ''
                                                        )}
                                                    />
                                                </>
                                            );
                                        }}
                                    </Listbox.Option>
                                ))}
                            </Listbox.Options>
                        </div>
                    </div>
                </Transition>
            </div>
        </Listbox>
    );
}
