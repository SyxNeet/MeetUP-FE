import {
    ChangeEventHandler,
    FocusEventHandler,
    forwardRef,
    KeyboardEventHandler,
    useEffect,
    useState,
} from 'react';
import { v4 as uuidv4 } from 'uuid';

import { classNames } from '@/common/helpers';

import { Icon, IIConProps } from '../icon/icon';

export type IInputProps = {
    value?: string;
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    error?: string;
    maxLength?: number;
    leftIconProps?: IIConProps;
    rightIconProps?: IIConProps;
    onChange?: ChangeEventHandler<HTMLInputElement>;
    onBlur?: FocusEventHandler<HTMLInputElement>;
    onKeydown?: KeyboardEventHandler<HTMLInputElement>;
    className?: string;
    labelClassName?: string;
};

const InputText = forwardRef<HTMLInputElement, IInputProps>(
    (
        {
            value,
            label,
            placeholder = '',
            required = false,
            disabled = false,
            onChange,
            onBlur,
            error,
            maxLength,
            leftIconProps,
            rightIconProps,
            className,
            onKeydown,
            labelClassName,
        }: IInputProps,
        ref
    ) => {
        const [elementId, setElementId] = useState('');

        useEffect(() => {
            setElementId(uuidv4());
        }, []);

        return (
            <div className={classNames(className)}>
                <label
                    htmlFor={elementId}
                    className={classNames(
                        'mb-2',
                        'text-greyScale-40 text-label1-medium',
                        labelClassName
                    )}
                >
                    {label} {required ? <span className="text-error">*</span> : ''}
                </label>
                <div className="relative w-full">
                    <input
                        ref={ref}
                        id={elementId}
                        className={classNames(
                            'w-full rounded-[10px] border  py-2',
                            'bg-backgroundElevation-30 text-greyScale-30',
                            'border-none text-inputField',
                            'focus:outline-none focus:ring-[1.5px]',
                            error
                                ? 'ring-[1.5px] !ring-error'
                                : 'focus:border-primary-blue-500 focus:ring-primary-blue-500',
                            rightIconProps ? 'pr-10' : 'pr-4',
                            leftIconProps ? 'pl-10' : 'pl-4'
                        )}
                        type="text-inputField"
                        value={value}
                        placeholder={placeholder}
                        onChange={onChange}
                        onBlur={onBlur}
                        disabled={disabled}
                        maxLength={maxLength}
                        onKeyDown={onKeydown}
                    />
                    {leftIconProps && (
                        <div
                            className="absolute inset-y-0 left-0 z-[10] flex items-center pl-3 text-greyScale-20 "
                            onClick={leftIconProps.onClick}
                        >
                            <Icon {...leftIconProps} />
                        </div>
                    )}
                    {rightIconProps && (
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3 text-greyScale-20">
                            <Icon {...rightIconProps} />
                        </div>
                    )}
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
            </div>
        );
    }
);
InputText.displayName = 'InputText';
export default InputText;
