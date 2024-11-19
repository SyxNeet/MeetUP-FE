import { Assets } from '@/assets';
import { classNames } from '@/common/helpers';
import { IOption } from '@/common/interfaces';
import { Icon } from '@/components/base/icon/icon';

export interface TagOption extends IOption {
    query?: string;
}

const TagItem = (props: { data: TagOption; className?: string; onClose?: () => void }) => {
    const { className, data, onClose } = props;
    return (
        <div
            className={classNames(
                'gap-[6px] text-primary-blue-800 flex-center',
                'bg-primary-blue-50',
                'rounded-[12px] px-[12px] py-[10px]',
                className
            )}
        >
            <Icon
                url={Assets.closeIcon.src}
                size={16}
                className={classNames('cursor-pointer')}
                onClick={onClose}
            />
            <div className="cursor-default text-body1-regular">{data.label}</div>
        </div>
    );
};

export default TagItem;
