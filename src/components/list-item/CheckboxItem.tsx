import { ChangeEventHandler, InputHTMLAttributes, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';

import Image from '../base/Image';

interface IProps extends InputHTMLAttributes<HTMLInputElement> {
    checked: boolean;
    label: string;
    className?: string;
    onCheck?: (check?: boolean) => void;
}

function CheckboxItem(props: IProps) {
    const { checked, label, className, onCheck, ...rest } = props;

    const [elementId, setElementId] = useState('');

    useEffect(() => {
        setElementId(uuidv4());
    }, []);

    const handleItemClick = () => {
        onCheck?.(checked);
    };

    const handleCheckboxClick: ChangeEventHandler<HTMLInputElement> = (e) => {
        e.stopPropagation();
    };

    return (
        <div
            className={classNames(
                'relative overflow-hidden bg-backgroundElevation-20',
                'cursor-pointer',
                'border-[1.5px]',
                checked ? 'border-primary-blue-500' : 'border-backgroundElevation-20',
                'flex-center',
                className
            )}
            style={{ borderRadius: '12px' }}
            onClick={handleItemClick}
        >
            <div
                className={classNames(
                    'absolute left-0 top-0 flex rounded-br-[4px] pl-[1px] pt-[1px] flex-center',
                    checked ? 'bg-primary-blue-500' : 'bg-transparent',
                    'transition-all'
                )}
            >
                <div className="relative flex">
                    <input
                        type="checkbox"
                        checked={checked}
                        onChange={handleCheckboxClick}
                        className={classNames(
                            "before:content[''] peer relative h-[18px] w-[18px] cursor-pointer appearance-none rounded-md border",
                            checked ? 'border-primary-blue-500' : 'border-backgroundElevation-20',
                            'transition-all'
                        )}
                        id={elementId}
                        {...rest}
                    />
                    <span className="pointer-events-none absolute left-2/4 top-2/4 -translate-x-2/4 -translate-y-2/4 text-primary-blue-500 opacity-0 transition-opacity peer-checked:opacity-100">
                        <Image
                            src={Assets.checkSuccessIcon}
                            alt=""
                            width={30}
                            height={30}
                            className="min-w-[14px]"
                        />
                    </span>
                </div>
            </div>
            <label
                htmlFor={elementId}
                className="cursor-pointer  select-none py-[14px] text-greyScale-30 text-button2-semibold"
                onClick={(e) => e.stopPropagation()}
            >
                {label}
            </label>
        </div>
    );
}

export default CheckboxItem;
