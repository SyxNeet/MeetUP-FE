'use client';
// components/Button.tsx
import React from 'react';

import { classNames } from '@/common/helpers';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    className?: string;
    leftIcon?: React.ReactNode;
    rightIcon?: React.ReactNode;
    presetType?: keyof typeof preset;
}

const preset = {
    primary: {
        className: 'bg-primary-blue-500 text-button2-semibold text-white',
    },
    secondary: {
        className:
            'bg-backgroundElevation-30 text-button2-semibold text-greyScale-30 hover:bg-primary-blue-100',
    },
    default: {
        className: '',
    },
};

const Button: React.FC<ButtonProps> = ({
    children,
    className,
    leftIcon,
    rightIcon,
    presetType = 'default',
    ...rest
}) => {
    const mergedClassNames = classNames(
        'px-3 py-3',
        'flex items-center justify-center',
        'border border-transparent',
        'rounded-[12px]',
        'focus:outline-none h-fit',
        'transition duration-300',
        preset[presetType].className,
        className
    );

    return (
        <button className={mergedClassNames} {...rest}>
            {leftIcon && <div className="mr-2 flex flex-center">{leftIcon}</div>}
            {children}
            {rightIcon && <div className="ml-2 flex flex-center">{rightIcon}</div>}
        </button>
    );
};

export default Button;
