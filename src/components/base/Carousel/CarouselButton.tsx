import React from 'react';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';

import Button from '../Button/Button';
import { Icon } from '../icon/icon';

type PropType = {
    onClickPrev: () => void;
    onClickNext: () => void;
    canScrollPrev?: boolean;
    canScrollNext?: boolean;
    buttonSize?: number;
    alwayShowButton?: boolean;
    className?: string;
};

export const CarouselButton: React.FC<PropType> = (props) => {
    const {
        onClickNext,
        onClickPrev,
        canScrollPrev = true,
        canScrollNext = true,
        buttonSize,
        alwayShowButton,
        className,
    } = props;

    return (
        <div
            className={classNames(
                'transition-all duration-300',
                alwayShowButton ? 'opacity-0 group-hover:opacity-100' : ''
            )}
        >
            {canScrollPrev && (
                <Button
                    className="absolute left-0 top-[50%] h-fit translate-y-[-50%]"
                    onClick={onClickPrev}
                >
                    <div className=" ">
                        <div
                            className={classNames(
                                'h-fit rounded-full bg-white text-black opacity-60 hover:opacity-100',
                                className
                            )}
                            style={{
                                maxHeight: buttonSize,
                            }}
                        >
                            <Icon url={Assets.arrowLeftIcon.src} size={buttonSize} />
                        </div>
                    </div>
                </Button>
            )}
            {canScrollNext && (
                <Button
                    className="0 group absolute right-0 top-[50%] translate-y-[-50%]"
                    onClick={onClickNext}
                >
                    <div className="relative">
                        <div
                            className={classNames(
                                'h-fit rounded-full bg-white text-black opacity-60 hover:opacity-100',
                                className
                            )}
                            style={{
                                maxHeight: buttonSize,
                            }}
                        >
                            <Icon url={Assets.arrowRightIcon.src} size={buttonSize} />
                        </div>
                    </div>
                </Button>
            )}
        </div>
    );
};
