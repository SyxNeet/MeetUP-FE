import { forwardRef, useImperativeHandle, useRef } from 'react';

import useWindowSize from '@/common/hook/useWindowSize';
import { IGift } from '@/common/interfaces';
import Modal, { IModalRef } from '@/components/modal/Modal';

import GiftDetail from './GiftDetail';

export interface IGiftModalDesktopRef {
    open: (gift: IGift) => void;
}

const GiftModalDeskTop = forwardRef<IGiftModalDesktopRef>((_, ref) => {
    const modalRef = useRef<IModalRef>(null);
    const giftRef = useRef<IGift>();

    const { isMobile } = useWindowSize();

    useImperativeHandle(ref, () => ({
        open: (gift) => {
            giftRef.current = gift;
            modalRef.current?.open();
        },
    }));

    return (
        <Modal
            ref={modalRef}
            headerProps={{
                title: 'Special gift',
                showCloseIcon: true,
            }}
            modalClassName="absolute max-md:!w-[90%] rounded-[12px] bg-white shadow-xl max-h-[100vh]"
            contentComponent={() => {
                if (!giftRef.current) return null;
                return (
                    <div>
                        <GiftDetail
                            gift={giftRef.current}
                            mainImageSize={!isMobile ? 400 : undefined}
                            smallImageSize={!isMobile ? 200 : undefined}
                        />
                    </div>
                );
            }}
        />
    );
});
GiftModalDeskTop.displayName = 'GiftModalDeskTop';
export default GiftModalDeskTop;
