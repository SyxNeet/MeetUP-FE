'use client';
import Link from 'next/link';
import React from 'react';

import { Assets } from '@/assets';
import { ContactInfo } from '@/common/constants';
import Button from '@/components/base/Button/Button';
import Image from '@/components/base/Image';

import DownloadAppMobile from './DownloadAppMobile';

const HomeBanner = () => {
    const [imageWidth, setImageWidth] = React.useState<number>(1400);
    const imageContainerRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        const handleResize = () => {
            const _imageWidth = imageContainerRef.current?.offsetWidth || 0;
            setImageWidth(_imageWidth);
        };

        // Initial width set
        handleResize();

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const buttonWidth = React.useMemo(() => {
        return (200 / 1400) * imageWidth;
    }, [imageWidth]);

    return (
        <div className="mt-[56px] max-lg:mt-[32px]">
            <div className="relative max-md:hidden" ref={imageContainerRef}>
                <Image src={Assets.homeBanner} width={2000} height={1000} alt="" />

                <div className="absolute bottom-[10%] right-[10%] flex gap-[4%]">
                    <Link href={ContactInfo.GOOGLE_PLAY} target="__blank">
                        <Image
                            src={Assets.googlePlay}
                            alt="google play"
                            width={buttonWidth}
                            className="max-w-[100%]"
                            height={60}
                        />
                    </Link>

                    <Link href={ContactInfo.APPLE} target="__blank">
                        <Button className="!px-0 !py-0">
                            <Image
                                src={Assets.appStore}
                                alt="app store"
                                width={buttonWidth}
                                height={60}
                            />
                        </Button>
                    </Link>
                </div>
            </div>
            <div className="md:hidden">
                <DownloadAppMobile />
            </div>
        </div>
    );
};

export default HomeBanner;
