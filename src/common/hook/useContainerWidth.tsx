import React from 'react';

export const useContainerWidth = (props?: { deps?: React.DependencyList }) => {
    const { deps = [] } = props || {};
    const containerRef = React.useRef<HTMLDivElement>(null);
    const [maxWidth, setMaxWidth] = React.useState<number | undefined>(0);

    React.useEffect(() => {
        const calculate = () => {
            if (containerRef.current) {
                const maxWidthValue = containerRef.current.clientWidth;
                setMaxWidth(maxWidthValue);
            }
        };
        calculate();
    }, deps);

    return { maxWidth, containerRef };
};
