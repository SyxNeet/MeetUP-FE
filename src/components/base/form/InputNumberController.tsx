import { useTranslation } from 'next-i18next';
import React from 'react';
import { Controller } from 'react-hook-form';

import { parseErrorMessage } from '@/common/helpers';

import InputPhone, { IInputPhoneProps } from '../Input/InputPhone';

type InputTextControllerProps = {
    name: string;
    control: any;
} & IInputPhoneProps;

const InputNumberController: React.FC<InputTextControllerProps> = ({ name, control, ...rest }) => {
    const { t } = useTranslation('yup');
    return (
        <Controller
            name={name}
            control={control}
            render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => {
                const errorMessage = error?.message ? parseErrorMessage(t, error?.message) : '';
                return (
                    <InputPhone
                        {...rest}
                        value={value}
                        onChange={onChange}
                        onBlur={onBlur}
                        error={errorMessage}
                    />
                );
            }}
        />
    );
};

export default InputNumberController;
