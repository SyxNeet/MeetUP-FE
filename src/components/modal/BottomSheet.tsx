import { Dialog, Transition } from '@headlessui/react';
import { forwardRef, Fragment, useImperativeHandle, useState } from 'react';

import { classNames } from '@/common/helpers';

import ModalHeader from './ModalHeader';

export type BottomSheetHandle = {
    open: () => void;
    close: () => void;
};

interface IProps {
    children?: React.ReactNode;
    title?: string;
    showCloseIcon?: boolean;
    onClose?: () => void;
    className?: string;
}

const BottomSheet = forwardRef<BottomSheetHandle, IProps>((props, ref) => {
    const { children, title, showCloseIcon, onClose, className } = props;
    const [isOpen, setIsOpen] = useState(false);

    useImperativeHandle(ref, () => ({
        open: () => setIsOpen(true),
        close: () => setIsOpen(false),
    }));

    return (
        <Transition show={isOpen} as={Fragment}>
            <Dialog
                as="div"
                className="fixed inset-0 z-[1000]"
                onClose={() => {
                    setIsOpen(false);
                    onClose?.();
                }}
            >
                <div className="fixed flex h-full min-h-[100vh] w-full flex-col items-end justify-center text-center">
                    <Transition.Child
                        as={Fragment}
                        enter="transition-opacity ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="transition-opacity ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <Dialog.Overlay className="fixed inset-0 bg-black bg-opacity-50" />
                    </Transition.Child>
                    <Transition.Child
                        as={Fragment}
                        enter="transition ease-out duration-300 transform"
                        enterFrom="translate-y-full"
                        enterTo="translate-y-0"
                        leave="transition ease-in duration-200 transform"
                        leaveFrom="translate-y-0"
                        leaveTo="translate-y-full"
                    >
                        <div className="absolute bottom-0 inline-block w-full rounded-t-[12px] bg-white shadow-xl ">
                            <ModalHeader
                                title={title}
                                showCloseIcon={showCloseIcon}
                                onClickClose={() => {
                                    setIsOpen(false);
                                }}
                            />
                            <div className={classNames('p-4', className)}>{children}</div>
                        </div>
                    </Transition.Child>
                </div>
            </Dialog>
        </Transition>
    );
});

BottomSheet.displayName = 'BottomSheet';
export default BottomSheet;
