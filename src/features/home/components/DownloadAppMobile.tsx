'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { Assets } from '@/assets';
import { ContactInfo } from '@/common/constants';
import Button from '@/components/base/Button/Button';

const DownloadAppMobile = () => {
    return (
        <div className="relative">
            <Image
                src={Assets.downloadAppMobileBg}
                width={1000}
                height={1300}
                alt=""
                className="aspect-[451/675] max-md:w-full"
            />

            <div className="absolute bottom-[12px] left-0 right-0 flex gap-[8px] px-2 flex-center">
                <Link href={ContactInfo.GOOGLE_PLAY} target="__blank">
                    <Image
                        src={Assets.googlePlay}
                        alt="google play"
                        className="max-w-[100%] "
                        width={200}
                        height={60}
                    />
                </Link>

                <Link href={ContactInfo.APPLE} target="__blank">
                    <Button className="!px-0 !py-0">
                        <Image src={Assets.appStore} alt="app store" width={200} height={60} />
                    </Button>
                </Link>
            </div>
        </div>
    );
};

export default DownloadAppMobile;
