import { classNames } from '@/common/helpers';

interface IProps {
    rate: number;
    label: string;
    dotClassName?: string;
}
const RATING_TOTAL = 10;
function Rating(props: IProps) {
    const { rate, label, dotClassName } = props;
    return (
        <div>
            <div className="mb-[2px] text-greyScale-80 text-label2-medium">{label}</div>
            <div className="flex items-center gap-[3px]">
                {Array.from({ length: RATING_TOTAL }).map((_, index) => {
                    return (
                        <div
                            className={classNames(
                                'h-1 w-[10px]',
                                dotClassName,
                                rate <= index ? 'bg-greyScale-5' : 'bg-secondary-yellow-500'
                            )}
                            key={index}
                        />
                    );
                })}
                <div className={classNames('text-greyScale-80 text-tag3-medium')}>
                    {`${rate}/${RATING_TOTAL}`}
                </div>
            </div>
        </div>
    );
}

export default Rating;
