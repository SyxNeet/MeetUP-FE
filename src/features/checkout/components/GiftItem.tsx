import { classNames, formatPrice } from '@/common/helpers';
import { IGift } from '@/common/interfaces';
import Image from '@/components/base/Image';
import Counter, { ICounterProps } from '@/components/button/Counter';
import TooltipText from '@/components/tooltip/TooltipText';

export type IProps = {
    data: IGift;
    counterProps: ICounterProps;
};

function GiftItem(props: IProps) {
    const { data, counterProps } = props;
    const { images, price, name, description } = data;

    const { isDisableMax, value } = counterProps;

    const isDisable = !value && isDisableMax;

    return (
        <div className="rounded-[12px] bg-backgroundElevation-5 ">
            <div className={classNames('flex items-start p-[2px]', isDisable ? 'opacity-40' : '')}>
                <div
                    className={classNames(
                        'bg-greyScale-5',
                        'relative flex items-center rounded-[10px]'
                    )}
                >
                    <Image
                        src={images?.[0]?.preview}
                        width={125}
                        height={125}
                        alt=""
                        className="aspect-square h-full max-h-[125px] w-full min-w-[125px] max-w-[125px] rounded-[10px] object-cover"
                    />
                    <div
                        className={classNames(
                            'text-primary-blue-600 text-price1-semibold',
                            ' rounded-[6px] px-2 py-[6px]',
                            'absolute bottom-[8px] right-[8px]',
                            'bg-greyScale-0',
                            'bg-white'
                        )}
                    >
                        {formatPrice(price)}
                    </div>
                </div>

                <div className="flex flex-col justify-between px-2">
                    <div>
                        <TooltipText
                            text={name}
                            className="line-clamp-3 text-greyScale-80 text-sub1-semibold"
                            disable={isDisable}
                        />

                        <TooltipText
                            text={description}
                            className="mt-[2px] line-clamp-3 text-greyScale-30 text-body2-regular"
                            disable={isDisable}
                        />
                    </div>

                    <div>
                        <Counter {...counterProps} />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default GiftItem;
