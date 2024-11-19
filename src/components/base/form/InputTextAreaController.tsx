import { useTranslation } from 'next-i18next';
import React from 'react';
import { Controller } from 'react-hook-form';

import { parseErrorMessage } from '@/common/helpers';

import InputTextArea, { IInputTextAreaProps } from '../Input/InputTextArea';

type InputTextControllerProps = {
    name: string;
    control: any;
} & IInputTextAreaProps;

const InputTextAreaController: React.FC<InputTextControllerProps> = ({
    name,
    control,
    ...rest
}) => {
    const { t } = useTranslation('yup');

    return (
        <Controller
            name={name}
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => {
                const errorMessage = error?.message ? parseErrorMessage(t, error?.message) : '';

                return (
                    <InputTextArea
                        {...rest}
                        value={value}
                        onChange={onChange}
                        error={errorMessage}
                    />
                );
            }}
        />
    );
};

export default InputTextAreaController;
