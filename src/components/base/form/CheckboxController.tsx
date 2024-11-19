import { Control } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { parseErrorMessage } from '@/common/helpers';
import SimpleCheckboxItem, { ICheckboxProps } from '@/components/list-item/SimpleCheckboxItem';
import { Controller } from '@/plugins/hook-form';

type IDateSelectControllerProps = {
    control: Control<any>;
    name: string;
} & Partial<ICheckboxProps>;

function CheckboxController(props: IDateSelectControllerProps) {
    const { name, control, ...rest } = props;
    const { t } = useTranslation('yup');

    return (
        <Controller
            name={name}
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => {
                const errorMessage = error?.message ? parseErrorMessage(t, error?.message) : '';

                return (
                    <div>
                        <SimpleCheckboxItem
                            checked={value}
                            onCheck={onChange}
                            label={rest.label || ''}
                            {...rest}
                            error={errorMessage}
                        />
                    </div>
                );
            }}
        />
    );
}

export default CheckboxController;
