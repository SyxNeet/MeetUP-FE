import { toNumber } from 'lodash';

import { classNames, formatPrice } from '@/common/helpers';
import { IGift } from '@/common/interfaces';
import Image from '@/components/base/Image';
import TooltipText from '@/components/tooltip/TooltipText';
type IProps = {
    data: IGift;
    className?: string;
};

export const GiftItem = (props: IProps) => {
    const { price, images, description, name } = props.data;
    return (
        <div className="h-full rounded-[12px] bg-backgroundElevation-5 shadow-sm">
            <div
                className={classNames(
                    'rounded-[12px] p-[2px] shadow-xs',
                    'h-full max-w-[162px]',
                    props.className
                )}
            >
                <div
                    className={classNames(
                        'bg-greyScale-5',
                        'relative flex items-center overflow-hidden rounded-[10px] ',
                        'flex flex-center'
                    )}
                >
                    {/* Replace with your actual image source */}
                    <Image
                        src={images?.[0]?.preview || ''}
                        width={162}
                        height={162}
                        alt=""
                        className="aspect-square h-full w-full min-w-[162px] object-contain"
                        draggable={false}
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
                        {formatPrice(toNumber(price))}
                    </div>
                </div>

                <div className="mt-2 px-2 text-left">
                    <TooltipText
                        text={name}
                        className={'!line-clamp-3 text-greyScale-80 text-sub2-semibold'}
                    />
                    <div
                        className="mt-[2px] line-clamp-3 text-greyScale-30 text-body2-regular"
                        dangerouslySetInnerHTML={{ __html: description }}
                    />
                </div>
            </div>
        </div>
    );
};
