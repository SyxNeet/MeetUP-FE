import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';

import { Icon } from '../base/icon/icon';

type IProps = {
    isActive: boolean;
    label: string;
    onClick?: () => void;
    className?: string;
    hasDivider?: boolean;
};
const SecondaryListItem = ({ isActive, label, onClick, className, hasDivider }: IProps) => {
    return (
        <div
            className={classNames(
                isActive ? '!text-white' : 'text-gray-900',
                'relative cursor-default select-none',
                'group cursor-pointer rounded-[8px]',
                className
            )}
            onClick={onClick}
        >
            {hasDivider && (
                <div className="px-3">
                    <div className="h-[1px] w-full bg-greyScale-5"></div>
                </div>
            )}
            <div className="px-3 py-3">
                <span
                    className={classNames(
                        isActive
                            ? 'text-primary-blue-500'
                            : 'text-greyScale-80 group-hover:text-primary-blue-100',
                        'block truncate text-sub2-semibold'
                    )}
                >
                    {label}
                </span>

                {isActive && (
                    <span
                        className={classNames(
                            'text-white',
                            'absolute inset-y-0 right-0 flex items-center pr-4'
                        )}
                    >
                        <Icon
                            url={Assets.checkIcon.src}
                            className="text-primary-blue-500"
                            size={24}
                        />
                    </span>
                )}
            </div>
        </div>
    );
};

export default SecondaryListItem;
