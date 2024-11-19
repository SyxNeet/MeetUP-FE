import { inRange } from 'lodash';
import React, { useEffect, useMemo } from 'react';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';

import Button from '../base/Button/Button';
import { Icon } from '../base/icon/icon';
export interface ICounterProps {
    max?: number;
    value: number;
    onValueChange: (value: number) => void;
    isDisableMax?: boolean;
}

const Counter = (props: ICounterProps) => {
    const { value: count = 0, onValueChange, max, isDisableMax } = props;

    const number = useMemo(() => {
        if (inRange(count, 0, 10)) return `0${count}`;
        return `${count}`;
    }, [count]);

    const isMinReach = count === 0;
    const isMaxReach = count === max || isDisableMax;

    const handleClickMinus: React.MouseEventHandler<HTMLButtonElement> = (e) => {
        e.stopPropagation();
        if (count > 0) {
            const val = count - 1;
            // setCount(val);
            onValueChange?.(val);
        }
    };

    useEffect(() => {
        if (isMaxReach) {
            onValueChange(count);
        }
    }, [max]);

    const handleClickPlus: React.MouseEventHandler<HTMLButtonElement> = (e) => {
        e.stopPropagation();
        if (isMaxReach) return;
        if (count >= 0) {
            const val = count + 1;
            onValueChange?.(val);
        }
    };
    return (
        <div>
            <div className="flex items-center space-x-[8px]">
                <Button
                    onClick={handleClickMinus}
                    className={classNames(
                        '!h-[32px] !w-[32px] !rounded-[100px] !p-0',
                        'flex flex-center',
                        isMinReach
                            ? 'cursor-default bg-backgroundElevation-20'
                            : 'bg-backgroundElevation-30'
                    )}
                >
                    <Icon
                        url={Assets.minusIcon.src}
                        className={classNames(
                            isMinReach ? 'text-greyScale-10' : 'text-greyScale-80',
                            ''
                        )}
                    />
                </Button>
                <span className="min-w-[15px] text-greyScale-30 text-sub3-semibold">{number}</span>
                <Button
                    onClick={handleClickPlus}
                    className={classNames(
                        '!h-[32px] !w-[32px] !rounded-[100px] !p-0',
                        'flex flex-center',
                        isMaxReach
                            ? 'cursor-default bg-backgroundElevation-20'
                            : 'bg-backgroundElevation-30'
                    )}
                >
                    <Icon
                        url={Assets.plusIcon.src}
                        className={classNames(
                            isMaxReach ? 'text-greyScale-10' : 'text-greyScale-80'
                        )}
                    />
                </Button>
            </div>
        </div>
    );
};

export default Counter;
