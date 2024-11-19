import 'cleave.js/dist/addons/cleave-phone.jp';

import Cleave from 'cleave.js/react';
import { ChangeEventHandler, FocusEventHandler, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

import { classNames } from '@/common/helpers';

export type IInputPhoneProps = {
    value?: string;
    label: string;
    placeholder: string;
    disabled?: boolean;
    required?: boolean;
    error?: string;
    onChange?: ChangeEventHandler<HTMLInputElement>;
    onBlur?: FocusEventHandler<HTMLInputElement>;
    className?: string;
};

export default function InputPhone({
    value,
    label,
    placeholder = '',
    required = false,
    disabled = false,
    onChange,
    onBlur,
    error,
    className,
}: IInputPhoneProps) {
    const [elementId, setElementId] = useState('');

    useEffect(() => {
        setElementId(uuidv4());
    }, []);

    return (
        <div className={classNames('relative w-full', className)}>
            <label
                htmlFor={elementId}
                className={classNames('mb-2', 'text-greyScale-40 text-label1-medium')}
            >
                {label} {required ? <span className="text-error">*</span> : ''}
            </label>
            <Cleave
                id={elementId}
                className={classNames(
                    'w-full rounded-[10px] border py-2',
                    'bg-backgroundElevation-30 text-greyScale-80',
                    'border-none text-inputField',
                    'focus:outline-none focus:ring-[1.5px]',
                    error
                        ? 'ring-[1.5px] !ring-error'
                        : 'focus:border-primary-blue-500 focus:ring-primary-blue-500',
                    'px-4'
                )}
                options={{
                    blocks: [3, 4, 4],
                    numericOnly: true,
                }}
                type="text"
                value={value}
                placeholder={placeholder}
                onChange={onChange}
                onBlur={onBlur}
                disabled={disabled}
            />
            {error && (
                <span
                    className={classNames(
                        'absolute left-0 top-full text-[14px] leading-[21px] text-error'
                    )}
                >
                    {error}
                </span>
            )}
        </div>
    );
}
