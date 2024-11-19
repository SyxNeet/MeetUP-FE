import { Transition } from '@headlessui/react';
import React, { useEffect, useState } from 'react';

import { Assets } from '@/assets';
import alertIcon from '@/assets/icons/notifications/alert-icon.svg';
import successIcon from '@/assets/icons/notifications/success-icon.svg';
import { NotificationType } from '@/common/constants';
import { classNames } from '@/common/helpers';
import Image from '@/components/base/Image';

const styles = {
    alert: 'bg-red-50 border-1 border-stroke-error',
    success: 'bg-green-50 border-1 border-customGreen-200',
};

const icons = {
    success: successIcon,
    alert: alertIcon,
};

interface IProps {
    type: NotificationType;
    message: string;
    id: string;
    isAutoClose: boolean;
    duration: number;
    handleClose: (id: string) => void;
}

function Notification(props: IProps) {
    const { type = 'success', message, isAutoClose, handleClose, id } = props;
    const [isShown, setIsShown] = useState(true);
    useEffect(() => {
        if (isAutoClose) {
            window.setTimeout(() => {
                setIsShown(false);
                handleClose(id);
            }, props.duration);
        }
    }, []);

    return (
        <Transition
            appear={true}
            enter="transition-all ease transition duration-300"
            enterFrom="translate-x-full"
            enterTo="translate-x-0 "
            leave="transition-all ease-out duration-300"
            leaveFrom="translate-x-0"
            leaveTo="translate-x-full"
            show={isShown}
        >
            <div
                className={classNames(
                    'flex w-auto items-center gap-[10px] rounded-[4px] p-4 text-[16px] leading-[22px] text-black hover:cursor-pointer',
                    styles[type]
                )}
                onClick={() => handleClose(id)}
            >
                <Image src={icons[type] || ''} alt="Notification" width={20} height={20} />
                <span>{message}</span>
                <Image
                    src={Assets.closeIcon}
                    alt="Close"
                    className="aspect-square w-5 hover:opacity-[1.5]"
                />
            </div>
        </Transition>
    );
}

export default Notification;
