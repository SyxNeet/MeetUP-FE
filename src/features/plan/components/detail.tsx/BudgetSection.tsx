import { classNames } from '@/common/helpers';

import { ratings } from '../../constants';
import Rating from '../Rating';

interface IProps {
    className?: string;
}

function BudgetSection(props: IProps) {
    const { className } = props;
    return (
        <div className={classNames('rounded-[8px] shadow-sm', className)}>
            <div className="rounded-[8px] bg-white p-4 shadow-xs text-price1-semibold ">
                <div className="text-greyScale-50 ">
                    Budget:<span className="text-primary-blue-600"> $354.67 - $554.67</span>
                </div>

                <div className="my-4 h-[1px] w-full bg-[#ECECEC] "></div>

                <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2">
                    {ratings.map((item, index) => (
                        <div
                            key={item.label}
                            className={classNames(index % 2 === 1 ? 'justify-self-end' : '')}
                        >
                            <Rating
                                rate={item.rate}
                                label={item.label}
                                dotClassName="xl:w-[14px] xl:h-[4px] max-xl:w-[10px] max-xl:h-[4px]"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default BudgetSection;
