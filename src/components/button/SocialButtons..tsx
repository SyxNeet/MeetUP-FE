import Link from 'next/link';

import { Assets } from '@/assets';
import { ContactInfo } from '@/common/constants';

import { Icon } from '../base/icon/icon';

const SocialButtons: React.FC = () => {
    return (
        <div className="fixed bottom-[65px] right-[7px] z-[100] md:bottom-[80px] md:right-[33px]">
            <div className="flex flex-col gap-2">
                <Link href={ContactInfo.WHATSAPP_LINK} target="__blank">
                    <div className="h-[40px] rounded-[12px] bg-primary-blue-500 p-[10px]">
                        <Icon url={Assets.whatsappIcon.src} size={20} className="text-white" />
                    </div>
                </Link>
                <Link href={`${ContactInfo.INSTAGRAM}`} target="__blank">
                    <div className="h-[40px] rounded-[12px] bg-primary-blue-500 p-[10px]">
                        <Icon url={Assets.instagramIcon.src} size={20} className="text-white" />
                    </div>
                </Link>
            </div>
        </div>
    );
};

export default SocialButtons;
