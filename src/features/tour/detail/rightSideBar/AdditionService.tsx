import { useEffect, useState } from 'react';

import { classNames, formatPrice } from '@/common/helpers';
import Counter, { ICounterProps } from '@/components/button/Counter';
import Card, { ICardProps } from '@/components/card/card';
import { IExtraService } from '@/features/home/interfaces';
import { useAppDispatch, useAppSelector } from '@/plugins/redux-toolkit/hooks';

import {
    additionalServiceSelector,
    removeAdditionalService,
    setAdditionalService,
    totalAdditionalSelector,
    totalQuantitySelector,
} from '../../tour.reducer';

type IProps = {
    cardProps?: ICardProps;
    titleClassName?: string;
    data: {
        extra_service: IExtraService[];
        max_client: number;
    };
};

const RowItem = (
    props: { title: string; description: string; className?: string } & ICounterProps
) => {
    const { title, description, className, onValueChange, ...rest } = props;
    return (
        <div className={classNames('flex gap-2 flex-center-between', className)}>
            <div className="">
                <div className="mt-[1px] text-greyScale-80 text-sub3-semibold">{title}</div>
                <div className="mt-[2px] text-greyScale-30 text-body2-regular">{description}</div>
            </div>
            <Counter onValueChange={onValueChange} {...rest} />
        </div>
    );
};

function AdditionalService(props: IProps) {
    const { cardProps, titleClassName, data } = props;
    const { extra_service } = data;
    const max = useAppSelector(totalQuantitySelector);
    const total = useAppSelector(totalAdditionalSelector);
    const additionalService = useAppSelector(additionalServiceSelector);
    const dispatch = useAppDispatch();
    const [isDisableMax, setIsDisableMax] = useState(false);

    const handleChangeValue = (id: string) => (value: number) => {
        dispatch(setAdditionalService({ key: id, value }));
    };

    useEffect(() => {
        if (total === max) {
            setIsDisableMax(true);
        } else if (total > max) {
            dispatch(removeAdditionalService());
        } else {
            setIsDisableMax(false);
        }
    }, [total, max]);

    return (
        <Card className="mt-2" {...cardProps}>
            <div>
                <div
                    className={classNames(
                        'flex justify-between border-b-[1px] border-greyScale-5 pb-2',
                        titleClassName
                    )}
                >
                    <span className="text-greyScale-80 text-sub2-semibold">Additional service</span>
                    <span className="text-greyScale-30 text-body2-regular">
                        Please select at most is {max}
                    </span>
                </div>
                <div className="mt-[15px] ">
                    {extra_service.map((item, index) => {
                        return (
                            <RowItem
                                title={item.name}
                                description={`Add ${formatPrice(item.price)} per guests`}
                                className={index !== 0 ? 'mt-2' : ''}
                                key={item.id}
                                onValueChange={handleChangeValue(item.id)}
                                isDisableMax={isDisableMax}
                                value={additionalService[item.id]}
                            />
                        );
                    })}
                </div>
            </div>
        </Card>
    );
}

export default AdditionalService;
