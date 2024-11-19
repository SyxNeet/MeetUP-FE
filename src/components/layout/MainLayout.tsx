import { CSSProperties, ReactNode } from 'react';

import { classNames } from '@/common/helpers';

import ScrollToTopButton from '../button/ScrollToTopButton';
import SocialButtons from '../button/SocialButtons.';
import Footer from './Footer';
import Header from './Header';

interface IProps {
    children: ReactNode;
    style?: CSSProperties;
    bannerSection?: React.ReactNode;
    className?: string;
}

export function MainLayout({ children, style, bannerSection, className }: IProps) {
    return (
        <div className="relative">
            <Header />
            {bannerSection}
            <div className={classNames('mx-auto w-full max-w-screen-xxl')} style={style}>
                <div
                    className={classNames(
                        'mb-[56px] mt-4 bg-white px-[100px] max-lg:px-4',
                        className
                    )}
                >
                    <ScrollToTopButton />
                    <SocialButtons />
                    {children}
                </div>
            </div>
            <Footer />
        </div>
    );
}
