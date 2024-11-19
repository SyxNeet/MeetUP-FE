import React, { forwardRef, useImperativeHandle, useState } from 'react';

import { classNames } from '@/common/helpers';

import styles from './loading.module.css';

interface LoadingProps {
    className?: string;
    isLoading?: boolean;
    size?: number;
    children?: (isLoading: boolean) => React.ReactNode;
}

export interface LoadingRef {
    isLoading: boolean;
    showLoading: () => void;
    hideLoading: () => void;
}

// Use forwardRef to allow the parent component to access the isLoading state
const Loading = forwardRef<LoadingRef, LoadingProps>(
    ({ className, isLoading: isLoadingProps, size, children }, ref) => {
        const [isLoading, setIsLoading] = useState(!!isLoadingProps);

        useImperativeHandle(
            ref,
            () => ({
                isLoading,
                showLoading: () => {
                    setIsLoading(true);
                },
                hideLoading: () => {
                    setIsLoading(false);
                },
            }),
            [isLoading]
        );

        return (
            <>
                <div
                    className={classNames('mx-auto', className, isLoading ? styles.loading : '')}
                    style={{
                        width: size,
                        height: size,
                    }}
                />
                {children?.(isLoading)}
            </>
        );
    }
);

Loading.displayName = 'Loading'; // Add a display name for debugging purposes

export default Loading;
