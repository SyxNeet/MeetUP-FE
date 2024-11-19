import { useMemo, useRef, useState } from 'react';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';
import { IOption } from '@/common/interfaces';
import Button from '@/components/base/Button/Button';
import { Icon } from '@/components/base/icon/icon';
import BottomSheet, { BottomSheetHandle } from '@/components/modal/BottomSheet';
import { IMultiSelectProps } from '@/components/select/MultipleSelect';

import BottomSheetFooter from './BottomSheetFooter';

interface IProps extends IMultiSelectProps {}

const MultipleSelectModal = (props: IProps) => {
    const {
        values,
        options,
        onChangeOption,
        label,
        renderOptionItem,
        listBoxClassName,
        topComponent,
    } = props;

    const modalRef = useRef<BottomSheetHandle>(null);
    const [isOpen, setIsOpen] = useState(false);

    const initialSelectedOptions = useMemo(() => {
        return options?.filter?.((item) => values?.includes(`${item.value}`)) || [];
    }, [values, options]);

    const [selectedOptions, setSelectedOptions] = useState<IOption[]>(initialSelectedOptions);

    return (
        <div>
            <Button
                className={classNames(
                    'inline-flex items-center justify-center focus:bg-none ',
                    'w-full rounded-[12px] bg-backgroundElevation-20 p-3 text-greyScale-20 flex-center-between',
                    isOpen ? 'active-effect' : ''
                )}
                onClick={() => {
                    modalRef.current?.open();
                    setSelectedOptions(initialSelectedOptions);
                    setIsOpen(true);
                }}
            >
                <div className="flex-center">
                    <div className="ml-1 text-body1-regular">{label}</div>
                </div>
                <Icon url={Assets.chevronDownIcon.src} size={16} className="text-greyScale-20 " />
            </Button>
            <BottomSheet
                showCloseIcon
                title={label}
                ref={modalRef}
                className="!p-0"
                onClose={() => {
                    setIsOpen(false);
                }}
            >
                <div className="px-4 pt-6">
                    <div className="w-full">
                        {topComponent}
                        <div className={listBoxClassName}>
                            {options.map((item) => {
                                const isSelected = selectedOptions
                                    ?.map((item) => item.value)
                                    ?.includes(item.value);
                                return (
                                    <div
                                        key={JSON.stringify(item.value)}
                                        onClick={() => {
                                            if (isSelected) {
                                                const newOptions = selectedOptions.filter(
                                                    (option) => option.value !== item.value
                                                );
                                                setSelectedOptions(newOptions);
                                            } else {
                                                setSelectedOptions([...selectedOptions, item]);
                                            }
                                        }}
                                    >
                                        {renderOptionItem?.(item, {
                                            active: false,
                                            selected: isSelected,
                                        })}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                <BottomSheetFooter
                    onClickApply={() => {
                        modalRef.current?.close();
                        setIsOpen(false);

                        setTimeout(() => {
                            onChangeOption?.(selectedOptions.map((item) => item.value));
                        }, 300);
                    }}
                />
            </BottomSheet>
        </div>
    );
};

export default MultipleSelectModal;
