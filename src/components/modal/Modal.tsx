import { Dialog, Transition } from '@headlessui/react';
import React, { forwardRef, useEffect, useImperativeHandle, useState } from 'react';
import { Fragment } from 'react';

import { classNames } from '@/common/helpers';

import ModalHeader, { IModalHeaderProps } from './ModalHeader';

type IProps = {
    children?: React.ReactNode;
    contentComponent: (data: { close: () => void }) => React.ReactNode;
    className?: string;
    headerProps?: IModalHeaderProps;
    modalClassName?: string;
    onOpen?: () => void;
    disabled?: boolean;
};

export type IModalRef = {
    open: () => void;
    close: () => void;
};

const Modal = forwardRef<IModalRef, IProps>((props, ref) => {
    const { children, headerProps, className, contentComponent, modalClassName, onOpen, disabled } =
        props;

    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleOpenModal = () => {
        if (disabled) return;
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    useImperativeHandle(ref, () => ({
        open: () => {
            handleOpenModal();
        },
        close: handleCloseModal,
    }));

    useEffect(() => {
        if (isModalOpen) {
            onOpen?.();
        }
    }, [isModalOpen]);

    return (
        <div>
            {children && (
                <div onClick={handleOpenModal} className="w-fit cursor-pointer">
                    {children}
                </div>
            )}
            <Transition show={isModalOpen} as={Fragment}>
                <Dialog
                    as="div"
                    className="fixed inset-0 z-[100] overflow-y-auto"
                    onClose={handleCloseModal}
                >
                    <div className="flex min-h-[100vh] items-center justify-center px-4 transition-all duration-300">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0"
                            enterTo="opacity-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100"
                            leaveTo="opacity-0"
                        >
                            <Dialog.Overlay className="fixed inset-0 bg-black opacity-75" />
                        </Transition.Child>

                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-0"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-0"
                        >
                            <div
                                className={classNames(
                                    'absolute left-[50%] top-[50%] w-fit translate-x-[-50%] translate-y-[-50%] rounded-[12px] bg-white shadow-xl',
                                    modalClassName
                                )}
                            >
                                {headerProps?.title && (
                                    <ModalHeader
                                        onClickClose={handleCloseModal}
                                        showCloseIcon
                                        {...headerProps}
                                    />
                                )}
                                <div className={classNames('p-4', className)}>
                                    {contentComponent({ close: handleCloseModal })}
                                </div>
                            </div>
                        </Transition.Child>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
});
Modal.displayName = 'Modal';
export default Modal;
