import Link from 'next/link';

import { Assets } from '@/assets';
import Button from '@/components/base/Button/Button';
import { Icon } from '@/components/base/icon/icon';
import Image from '@/components/base/Image';
interface IProps {
    type?: string;
    paymentLink?: string;
}
function Buttons(props: IProps) {
    const { paymentLink } = props;

    if (props.type === 'success' || !paymentLink) {
        return (
            <div className="">
                <Link href={'/'}>
                    <Button
                        className="mt-3 w-full rounded !py-4 text-white !text-button1-semibold"
                        presetType="primary"
                    >
                        <div className="flex items-center gap-2">
                            <Image src={Assets.leftArrowIcon} alt="" />
                            <span>Back to home</span>
                        </div>
                    </Button>
                </Link>
            </div>
        );
    }

    return (
        <div className="flex gap-3  max-md:gap-3">
            <Link href={'/'} className="h-full w-full">
                <Button className="mt-3 w-full rounded bg-primary-blue-50 !py-4 !text-button1-semibold">
                    <div className="gap-2 text-primary-blue-600 flex-center text-button1-semibold">
                        <Icon url={Assets.leftArrowIcon.src} />
                        <span>Back to home</span>
                    </div>
                </Button>
            </Link>
            <Link href={paymentLink || ''} className="h-full w-full" target="_blank">
                <Button
                    className="mt-3 h-full w-full rounded !py-4 text-white !text-button1-semibold"
                    presetType="primary"
                >
                    <div className={'text-white'}>Payment again</div>
                </Button>
            </Link>
        </div>
    );
}

export default Buttons;
