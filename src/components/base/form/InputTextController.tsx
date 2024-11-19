import { useTranslation } from 'next-i18next';
import React, { forwardRef } from 'react';
import { Controller } from 'react-hook-form';

import { parseErrorMessage } from '@/common/helpers';

import { IIConProps } from '../icon/icon';
import InputText, { IInputProps } from '../Input/InputText';

type InputTextControllerProps = {
    name: string;
    control: any;
    label?: string;
    placeholder?: string;
    disabled?: boolean;
    required?: boolean;
    error?: string;
    maxLength?: number;
    leftIconProps?: IIConProps;
    rightIconProps?: IIConProps;
    className?: string;
} & IInputProps;

const InputTextController = forwardRef<HTMLInputElement, InputTextControllerProps>(
    (
        {
            name,
            control,
            label,
            placeholder = '',
            disabled = false,
            required = false,
            maxLength,
            leftIconProps,
            rightIconProps,
            className,
            ...rest
        },
        ref
    ) => {
        const { t } = useTranslation('yup');

        return (
            <Controller
                name={name}
                control={control}
                render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => {
                    const errorMessage = error?.message ? parseErrorMessage(t, error?.message) : '';
                    return (
                        <InputText
                            ref={ref}
                            {...rest}
                            value={value}
                            onChange={onChange}
                            onBlur={(event) => {
                                onBlur();
                                rest?.onBlur?.(event);
                            }}
                            label={label}
                            placeholder={placeholder}
                            disabled={disabled}
                            required={required}
                            error={errorMessage}
                            maxLength={maxLength}
                            leftIconProps={leftIconProps}
                            rightIconProps={rightIconProps}
                            className={className}
                        />
                    );
                }}
            />
        );
    }
);
InputTextController.displayName = 'InputTextController';
export default InputTextController;
