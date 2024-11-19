import { useEffect, useState } from 'react';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';

import Button from '../base/Button/Button';
import { Icon } from '../base/icon/icon';

const ScrollToTopButton: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    // Show or hide the button based on scroll position
    const toggleVisibility = () => {
        if (window.scrollY > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    // Scroll the window to the top
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth',
        });
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => {
            window.removeEventListener('scroll', toggleVisibility);
        };
    }, []);

    return (
        <Button
            onClick={scrollToTop}
            className={classNames(
                `bg-white-500 !border-1 fixed bottom-4 right-[7px] rounded-full !border-greyScale-5 p-2 shadow-lg transition-opacity`,
                'right-[7px] md:right-[33px]',
                isVisible ? 'opacity-100' : 'opacity-0',
                'group z-[100] bg-white !p-[10px] transition-colors duration-150 ease-in-out hover:bg-primary-blue-500'
            )}
        >
            <Icon
                url={Assets.arrowTopIcon.src}
                size={20}
                className="text-black group-hover:text-white"
            />
        </Button>
    );
};

export default ScrollToTopButton;
