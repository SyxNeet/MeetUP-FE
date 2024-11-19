import { Listbox, Transition } from '@headlessui/react';
import { useEffect, useId, useMemo, useState } from 'react';

import chevronDownIcon from '@/assets/icons/chevron-down.svg';
import { classNames } from '@/common/helpers';
import Image from '@/components/base/Image';
import { NoData } from '@/components/base/NoData';

export interface IOption {
    value: string | number;
    label: string;
}

type Props = {
    buttonClass?: string;
    value?: string | number;
    options: IOption[];
    label: string;
    placeholder: string;
    disabled?: boolean;
    required?: boolean;
    error?: string;
    onChange?: (value: number | string) => void;
};

export default function SingleSelect({
    buttonClass,
    options,
    value,
    label,
    placeholder,
    required = false,
    onChange,
    error,
}: Props) {
    const elementId = useId();
    const [selected, setSelected] = useState(value);
    const getLabel = (value?: string | number) => {
        return options.find((option) => option.value === value)?.label || '';
    };

    const _value = useMemo(() => {
        return value;
    }, [value]);

    useEffect(() => {
        setSelected(_value);
    }, [_value]);

    return (
        <div className="relative w-full">
            <label
                htmlFor={elementId}
                className={classNames(
                    'mb-4 block',
                    'text-label text-neutral-1 font-[500]',
                    'font-medium',
                    'uppercase'
                )}
            >
                {label} {required ? <span className="text-error">*</span> : ''}
            </label>
            <Listbox
                value={selected}
                onChange={(value) => {
                    setSelected(value);
                    onChange && onChange(value);
                }}
            >
                {({ open }) => (
                    <>
                        <Listbox.Button
                            className={classNames(
                                buttonClass,
                                'rounded-none',
                                'px-0 pb-1',
                                'flex items-center',
                                'w-full',
                                'text-input text-neutral-1',
                                'transition-colors',
                                'border-b-customGray-300 border-x-0 border-b border-t-0  ',
                                'bg-transparent',
                                'outline-none',
                                'hover:border-b-highlight',
                                'focus:border-b-highlight',
                                open ? 'border-b-highlight' : 'border-b-customGray-300',
                                error && '!border-b-error'
                            )}
                        >
                            <div className="flex-1">
                                {selected ? (
                                    <span className="line-clamp-1 text-left">
                                        {getLabel(selected)}
                                    </span>
                                ) : (
                                    <span className="text-neutral-3 line-clamp-1 text-left">
                                        {placeholder}
                                    </span>
                                )}
                            </div>
                            <Image
                                className={classNames(
                                    'aspect-square w-4',
                                    'object-contain transition-transform',
                                    open ? 'rotate-180' : ''
                                )}
                                width={14}
                                height={16}
                                src={chevronDownIcon}
                                alt="Arrow down"
                            />
                        </Listbox.Button>
                        <Transition
                            enter="transition duration-100 ease-out"
                            enterFrom="transform scale-95 opacity-0"
                            enterTo="transform scale-100 opacity-100"
                            leave="transition duration-75 ease-out"
                            leaveFrom="transform scale-100 opacity-100"
                            leaveTo="transform scale-95 opacity-0"
                        >
                            <Listbox.Options
                                className={classNames(
                                    'absolute mt-3',
                                    'w-full',
                                    'rounded-lg border border-solid',
                                    'transition-colors',
                                    'hover:border-b-highlight',
                                    'focus:border-b-highlight',
                                    'outline-none',
                                    open ? 'border-highlight' : 'border-placeholder',
                                    'bg-white',
                                    'overflow-hidden'
                                )}
                            >
                                {options.length ? (
                                    options.map((option) => (
                                        <Listbox.Option
                                            className={({ selected }) =>
                                                classNames(
                                                    'p-4',
                                                    'min-h-[48px]',
                                                    'flex items-center',
                                                    'transition-colors',
                                                    'hover:bg-stroke-error',
                                                    selected && 'bg-stroke-error',
                                                    'cursor-pointer'
                                                )
                                            }
                                            key={option.value}
                                            value={option.value}
                                        >
                                            {option.label}
                                        </Listbox.Option>
                                    ))
                                ) : (
                                    <NoData />
                                )}
                            </Listbox.Options>
                        </Transition>
                    </>
                )}
            </Listbox>
            {error && (
                <span className={classNames('text-[14px] leading-6 text-error')}>{error}</span>
            )}
        </div>
    );
}
