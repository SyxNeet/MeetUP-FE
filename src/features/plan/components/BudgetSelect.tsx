import { Popover, Transition } from '@headlessui/react';
import { Fragment, useRef, useState } from 'react';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';
import useOutsideClick from '@/common/hook/useOutsideClick';
import Button from '@/components/base/Button/Button';
import { Icon } from '@/components/base/icon/icon';
import InputRange, { IInputRangeProps, IInputRangeRef } from '@/components/input-range/InputRange';
import BottomSheet, { BottomSheetHandle } from '@/components/modal/BottomSheet';
import BottomSheetFooter from '@/components/modal/BottomSheetFooter';

type IProps = {
    inputRangeProps: IInputRangeProps;
    onChangeValue: (values: [number, number]) => void;
    disabled?: boolean;
};

function IncludeSelect(props: IProps) {
    const { inputRangeProps, onChangeValue } = props;
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const rangeRef = useRef<IInputRangeRef>(null);

    const modalRef = useRef<BottomSheetHandle>(null);

    useOutsideClick(containerRef, () => {
        if (isOpen) {
            setIsOpen(false);
        }
    });

    return (
        <div>
            <Popover className="relative flex-1 max-lg:hidden">
                <div className="" ref={containerRef}>
                    <Popover.Button
                        className={classNames(
                            'inline-flex items-center justify-center focus:bg-none ',
                            'w-full rounded-[12px] bg-backgroundElevation-20 p-3 text-greyScale-20 flex-center-between',
                            isOpen ? 'active-effect' : ''
                        )}
                        onClick={() => {
                            setIsOpen(!isOpen);
                        }}
                    >
                        <>
                            <div className="flex-center">
                                <div className="ml-1 text-body1-regular">{'Budget'}</div>
                            </div>
                            <Icon
                                url={Assets.chevronDownIcon.src}
                                size={16}
                                className="text-greyScale-20 "
                            />
                        </>
                    </Popover.Button>
                    <div className="max-lg:hidden">
                        <Transition
                            show={isOpen}
                            as={Fragment}
                            leave="transition ease-in duration-100"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <Popover.Panel className="absolute left-0 right-0 z-10 mt-1 rounded-[12px] text-greyScale-80 shadow-lg">
                                <div
                                    className={classNames(
                                        'ring-1 ring-black ring-opacity-5',
                                        'focus:outline-none',
                                        'bg-white p-4 shadow-lg',
                                        'rounded-[12px] focus:outline-none'
                                    )}
                                >
                                    <div className="">
                                        <InputRange
                                            ref={rangeRef}
                                            {...inputRangeProps}
                                            onValueChange={inputRangeProps.onValueChange}
                                            formatMinMax={(label) => `$${label}`}
                                        />
                                    </div>
                                    <Button
                                        className="mt-3 w-full bg-primary-blue-500 py-[13px] text-greyScale-0 text-button1-semibold"
                                        onClick={() => {
                                            onChangeValue?.(rangeRef.current?.getRange() || [0, 0]);
                                        }}
                                    >
                                        Show results
                                    </Button>
                                </div>
                            </Popover.Panel>
                        </Transition>
                    </div>
                </div>
            </Popover>

            <div className="hidden max-lg:block">
                <Button
                    className={classNames(
                        'inline-flex items-center justify-center focus:bg-none ',
                        'w-full rounded-[12px] bg-backgroundElevation-20 p-3 text-greyScale-20 flex-center-between',
                        isOpen ? 'active-effect' : ''
                    )}
                    onClick={() => {
                        modalRef.current?.open();
                        setIsOpen(true);
                    }}
                >
                    <div className="flex-center">
                        <div className="ml-1 text-body1-regular">{'Budget'}</div>
                    </div>
                    <Icon
                        url={Assets.chevronDownIcon.src}
                        size={16}
                        className="text-greyScale-20 "
                    />
                </Button>
                <BottomSheet
                    showCloseIcon
                    title="Budget"
                    ref={modalRef}
                    className="z-10 !p-0"
                    onClose={() => {
                        setIsOpen(false);
                    }}
                >
                    <div className="px-4 pt-6">
                        <InputRange
                            ref={rangeRef}
                            {...inputRangeProps}
                            onValueChange={inputRangeProps.onValueChange}
                            formatMinMax={(label) => `$${label}`}
                        />
                    </div>

                    <BottomSheetFooter
                        onClickApply={() => {
                            setIsOpen(false);
                            modalRef.current?.close();
                            const values = [
                                (rangeRef.current?.getRange?.()?.[0] as number) || 0,
                                (rangeRef.current?.getRange?.()?.[1] as number) || 0,
                            ] as [number, number];

                            setTimeout(() => {
                                onChangeValue?.(values);
                            }, 300);
                        }}
                    />
                </BottomSheet>
            </div>
        </div>
    );
}

export default IncludeSelect;
