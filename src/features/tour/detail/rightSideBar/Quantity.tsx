import { useEffect, useMemo, useState } from 'react';

import { classNames, formatPrice } from '@/common/helpers';
import Counter, { ICounterProps } from '@/components/button/Counter';
import Card, { ICardProps } from '@/components/card/card';
import { IPrice, ITourItem } from '@/features/home/interfaces';
import { useAppDispatch, useAppSelector } from '@/plugins/redux-toolkit/hooks';

import { calculateQuantityItemPrice } from '../../helpers';
import { quantitySelector, setQuantity, totalQuantitySelector } from '../../tour.reducer';

type IProps = {
    cardProps?: ICardProps;
    titleClassName?: string;
    contentClassName?: string;
    data: {
        prices: IPrice[];
        symbol: ITourItem['symbol'];
        max_client: ITourItem['max_client'];
    };
};

const RowItem = (
    props: {
        data: IPrice;
        price: number;
        className?: string;
    } & ICounterProps
) => {
    const { price, className, data, onValueChange, value, ...rest } = props;
    const { name } = data;

    const calculatePrice = useMemo(() => {
        return calculateQuantityItemPrice(data.children, value, price);
    }, [value, price, data.children]);

    return (
        <div className={classNames('flex gap-3 flex-center-between', className)}>
            <div className="flex-1 gap-[12px] flex-center-between">
                <div className="mt-[1px] text-greyScale-20 text-sub3-semibold">{name}</div>
                <div className="text-greyScale-80 text-sub2-semibold">{`${formatPrice(
                    calculatePrice
                )}`}</div>
            </div>
            <Counter value={value} onValueChange={onValueChange} {...rest} />
        </div>
    );
};

function Quantity(props: IProps) {
    const { cardProps, titleClassName, contentClassName, data } = props;
    const { prices, max_client } = data;
    const dispatch = useAppDispatch();
    const total = useAppSelector(totalQuantitySelector);
    const quantity = useAppSelector(quantitySelector);

    const [isDisableMax, setIsDisableMax] = useState(false);

    const handleChangeValue = (id: string) => (value: number) => {
        dispatch(setQuantity({ key: id, value }));
    };

    useEffect(() => {
        if (total >= max_client) {
            setIsDisableMax(true);
        } else {
            setIsDisableMax(false);
        }
    }, [total, max_client]);

    return (
        <Card className="mt-2" {...cardProps}>
            <div>
                <div
                    className={classNames(
                        'flex justify-between border-b-[1px] border-greyScale-5 pb-2',
                        titleClassName
                    )}
                >
                    <span className="text-greyScale-80 text-sub2-semibold">Quantity</span>
                    <span className="text-greyScale-30 text-body2-regular">
                        Please select at most is {max_client}
                    </span>
                </div>
                <div className={classNames('mt-[15px] flex flex-col gap-2', contentClassName)}>
                    {prices.map((item) => {
                        return (
                            <RowItem
                                data={item}
                                price={item.price}
                                key={item.id}
                                onValueChange={handleChangeValue(item.id)}
                                isDisableMax={isDisableMax}
                                value={quantity[item.id]}
                            />
                        );
                    })}
                </div>
            </div>
        </Card>
    );
}

export default Quantity;
