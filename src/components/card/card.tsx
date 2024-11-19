import { classNames } from '@/common/helpers';
export type ICardProps = {
    children?: React.ReactNode;
    className?: string;
    subClassName?: string;
    title?: string;
    titleClassName?: string;
};

const Card = (props: ICardProps) => {
    const { children, className, subClassName, title, titleClassName } = props;
    return (
        <div className={classNames('rounded-[8px] shadow-sm', className)}>
            <div className={classNames('rounded-[8px] p-4 shadow-xs', subClassName)}>
                {title && (
                    <div
                        className={classNames(
                            'text-greyScale-80 text-sub2-semibold',
                            titleClassName
                        )}
                    >
                        {title}
                    </div>
                )}
                {children}
            </div>
        </div>
    );
};

export default Card;
