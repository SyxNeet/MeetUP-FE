import { classNames } from '@/common/helpers';

type IProps = {
    isActive: boolean;
    label: string;
    onClick?: () => void;
    className?: string;
};
const ListItem = ({ isActive, label, onClick, className }: IProps) => {
    return (
        <div
            className={classNames(
                'w-full rounded-[12px] bg-backgroundElevation-30 py-[10px] text-button2-semibold',
                isActive ? 'border-[1.5px] border-primary-blue-500' : '',
                'cursor-pointer text-greyScale-30',
                className
            )}
            onClick={onClick}
        >
            {label}
        </div>
    );
};

export default ListItem;
