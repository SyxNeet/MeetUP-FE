import { Disclosure, Transition } from '@headlessui/react';

import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';

import { Icon } from '../base/icon/icon';

type IProps = {
    defaultOpen?: boolean;
    title?: React.ReactNode;
    content?: React.ReactNode;
    titleClassName?: string;
};

const Accordion = (props: IProps) => {
    const { defaultOpen, content, title, titleClassName } = props;
    return (
        <Disclosure defaultOpen={defaultOpen}>
            {({ open }) => (
                <>
                    <Disclosure.Button
                        className={classNames(
                            'w-full rounded-[12px] text-left text-greyScale-0 text-sub2-semibold',
                            open ? 'bg-primary-blue-500' : 'bg-backgroundElevation-30',
                            'transition-colors duration-300',
                            titleClassName
                        )}
                    >
                        <div
                            className={classNames(
                                'flex p-3 flex-center-between',
                                'transition-colors duration-300',
                                open ? 'text-greyScale-0' : 'text-greyScale-30'
                            )}
                        >
                            {title}
                            <Icon
                                url={Assets.chevronDownIcon.src}
                                className={`h-5 w-5 transform transition-transform duration-300 ${
                                    open ? 'rotate-180 ' : ''
                                }`}
                            />
                        </div>
                    </Disclosure.Button>
                    <Transition
                        show={open}
                        enter="transition-all duration-300 ease-in-out"
                        enterFrom="max-h-0 opacity-0"
                        enterTo="max-h-[100vh] opacity-100"
                        leave="transition-all duration-300 ease-in-out"
                        leaveFrom="max-h-[100vh] opacity-100"
                        leaveTo="max-h-0 opacity-0"
                    >
                        <Disclosure.Panel
                            static
                            className="overflow-hidden transition-all duration-300 ease-in-out"
                        >
                            <div className="ml-2 mt-2 flex h-full items-center ">
                                <div className="text-greyScale-30 text-body1-regular">
                                    {content}
                                </div>
                            </div>
                        </Disclosure.Panel>
                    </Transition>
                </>
            )}
        </Disclosure>
    );
};

export default Accordion;
