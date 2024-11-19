import { ITourItem } from '@/features/home/interfaces';
import dayjs from '@/plugins/dayjs';

import { ICustomerInfo } from '../interface';

interface IProps {
    tourDetail?: ITourItem;
    info?: ICustomerInfo;
    quantity?: Record<string, number>;
}
function ConfirmationCard(props: IProps) {
    const { tourDetail, info, quantity } = props || {};
    const { numberOfDays = 0, prices = [] } = tourDetail || {};
    const { date } = info || {};

    return (
        <div>
            <div className="h-[1px] w-full bg-greyScale-5" />
            <div className="mt-4 text-greyScale-80 text-sub1-semibold max-xl:mt-3">
                {tourDetail?.name}
            </div>
            <div className="mt-3 flex gap-2">
                <div className="text-greyScale-80 text-sub2-semibold">
                    <span className="text-greyScale-20">Departure date:</span>{' '}
                    {dayjs(date, 'DD-MM-YYYY').shortDateWithYear()}
                </div>
                <div className="h-[14px] w-[1px] bg-greyScale-20"></div>
                <div className="text-greyScale-80 text-sub2-semibold">
                    <span className="text-greyScale-20">End date:</span>{' '}
                    {dayjs(date, 'DD-MM-YYYY').add(numberOfDays, 'days').shortDateWithYear()}
                </div>
            </div>
            <div className="mt-3 text-greyScale-80 text-sub2-semibold">
                <span className="text-greyScale-20">Name:</span> {info?.name}
            </div>
            <div className="mt-3 text-greyScale-80 text-sub2-semibold">
                <span className="text-greyScale-20">Whatsapp number:</span> {info?.whatsapp}
            </div>
            <div className="mt-3 min-w-0 whitespace-normal break-words text-greyScale-80 text-sub2-semibold">
                <span className="text-greyScale-20">Email:</span> {info?.email}
            </div>

            <div className="mt-3 flex flex-wrap gap-4 text-greyScale-80 text-sub2-semibold">
                {prices.map((item) => {
                    const itemQuantity = quantity?.[item.id];
                    if (!itemQuantity) return null;
                    return (
                        <div key={item.id} className="flex gap-1">
                            <span className="text-greyScale-20"> {item.name}:</span>
                            <span className="text-greyScale-80">{quantity?.[item.id]}</span>
                        </div>
                    );
                })}
            </div>

            <div className="mt-3 text-greyScale-20 text-sub2-semibold">Messenger:</div>

            <div className="mt-2 min-h-[45px] whitespace-normal break-words rounded-[8px] bg-backgroundElevation-30 p-3 text-greyScale-80 text-body1-regular">
                {info?.messenger}
            </div>
        </div>
    );
}

export default ConfirmationCard;
