// hooks/useWindowSize.ts
import { useEffect, useState } from 'react';

interface WindowSize {
    width: number | undefined;
    height: number | undefined;
    isMobile: boolean | undefined;
}

const useWindowSize = (): WindowSize => {
    const [windowSize, setWindowSize] = useState<WindowSize>({
        width: undefined,
        height: undefined,
        isMobile: undefined,
    });

    useEffect(() => {
        // Handler to call on window resize
        const handleResize = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            const isMobile = width < 768;

            setWindowSize({
                width,
                height,
                isMobile,
            });
        };

        // Add event listener
        window.addEventListener('resize', handleResize);

        // Call handler right away so state gets updated with initial window size
        handleResize();

        // Remove event listener on cleanup
        return () => window.removeEventListener('resize', handleResize);
    }, []); // Empty array ensures that effect is only run on mount and unmount

    return windowSize;
};

export default useWindowSize;
