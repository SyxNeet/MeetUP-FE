'use client';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Tooltip as ReactTooltip } from 'react-tooltip';

import { classNames, createUUID } from '@/common/helpers';

interface TooltipTextProps {
    className?: string;
    disable?: boolean;
    text: string;
}

const TooltipText: React.FC<TooltipTextProps> = ({ className, disable, text }) => {
    const [isOverflowing, setIsOverflowing] = useState<boolean>(false);
    const textRef = useRef<HTMLDivElement | null>(null);
    const [isOpenTooltip, setIsOpenTooltip] = useState(false);

    useEffect(() => {
        const checkOverflow = () => {
            if (textRef.current) {
                const { scrollHeight, clientHeight } = textRef.current;
                setIsOverflowing(scrollHeight > clientHeight);
            }
        };

        checkOverflow();

        window?.addEventListener?.('resize', checkOverflow);
        return () => window.removeEventListener('resize', checkOverflow);
    }, [text]);

    const id = useMemo(() => {
        return createUUID();
    }, []);

    return (
        <>
            <p
                ref={textRef}
                className={classNames(
                    'line-clamp-3 cursor-default overflow-hidden break-words',
                    className
                )}
                data-tooltip-id={id}
                onMouseEnter={() => {
                    if (!isOverflowing || disable) return;
                    setIsOpenTooltip(true);
                }}
                onMouseLeave={() => {
                    setIsOpenTooltip(false);
                }}
            >
                {text}
            </p>
            <ReactTooltip
                id={id}
                place="bottom"
                variant="info"
                content={text}
                className={'z-10 max-w-[350px] !rounded-[10px] !bg-primary-blue-700'}
                isOpen={isOpenTooltip}
            />
        </>
    );
};

export default TooltipText;
