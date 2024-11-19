import { Menu, Transition } from '@headlessui/react';
import { Fragment } from 'react';

import { classNames } from '@/common/helpers';
import { IOption } from '@/common/interfaces';

import ListItem from '../list-item/ListItem';

export interface ISingleSelectProps<T> {
    value: IOption<T>['value'];
    options: IOption[];
    onClickItem?: (data: IOption<T>) => void;
    children?: ({ open, value }: { open: boolean; value: IOption<T>['value'] }) => React.ReactNode;
    className?: string;
    renderOptionItem?: (
        data: IOption<T>,
        option: { isActive: boolean },
        index: number
    ) => JSX.Element;
    optionContainerClassName?: string;
    containerClassName?: string;
    onCheckActive?: (value1: IOption<T>['value'], value2: IOption<T>['value']) => boolean;
}

function defaultCheckActive<T>(value1: IOption<T>['value'], value2: IOption<T>['value']) {
    return value1 === value2;
}

function SingleSelect<T>(props: ISingleSelectProps<T>) {
    const {
        options,
        onClickItem: onClickItem,
        children,
        value,
        className,
        renderOptionItem,
        optionContainerClassName,
        containerClassName,
        onCheckActive = defaultCheckActive,
    } = props;

    return (
        <Menu as="div" className={classNames('relative', containerClassName)}>
            {({ open }) => (
                <>
                    <>
                        <Menu.Button
                            className={classNames(
                                'inline-flex items-center justify-center rounded-md focus:bg-none',
                                open ? 'active-effect' : '',
                                className
                            )}
                        >
                            {children?.({ open, value })}
                        </Menu.Button>
                    </>
                    <Transition
                        as={Fragment}
                        enter="transition ease-out duration-100"
                        enterFrom="transform opacity-0 scale-95"
                        enterTo="transform opacity-100 scale-100"
                        leave="transition ease-in duration-75"
                        leaveFrom="transform opacity-100 scale-100"
                        leaveTo="transform opacity-0 scale-95"
                    >
                        <Menu.Items
                            className={classNames(
                                'absolute right-0 z-[10] mt-1',
                                'origin-top-right rounded-[12px] bg-white shadow-lg',
                                'ring-1 ring-black ring-opacity-5',
                                'focus:outline-none ',
                                'hide-scroll flex max-h-[400px] flex-col gap-2 overflow-y-auto p-4',
                                optionContainerClassName
                            )}
                        >
                            {options.map((item, index) => {
                                return (
                                    <Menu.Item key={JSON.stringify(item.value)}>
                                        {() => {
                                            const isActive = onCheckActive(value, item.value);
                                            return renderOptionItem ? (
                                                <div
                                                    onClick={() => {
                                                        if (isActive) return;
                                                        onClickItem?.(item);
                                                    }}
                                                >
                                                    {renderOptionItem(item, { isActive }, index)}
                                                </div>
                                            ) : (
                                                <ListItem
                                                    key={item.value}
                                                    label={item.label}
                                                    isActive={isActive}
                                                    className="whitespace-nowrap !py-[14px] px-[29px]"
                                                    onClick={() => {
                                                        if (isActive) return;
                                                        onClickItem?.(item);
                                                    }}
                                                />
                                            );
                                        }}
                                    </Menu.Item>
                                );
                            })}
                        </Menu.Items>
                    </Transition>
                </>
            )}
        </Menu>
    );
}

export default SingleSelect;
