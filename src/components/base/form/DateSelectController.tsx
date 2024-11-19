import { Control } from 'react-hook-form';

import DateSelect, { IDateSelectProps } from '@/components/select/DateSelect';
import { Controller } from '@/plugins/hook-form';

type IDateSelectControllerProps = {
    control: Control<any>;
    name: string;
} & Partial<IDateSelectProps>;

function DateSelectController(props: IDateSelectControllerProps) {
    const { name, control, ...rest } = props;

    return (
        <Controller
            name={name}
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
                <div>
                    <DateSelect
                        {...rest}
                        onValueChange={onChange}
                        value={value}
                        unavailableDates={rest.unavailableDates || []}
                    />
                    {error?.message && (
                        <div className="text-error text-caption-regular">{error?.message}</div>
                    )}
                </div>
            )}
        />
    );
}

export default DateSelectController;
