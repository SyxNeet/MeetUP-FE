import { ChangeEventHandler, InputHTMLAttributes, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';

import Image from '../base/Image';

export interface ICheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
    checked: boolean;
    label: string;
    className?: string;
    onCheck?: (check?: boolean) => void;
    error?: string;
}

const SimpleCheckboxItem = (props: ICheckboxProps) => {
    const { label, checked, className, onCheck, error, ...rest } = props;
    const [elementId, setElementId] = useState('');

    useEffect(() => {
        setElementId(uuidv4());
    }, []);
    const handleItemClick = () => {
        onCheck?.(!checked);
    };
    const handleCheckboxClick: ChangeEventHandler<HTMLInputElement> = (e) => {
        e.stopPropagation();
    };
    return (
        <div className="relative">
            <div
                className={classNames(
                    'relative flex w-full !cursor-pointer items-start gap-2 text-black',
                    className
                )}
                onClick={handleItemClick}
            >
                <div className="relative h-[20px]">
                    <input
                        {...rest}
                        className={classNames(
                            'peer relative h-[20px] w-[20px] shrink-0 appearance-none rounded-[4px] border-2 border-greyScale-10 bg-white',
                            'focus:outline-none focus:ring-offset-0 ',
                            'checked:border-0 checked:bg-primary-blue-500',
                            'disabled:border-steel-400 disabled:bg-steel-400',
                            'cursor-pointer',
                            error ? '!border-error' : ''
                        )}
                        checked={checked}
                        type="checkbox"
                        id={elementId}
                        onChange={handleCheckboxClick}
                    />
                    <span
                        className={classNames(
                            'pointer-events-none absolute hidden h-[20px] w-[20px] stroke-white outline-none peer-checked:block peer-checked:opacity-100',
                            'left-[1px] top-[1px] !cursor-pointer'
                        )}
                    >
                        <Image
                            src={Assets.checkSuccessIcon}
                            alt=""
                            width={18}
                            height={18}
                            className="max-h-[18px] min-w-[18px]"
                        />
                    </span>
                </div>
                <label
                    htmlFor={elementId}
                    className={classNames(
                        '!cursor-pointer select-none self-center overflow-ellipsis !leading-[20px] text-body2-regular',
                        error ? 'text-error' : 'text-greyScale-40'
                    )}
                    onClick={(e) => e.stopPropagation()}
                >
                    {label}
                </label>
            </div>
        </div>
    );
};

export default SimpleCheckboxItem;
