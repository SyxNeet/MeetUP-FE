import { useRouter } from 'next/router';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';
import Button from '@/components/base/Button/Button';
import { Icon } from '@/components/base/icon/icon';

function BackButton() {
    const router = useRouter();

    return (
        <Button
            onClick={() => router.back()}
            className={classNames(
                '!rounded-[100px] text-greyScale-80 text-button1-semibold',
                'px-[18px] py-[12px]',
                'bg-backgroundElevation-20',
                'flex gap-2'
            )}
        >
            <Icon url={Assets.chevronLeftIcon.src} />
            <div>Back</div>
        </Button>
    );
}

export default BackButton;
