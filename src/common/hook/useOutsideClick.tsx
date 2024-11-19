import { useEffect } from 'react';

function useOutsideClick(
    ref: React.RefObject<HTMLElement>,
    // eslint-disable-next-line no-unused-vars
    callback: (e: MouseEvent) => void
): void {
    useEffect(() => {
        /**
         * Alert if clicked on outside of element
         */
        function handleClickOutside(event: MouseEvent) {
            if (ref.current && !ref.current.contains(event.target as Node)) {
                typeof callback === 'function' && callback(event);
            }
        }
        // Bind the event listener
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            // Unbind the event listener on clean up
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [ref, callback]);
}

export default useOutsideClick;
